const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pet', {
  aoMudarDirecao: (callback) => {
    ipcRenderer.on('pet:direcao', (_evento, direcao) => {
      callback(direcao);
    });
  }
});