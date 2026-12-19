const { app, BrowserWindow, session, Menu, shell, ipcMain, net } = require('electron');
const path = require('path');

const PERMS = ['midi', 'midiSysex'];
const REPO = 'ofafian/sunloop';
const RELEASES_URL = 'https://github.com/' + REPO + '/releases/';
let win = null;

// Actualización automática: solo Windows con instalador (el portátil no puede reemplazarse a sí mismo y en Mac haría falta firmar la app).
// En el resto, o si falla, se avisa de que hay una versión nueva con un enlace de descarga.
const canAutoUpdate = app.isPackaged && process.platform === 'win32' && !process.env.PORTABLE_EXECUTABLE_DIR;
let autoUpdater = null;
if (canAutoUpdate) {
  try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { autoUpdater = null; }
}

function send(s) { if (win && !win.isDestroyed()) win.webContents.send('updates:status', s); }

const verParts = v => String(v).replace(/^v/, '').split('-')[0].split('.').map(n => parseInt(n, 10) || 0);
function isNewer(a, b) {   // ¿a > b?
  const x = verParts(a), y = verParts(b);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); }
  return false;
}

async function manualCheck() {
  try {
    const r = await net.fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Sunloop' } });
    if (!r.ok) return;
    const j = await r.json();
    if (j && j.tag_name && isNewer(j.tag_name, app.getVersion())) send({ state: 'available', version: String(j.tag_name).replace(/^v/, ''), url: RELEASES_URL + 'latest' });
  } catch (e) { /* sin conexión: no pasa nada */ }
}

function setupAutoUpdater() {
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', info => send({ state: 'downloading', version: info.version }));
  autoUpdater.on('update-downloaded', info => send({ state: 'ready', version: info.version }));
  autoUpdater.on('error', () => manualCheck());   // si la actualización automática falla, al menos avisamos
}

ipcMain.handle('updates:check', async (_e, enabled) => {
  if (!enabled || !app.isPackaged) return;
  if (autoUpdater) { try { await autoUpdater.checkForUpdates(); } catch (e) { manualCheck(); } }
  else manualCheck();
});
ipcMain.on('app:version', e => { e.returnValue = app.getVersion(); });
ipcMain.on('updates:install', () => { if (autoUpdater) autoUpdater.quitAndInstall(true, true); });
ipcMain.on('updates:open', (_e, url) => { if (typeof url === 'string' && url.startsWith(RELEASES_URL)) shell.openExternal(url); });

function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 640,
    backgroundColor: '#0b1220', title: 'Sunloop',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(__dirname, 'preload.js') }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', e => e.preventDefault());
}

app.whenReady().then(() => {
  // MIDI sin avisos: la aplicación es de confianza
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(PERMS.includes(perm)));
  session.defaultSession.setPermissionCheckHandler((wc, perm) => PERMS.includes(perm));
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  if (autoUpdater) setupAutoUpdater();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
