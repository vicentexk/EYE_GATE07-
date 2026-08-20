window.addEventListener("DOMContentLoaded", async () => {
    console.log("[EYE-GATE] Sistema iniciado");
    try {
        await carregarPaginas();
        await carregarFaceAPI();
        await carregarAlunosCache();
        await criarMatcher();
        iniciarLogin();
        iniciarAdminLogin();
        iniciarRegistro();
        iniciarCadastro();
        verificarSessao();
        carregarUsuario();
        controlarPermissoes();
        await Promise.allSettled([
            carregarStats(),
            carregarGraficoLogs(),
            carregarLogs()
        ]);
        console.log("✅ Sistema carregado com sucesso");
    } catch (error) {
        console.error("💥 Erro na inicialização:", error);
    }
});
setInterval(async () => {
    try {
        await Promise.allSettled([
            carregarStats(),
            carregarGraficoLogs(),
            carregarLogs()
        ]);
    } catch (e) {}
}, 30000);

// =========================
// SUPORTE (WhatsApp + e-mail)
// =========================
const SUPORTE_WHATSAPP = "5541988181009";
const SUPORTE_EMAIL = "vi2812009@gmail.com";

function enviarSuportePronto(texto) {
  const msg = encodeURIComponent(texto + "\n\n— Enviado pelo EYE GATE");
  window.open("https://wa.me/" + SUPORTE_WHATSAPP + "?text=" + msg, "_blank");
}

function enviarSuporteWhatsApp() {
  const area = document.getElementById("supportMessage");
  let texto = (area && area.value.trim()) || "";
  if (!texto) {
    if (typeof mostrarMensagem === "function") {
      mostrarMensagem("Escreva a mensagem ou escolha uma pronta");
    } else {
      alert("Escreva a mensagem ou escolha uma pronta");
    }
    return;
  }
  const msg = encodeURIComponent(texto + "\n\n— Enviado pelo EYE GATE");
  window.open("https://wa.me/" + SUPORTE_WHATSAPP + "?text=" + msg, "_blank");
}

function enviarSuporteEmail() {
  const area = document.getElementById("supportMessage");
  let texto = (area && area.value.trim()) || "";
  if (!texto) {
    if (typeof mostrarMensagem === "function") {
      mostrarMensagem("Escreva a mensagem ou escolha uma pronta");
    } else {
      alert("Escreva a mensagem ou escolha uma pronta");
    }
    return;
  }
  const assunto = encodeURIComponent("Suporte EYE GATE");
  const corpo = encodeURIComponent(texto + "\n\n— Enviado pelo EYE GATE");
  window.location.href = "mailto:" + SUPORTE_EMAIL + "?subject=" + assunto + "&body=" + corpo;
}

function mostrarAbaWelcome(nome) {
  document.querySelectorAll(".welcome-tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".welcome-tab").forEach(t => t.classList.remove("active"));
  const panel = document.getElementById("tab-" + nome);
  if (panel) panel.classList.add("active");
  document.querySelectorAll('.welcome-tab[data-tab="' + nome + '"]').forEach(t => t.classList.add("active"));
}
