const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  moveWindow: (delta) => ipcRenderer.send('move-window', delta),
  quitApp: () => ipcRenderer.send('quit-app')
});
