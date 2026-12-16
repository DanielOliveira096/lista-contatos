const test = require('node:test');
const assert = require('node:assert');
const { criarContato } = require('../service.js');

test('cria contato removendo espaços das pontas do nome e telefone', () => {
  const contato = criarContato('  Ana Silva  ', '  99999-1234  ', []);
  assert.deepStrictEqual(contato, {
    nome: 'Ana Silva',
    telefone: '99999-1234'
  });
});

test('recusa nome vazio', () => {
  assert.throws(() => criarContato('   ', '99999-1234', []), /nome é obrigatório/);
});

test('recusa telefone já cadastrado', () => {
  const contatos = [{ nome: 'João', telefone: '(99) 9999-1234' }];
  assert.throws(
    () => criarContato('Maria', '9999991234', contatos),
    /Já existe um contato com esse telefone/
  );
});

test('permite telefone diferente', () => {
  const contatos = [{ nome: 'João', telefone: '99999-1234' }];
  assert.deepStrictEqual(
    criarContato('Maria', '98888-4321', contatos),
    { nome: 'Maria', telefone: '98888-4321' }
  );
});

test('permite telefone não informado, desde que o nome exista', () => {
  assert.deepStrictEqual(
    criarContato('Carlos', '', []),
    { nome: 'Carlos', telefone: '' }
  );
});
