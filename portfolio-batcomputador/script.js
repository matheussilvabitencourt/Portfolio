// ============================================================
// 1. MENU HAMBÚRGUER RESPONSIVO
// ============================================================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const aberto = navMenu.classList.toggle('ativo');
  menuToggle.setAttribute('aria-expanded', aberto);
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('ativo');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================================
// 2. MÁSCARA DE TELEFONE NO CAMPO DE CONTATO
// ============================================================
const inputTelefone = document.getElementById('telefone');

inputTelefone.addEventListener('input', (evento) => {
  let valor = evento.target.value.replace(/\D/g, '');

  if (valor.length > 11) {
    valor = valor.slice(0, 11);
  }

  if (valor.length > 6) {
    valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
  } else if (valor.length > 2) {
    valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
  } else if (valor.length > 0) {
    valor = valor.replace(/^(\d*)/, '($1');
  }

  evento.target.value = valor;
});

// ============================================================
// 3. VALIDAÇÃO E ENVIO DO FORMULÁRIO SEM RECARREGAR A PÁGINA
// ============================================================
const formContato = document.getElementById('form-contato');
const statusFeedback = document.getElementById('mensagem-status');

formContato.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const email = document.getElementById('email').value.trim();
  const telefone = inputTelefone.value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!email.includes('@') || !email.includes('.')) {
    exibirFeedback('> [ERRO] Informe um endereço de e-mail válido.', 'erro');
    return;
  }

  if (telefone.replace(/\D/g, '').length < 10) {
    exibirFeedback('> [ERRO] Informe um telefone válido com DDD.', 'erro');
    return;
  }

  if (mensagem.length < 5) {
    exibirFeedback('> [ERRO] A mensagem precisa ter pelo menos 5 caracteres.', 'erro');
    return;
  }

  exibirFeedback(`> [OK] Transmissão concluída! Mensagem registrada para retorno em ${email}.`, 'sucesso');
  formContato.reset();
});

function exibirFeedback(texto, tipo) {
  statusFeedback.textContent = texto;
  statusFeedback.className = `status-feedback ${tipo}`;
}
