
const cadastrarUsuario = () => {
  const senha = document.getElementById('senha').value;

  if (senha !== document.getElementById('confirmar-senha').value) {
    alert('As senhas não coincidem.');
    return;
  }

  const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

  const novaLista = [...listaRecuperada,
    {
      nome: document.getElementById('nome').value,
      email: document.getElementById('email').value.trim().toLowerCase(),
      senha: senha,
      rg: document.getElementById('rg').value,
      cpf: document.getElementById('cpf').value,
      nascimento: document.getElementById('data-nascimento').value,
      rua: document.getElementById('rua').value,
      numero: document.getElementById('numero').value,
      bairro: document.getElementById('bairro').value,
      cidade: document.getElementById('cidade').value,
      estado: document.getElementById('estado').value,
      cep: document.getElementById('cep').value,
      pais: document.getElementById('pais').value,
    }];

  localStorage.setItem('usuarios', JSON.stringify(novaLista));
  alert('Cadastro realizado com sucesso!');
};