const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  carregarContatos: () => ipcRenderer.invoke('contatos:carregar'),
  adicionarContato: (nome, telefone) =>
    ipcRenderer.invoke('contatos:adicionar', nome, telefone),
  salvarContatos: (contatos) => ipcRenderer.invoke('contatos:salvar', contatos),
  excluirContato: (indice) => ipcRenderer.invoke('contatos:excluir', indice),
  aoPedirNovoContato: (funcao) =>
    ipcRenderer.on('menu:novo-contato', () => funcao())
});
