const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('node:path');
const repositorio = require('./repositorio.js');
const service = require('./service.js');

function criarMenu(janela) {
  const modelo = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo contato',
          accelerator: 'CmdOrCtrl+N',
          click: () => janela.webContents.send('menu:novo-contato')
        },
        { type: 'separator' },
        { role: 'quit', label: 'Sair' }
      ]
    },
    {
      label: 'Exibir',
      submenu: [
        { role: 'reload', label: 'Recarregar' },
        { role: 'toggleDevTools', label: 'Ferramentas do desenvolvedor' }
      ]
    },
    {
      label: 'Ajuda',
      submenu: [
        { label: 'Sobre', click: () => mostrarSobre(janela) }
      ]
    }
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(modelo));
}

async function mostrarSobre(janela) {
  await dialog.showMessageBox(janela, {
    type: 'info',
    title: 'Sobre',
    message: 'Agenda de Contatos',
    detail: 'Versão 1.0\nProgramação Desktop — IFMA Campus Grajaú'
  });
}

function criarJanela() {
  const janela = new BrowserWindow({
    width: 720,
    height: 600,
    minWidth: 520,
    minHeight: 400,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  janela.loadFile(path.join(__dirname, 'src', 'index.html'));
  criarMenu(janela);
}

ipcMain.handle('contatos:carregar', async () => {
  return repositorio.carregar();
});

ipcMain.handle('contatos:adicionar', async (evento, nome, telefone) => {
  try {
    const contatos = await repositorio.carregar();
    const novoContato = service.criarContato(nome, telefone, contatos);
    contatos.push(novoContato);
    await repositorio.salvar(contatos);
    return { ok: true, contatos };
  } catch (erro) {
    return { ok: false, mensagem: erro.message };
  }
});

ipcMain.handle('contatos:salvar', async (evento, contatos) => {
  await repositorio.salvar(contatos);
  return { ok: true };
});

ipcMain.handle('contatos:excluir', async (evento, indice) => {
  try {
    const contatos = await repositorio.carregar();
    if (!Number.isInteger(indice) || indice < 0 || indice >= contatos.length) {
      throw new Error('Contato não encontrado.');
    }
    contatos.splice(indice, 1);
    await repositorio.salvar(contatos);
    return { ok: true, contatos };
  } catch (erro) {
    return { ok: false, mensagem: erro.message };
  }
});

app.whenReady().then(() => {
  console.log('[main] arquivo de dados:', repositorio.caminhoDoArquivo());
  criarJanela();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
