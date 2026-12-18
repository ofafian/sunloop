const { app, BrowserWindow, session, Menu, shell } = require('electron');
const path = require('path');

const PERMS = ['midi', 'midiSysex'];

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 640,
    backgroundColor: '#0b1220', title: 'Sunloop',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true }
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
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
