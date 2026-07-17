// main.js - Versão com Supabase
(function() {
  'use strict';

  // ===== HEADER SCROLL EFFECT =====
  function headerScrollEffect() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  function mostrarMensagemBoasVindas() {
    const hero = document.querySelector('.hero-text');
    if (!hero) return;

    const mensagem = document.createElement('p');
    mensagem.innerHTML = '<i class="fas fa-sparkles" style="color: #7c3aed;"></i> Lembre-se: código limpo é sobre cuidado.';
    mensagem.style.marginTop = '1rem';
    mensagem.style.color = '#a78bfa';
    mensagem.style.fontWeight = '500';
    mensagem.style.fontSize = '0.95rem';
    mensagem.style.animation = 'fadeInUp 0.6s ease forwards';
    hero.appendChild(mensagem);
  }

  function ativarLinksNavegacao() {
    const links = document.querySelectorAll('.nav-link');
    const path = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ===== FUNÇÕES SUPABASE =====
  async function carregarConteudosPublicos() {
    try {
      const { data, error } = await supabaseClient
        .from('conteudos')
        .select('*')
        .eq('acesso', 'publico')
        .order('id', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erro ao carregar conteúdos:', error);
      return [];
    }
  }

  async function carregarTodosConteudos() {
    try {
      const { data, error } = await supabaseClient
        .from('conteudos')
        .select('*')
        .order('id', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erro ao carregar conteúdos:', error);
      return [];
    }
  }

  function criarCards(lista, limite = 20) {
    const exibir = lista.slice(0, limite);
    if (exibir.length === 0) {
      return `<p style="text-align: center; color: #a8b2d1; grid-column: 1 / -1; padding: 2rem 0;">
        <i class="fas fa-inbox" style="font-size: 2rem; color: #cbd5e1; display: block; margin-bottom: 0.5rem;"></i>
        Nenhum conteúdo disponível.
      </p>`;
    }
    return exibir.map((item, index) => `
      <div class="card ${item.acesso === 'pago' ? 'card-destaque' : ''}" style="animation: fadeInUp 0.6s ease ${index * 0.1}s forwards; opacity: 0;">
        <span class="card-tag ${item.acesso === 'publico' ? 'gratuito' : 'pago'}">${item.acesso === 'publico' ? 'Grátis' : 'Pago'}</span>
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
        ${item.arquivo ? `<a href="${item.arquivo}" target="_blank" class="card-link"><i class="fas fa-external-link-alt"></i> Acessar</a>` : `<span class="card-link" style="color: #64748b; cursor: default;">Em breve</span>`}
      </div>
    `).join('');
  }

  async function renderizarConteudos() {
    const cardsDestaque = document.getElementById('cardsDestaque');
    const todosConteudos = document.getElementById('todosConteudos');
    
    if (!cardsDestaque && !todosConteudos) return;

    const publicos = await carregarConteudosPublicos();

    if (cardsDestaque) {
      cardsDestaque.innerHTML = criarCards(publicos, 3);
    }

    if (todosConteudos) {
      todosConteudos.innerHTML = criarCards(publicos, 20);
    }
  }

  // ===== PROXIMA LIVE =====
  function atualizarProximaLive() {
    const liveElement = document.getElementById('proximaLive');
    if (!liveElement) return;

    const agora = new Date();
    const proxima = new Date(agora);
    proxima.setDate(agora.getDate() + 2);
    proxima.setHours(20, 0, 0, 0);

    const diff = proxima - agora;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (dias > 0) {
      liveElement.textContent = `${dias}d ${horas}h`;
    } else if (horas > 0) {
      liveElement.textContent = `${horas}h`;
    } else {
      liveElement.textContent = 'Em breve!';
    }
  }

  // ===== INICIALIZA =====
  async function inicializar() {
    headerScrollEffect();
    mostrarMensagemBoasVindas();
    ativarLinksNavegacao();
    await renderizarConteudos();
    atualizarProximaLive();
    console.log('🚀 dev.space — site profissional com Supabase!');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
  } else {
    inicializar();
  }

  // ===== EXPORTAR =====
  window.carregarConteudosPublicos = carregarConteudosPublicos;
  window.carregarTodosConteudos = carregarTodosConteudos;
  window.criarCards = criarCards;
})();