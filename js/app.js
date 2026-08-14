// Proteção de rota: somente usuários autenticados entram no painel.
(() => {
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const protectedPages = ["dashboard.html", "rastreamento.html", "frota.html", "impacto.html", "documentacao.html"];

  if (protectedPages.includes(currentPage) && localStorage.getItem("morviaAuth") !== "true") {
    location.replace("index.html");
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "index.html";
  const current = page === "index.html" ? "" : page.replace(".html","");
  document.querySelectorAll(".main-nav a").forEach(a => {
    if (a.dataset.page === current) a.classList.add("active");
  });

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const remembered = localStorage.getItem("morviaEmail");
    if (remembered) {
      document.getElementById("email").value = remembered;
      document.getElementById("remember").checked = true;
    }
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      if (!email || password.length < 4) {
        alert("Informe um e-mail válido e uma senha com pelo menos 4 caracteres.");
        return;
      }
      if (document.getElementById("remember").checked) localStorage.setItem("morviaEmail", email);
      localStorage.setItem("morviaAuth", "true");
      location.href = "dashboard.html";
    });
    document.getElementById("togglePassword")?.addEventListener("click", () => {
      const input = document.getElementById("password");
      input.type = input.type === "password" ? "text" : "password";
    });
  }

  setupFilters();
  setupSearch();
  setupDocs();
});

function toggleSidebar(){ document.querySelector(".sidebar")?.classList.toggle("open"); }
function toggleCommand(){ document.getElementById("commandPanel")?.classList.toggle("show"); }

function toast(message){
  const el = document.getElementById("toast");
  if(!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>el.classList.remove("show"), 2600);
}

function logout(){
  localStorage.removeItem("morviaAuth");
  location.replace("index.html");
}

function setupFilters(){
  const buttons = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".route-card");
  if(!buttons.length) return;
  buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = filter === "all" || card.dataset.status === filter ? "grid" : "none";
    });
  }));
}

function setupSearch(){
  const input = document.getElementById("routeSearch");
  if(!input) return;
  input.addEventListener("input", () => {
    const term = input.value.toLowerCase().trim();
    document.querySelectorAll(".route-card").forEach(card => {
      card.style.display = card.dataset.search.includes(term) ? "grid" : "none";
    });
  });
}

function openRoute(id, from, to, driver, eta, status){
  document.getElementById("modalRoute").textContent = id;
  document.getElementById("modalFrom").textContent = from;
  document.getElementById("modalTo").textContent = to;
  document.getElementById("modalDriver").textContent = driver;
  document.getElementById("modalEta").textContent = eta;
  document.getElementById("modalStatus").textContent = status;
  document.getElementById("routeModal").classList.add("show");
}
function closeRoute(){ document.getElementById("routeModal")?.classList.remove("show"); }

function setupDocs(){
  const tabs = document.querySelectorAll(".doc-tab");
  const content = document.getElementById("docContent");
  if(!tabs.length || !content) return;
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t=>t.classList.remove("active"));
    tab.classList.add("active");
    const type = tab.dataset.doc;
    if(type === "req") return;
    const labels = {
      uml:["Modelagem UML","Entidades principais: Usuário, Veículo, Entrega, Rota, Emissão e Alerta. Relacionamentos definidos por cardinalidade e responsabilidade de cada módulo."],
      quality:["Qualidade & UX","Interface responsiva, contraste acessível, feedback visual, navegação por teclado, estados de erro e componentes reutilizáveis."],
      arch:["Arquitetura","Front-end modular com HTML semântico, CSS com variáveis e JavaScript para interações. A proposta futura utiliza API REST, autenticação e banco relacional."]
    };
    const [title, text] = labels[type];
    content.innerHTML = `<div class="doc-column"><article class="doc-section"><div class="doc-section-head"><span>DOCUMENTO TÉCNICO</span><h2>${title}</h2></div><div class="req"><b>01</b><div><strong>Visão do módulo</strong><p>${text}</p></div></div><div class="req"><b>02</b><div><strong>Decisões de projeto</strong><p>A solução prioriza clareza operacional, baixo atrito de navegação e leitura rápida de indicadores.</p></div></div></article></div><div class="doc-column"><article class="doc-section"><div class="doc-section-head"><span>ENTREGA</span><h2>Estrutura recomendada</h2></div><div class="req"><b>03</b><div><strong>Componentização</strong><p>Sidebar, topbar, cards, gráficos, filtros, modais e estados de status são tratados como padrões visuais reutilizáveis.</p></div></div><div class="req"><b>04</b><div><strong>Evolução</strong><p>O protótipo pode receber backend, banco de dados, GPS real, permissões e exportação de relatórios em uma próxima etapa.</p></div></div></article></div>`;
  }));
}
