const { contextBridge, ipcRenderer } = require('electron');

// Puente mínimo y explícito entre la página y el proceso principal (actualizaciones).
contextBridge.exposeInMainWorld('sunloopApp', {
  version: ipcRenderer.sendSync('app:version'),
  checkUpdates: enabled => ipcRenderer.invoke('updates:check', !!enabled),
  installUpdate: () => ipcRenderer.send('updates:install'),
  openExternal: url => ipcRenderer.send('updates:open', String(url)),
  onUpdate: cb => ipcRenderer.on('updates:status', (_e, s) => cb(s))
});
