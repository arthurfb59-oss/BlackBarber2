// BLACK BARBER — Preview (demonstração de portfólio)
// Este script é independente do projeto original.

document.documentElement.classList.add("js");

// ---------- Utilitários ----------
function $(sel) {
  return document.querySelector(sel);
}

function $$ (sel) {
  return Array.from(document.querySelectorAll(sel));
}

function fecharMenu() {
  const menu = $("#menu-principal");
  const btn = $("#menu-btn");
  if (menu && menu.classList.contains("aberto")) {
    menu.classList.remove("aberto");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
}

function alternarMenu(abrir) {
  const menu = $("#menu-principal");
  if (!menu) return;
  menu.classList.toggle("aberto", abrir);
  const btn = $("#menu-btn");
  if (btn) btn.setAttribute("aria-expanded", abrir ? "true" : "false");
}

// Fecha o menu ao clicar fora dele ou ao clicar em um link interno
document.addEventListener("click", (e) => {
  const menu = $("#menu-principal");
  if (menu && menu.classList.contains("aberto")) {
    if (!menu.contains(e.target) && e.target.tagName !== "A") {
      fecharMenu();
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharMenu();
});

// ---------- WhatsApp (dados de demonstração) ----------
const WHATSAPP = "5500000000000"; // Número fictício de demonstração

document.querySelectorAll("[data-zap]").forEach((link) => {
  const texto = link.dataset.zap
    ? `Olá! Quero agendar: ${link.dataset.zap}.`
    : "Olá! Quero agendar um horário na BLACK BARBER.";
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// ---------- Cabeçalho sticky (esconde ao rolar) ----------
const cabecalho = $(".cabecalho");
let ultimoScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const atual = window.scrollY;
  if (atual > ultimoScroll && atual > 40) {
    cabecalho.classList.add("oculto");
  } else {
    cabecalho.classList.remove("oculto");
  }
  ultimoScroll = atual;
}, { passive: true });

// ---------- Menu mobile ----------
const botao = $("#menu-btn");
if (botao) {
  botao.addEventListener("click", (e) => {
    e.stopPropagation();
    const abrir = !$("#menu-principal").classList.contains("aberto");
    alternarMenu(abrir);
    botao.setAttribute("aria-expanded", abrir ? "true" : "false");
  });
}

// ---------- Destacar horário de hoje ----------
const hoje = new Date();
$$("[data-dias]").forEach((linha) => {
  if (linha.dataset.dias.split(",").includes(String(hoje.getDay()))) {
    linha.classList.add("hoje");
  }
});

// ---------- Ano no footer ----------
const ano = $("#ano");
if (ano) ano.textContent = String(hoje.getFullYear());

// ---------- Formulário de agendamento (abre WhatsApp) ----------
const form = $(".form-agendamento");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = new FormData(form);
    const nome = String(dados.get("nome") || "").trim() || "Cliente";
    const servico = String(dados.get("servico") || "");
    const mensagem = `Olá! Quero agendar: ${servico || "um horário"}. Nome: ${nome}. (Demonstração de portfólio — o envio abriu o WhatsApp.)`;
    const link = document.createElement("a");
    link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Abrir link no WhatsApp";
    // Mostra o toast informando que o WhatsApp foi aberto
    const toast = $("#toast");
    if (toast) {
      toast.textContent = "Redirecionando para WhatsApp com o agendamento preenchido…";
      toast.classList.add("visivel");
      setTimeout(() => toast.classList.remove("visivel"), 4000);
    }
    form.reset();
    window.open(link.href, "_blank", "noopener");
  });
}

// Fechar menu ao clicar em link interno
$$(".menu a[href^='#']").forEach((a) => {
  a.addEventListener("click", fecharMenu);
});
