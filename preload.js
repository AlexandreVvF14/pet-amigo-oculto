const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pet', {
  aoMudarDirecao: (callback) => {
    ipcRenderer.on('pet:direcao', (_evento, direcao) => {
      callback(direcao);
    });
  },
  aoMudarAnimacao: (callback) => {
    ipcRenderer.on('pet:animacao', (_evento, animacao) => {
      callback(animacao);
    });
  }
});