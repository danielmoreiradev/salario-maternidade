const cabecalho = document.querySelector('#cabecalho');
const botaoMenu = document.querySelector('#botao-menu');
const menuPrincipal = document.querySelector('#menu-principal');
const linksMenu = [...document.querySelectorAll('.navegacao a')];
const secoes = [...document.querySelectorAll('main section[id]')];
const itensPergunta = [...document.querySelectorAll('.item-pergunta')];
const elementosAnimados = [...document.querySelectorAll('.animar-entrada')];
const formularioContato = document.querySelector('#formulario-contato');
const campoTelefone = document.querySelector('#telefone');
const mensagemFormulario = document.querySelector('#mensagem-formulario');
const anoAtual = document.querySelector('#ano-atual');

function atualizarCabecalho() {
  cabecalho.classList.toggle('cabecalho-rolado', window.scrollY > 20);
}

function fecharMenu() {
  botaoMenu.classList.remove('aberto');
  menuPrincipal.classList.remove('aberta');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

function alternarMenu() {
  const menuAberto = menuPrincipal.classList.toggle('aberta');
  botaoMenu.classList.toggle('aberto', menuAberto);
  botaoMenu.setAttribute('aria-expanded', String(menuAberto));
  botaoMenu.setAttribute('aria-label', menuAberto ? 'Fechar menu' : 'Abrir menu');
}

function atualizarLinkAtivo() {
  const posicaoReferencia = window.scrollY + 160;
  let identificadorAtual = 'inicio';

  secoes.forEach((secao) => {
    if (posicaoReferencia >= secao.offsetTop) {
      identificadorAtual = secao.id;
    }
  });

  linksMenu.forEach((link) => {
    link.classList.toggle('ativo', link.getAttribute('href') === `#${identificadorAtual}`);
  });
}

function alternarPergunta(itemSelecionado) {
  const botao = itemSelecionado.querySelector('button');
  const resposta = itemSelecionado.querySelector('.resposta-pergunta');
  const estavaAberta = itemSelecionado.classList.contains('ativa');

  itensPergunta.forEach((item) => {
    item.classList.remove('ativa');
    item.querySelector('button').setAttribute('aria-expanded', 'false');
    item.querySelector('.resposta-pergunta').hidden = true;
  });

  if (!estavaAberta) {
    itemSelecionado.classList.add('ativa');
    botao.setAttribute('aria-expanded', 'true');
    resposta.hidden = false;
  }
}

function formatarTelefone(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);

  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  if (numeros.length <= 10) return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;

  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function processarFormulario(evento) {
  evento.preventDefault();
  mensagemFormulario.hidden = true;

  if (!formularioContato.checkValidity()) {
    formularioContato.reportValidity();
    return;
  }

  mensagemFormulario.textContent = 'Formulário demonstrativo: nenhuma informação foi enviada ou armazenada.';
  mensagemFormulario.hidden = false;
  formularioContato.reset();
}

botaoMenu.addEventListener('click', alternarMenu);

linksMenu.forEach((link) => {
  link.addEventListener('click', fecharMenu);
});

itensPergunta.forEach((item) => {
  item.querySelector('button').addEventListener('click', () => alternarPergunta(item));
});

campoTelefone.addEventListener('input', () => {
  campoTelefone.value = formatarTelefone(campoTelefone.value);
});

formularioContato.addEventListener('submit', processarFormulario);

window.addEventListener('scroll', () => {
  atualizarCabecalho();
  atualizarLinkAtivo();
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) fecharMenu();
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') fecharMenu();
});

if ('IntersectionObserver' in window) {
  const observadorEntrada = new IntersectionObserver((entradas, observador) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.12 });

  elementosAnimados.forEach((elemento, indice) => {
    elemento.style.transitionDelay = `${Math.min(indice % 4, 3) * 70}ms`;
    observadorEntrada.observe(elemento);
  });
} else {
  elementosAnimados.forEach((elemento) => elemento.classList.add('visivel'));
}

anoAtual.textContent = new Date().getFullYear();
atualizarCabecalho();
atualizarLinkAtivo();
