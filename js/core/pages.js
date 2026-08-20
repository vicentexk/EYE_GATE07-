async function carregarPaginas() {
  const paginas = [
    "welcome",
    "login",
    "admin-login",
    "registro",
    "dashboard",
    "cadastro",
    "monitor",
    "registros",
    "relatorios",
    "admin"
  ];
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = "";
  for (const pagina of paginas) {
    try {
      const resposta = await fetch(`./pages/${pagina}.html`);
      if (!resposta.ok) continue;
      app.insertAdjacentHTML("beforeend", await resposta.text());
    } catch (e) {
      console.error("Erro ao carregar:", pagina, e);
    }
  }
  if (typeof lucide !== "undefined") lucide.createIcons();
}
