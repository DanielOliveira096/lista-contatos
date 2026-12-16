function criarContato(nome, telefone, contatos) {
  const nomeLimpo = String(nome ?? '').trim();
  const telefoneLimpo = String(telefone ?? '').trim();

  if (nomeLimpo === '') {
    throw new Error('O nome é obrigatório.');
  }

  const numeroNormalizado = telefoneLimpo.replace(/\D/g, '');
  const repetido = contatos.some(
    (contato) => String(contato.telefone ?? '').replace(/\D/g, '') === numeroNormalizado
  );

  if (numeroNormalizado !== '' && repetido) {
    throw new Error('Já existe um contato com esse telefone.');
  }

  return {
    nome: nomeLimpo,
    telefone: telefoneLimpo
  };
}

module.exports = { criarContato };
