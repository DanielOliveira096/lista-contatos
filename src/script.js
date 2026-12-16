let contatos = [];

const formContato = document.getElementById('form-contato');
const campoNome = document.getElementById('campo-nome');
const campoTelefone = document.getElementById('campo-telefone');
const lista = document.getElementById('lista');
const status = document.getElementById('status');
const mensagem = document.getElementById('mensagem');

function renderizar() {
  lista.innerHTML = '';

  if (contatos.length === 0) {
    const vazio = document.createElement('li');
    vazio.className = 'vazio';
    vazio.textContent = 'Nenhum contato cadastrado.';
    lista.appendChild(vazio);
  }

  contatos.forEach((contato, indice) => {
    lista.appendChild(criarLinha(contato, indice));
  });

  status.textContent = `${contatos.length} contato(s) cadastrado(s)`;
}

function criarLinha(contato, indice) {
  const linha = document.createElement('li');
  linha.className = 'contato';

  const informacoes = document.createElement('div');
  informacoes.className = 'informacoes';

  const nome = document.createElement('strong');
  nome.className = 'nome';
  nome.textContent = contato.nome;

  const telefone = document.createElement('span');
  telefone.className = 'telefone';
  telefone.textContent = contato.telefone || 'Telefone não informado';

  informacoes.append(nome, telefone);

  const excluir = document.createElement('button');
  excluir.type = 'button';
  excluir.textContent = 'Excluir';
  excluir.className = 'botao-excluir';
  excluir.addEventListener('click', () => onExcluir(indice));

  linha.append(informacoes, excluir);
  return linha;
}

function mostrarMensagem(texto, ehErro = false) {
  mensagem.textContent = texto;
  mensagem.className = ehErro ? 'mensagem erro' : 'mensagem';
}

async function onAdicionar(evento) {
  evento.preventDefault();

  const resposta = await window.api.adicionarContato(
    campoNome.value,
    campoTelefone.value
  );

  if (!resposta.ok) {
    mostrarMensagem(resposta.mensagem, true);
    return;
  }

  contatos = resposta.contatos;
  formContato.reset();
  mostrarMensagem('Contato cadastrado com sucesso.');
  renderizar();
  campoNome.focus();
}

async function onExcluir(indice) {
  const resposta = await window.api.excluirContato(indice);

  if (!resposta.ok) {
    mostrarMensagem(resposta.mensagem, true);
    return;
  }

  contatos = resposta.contatos;
  mostrarMensagem('Contato excluído.');
  renderizar();
}

function onNovoContato() {
  campoNome.focus();
}

async function iniciar() {
  contatos = await window.api.carregarContatos();
  renderizar();
}

formContato.addEventListener('submit', onAdicionar);
window.api.aoPedirNovoContato(onNovoContato);

iniciar();
