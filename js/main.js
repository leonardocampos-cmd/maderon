// Maderon — interações do site
// Número de WhatsApp PROVISÓRIO: trocar pelo número real (só dígitos, com 55 + DDD)
const WHATSAPP = "5521900000000";

function linkZap(mensagem) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

// Todos os links com data-zap recebem a mensagem pronta
document.querySelectorAll("[data-zap]").forEach((el) => {
  const msg = el.dataset.zap || "Olá! Vi o site da Maderon e gostaria de um orçamento de móveis planejados.";
  el.href = linkZap(msg);
  el.target = "_blank";
  el.rel = "noopener";
});

// Tema escuro (padrão) / claro, salvo no navegador
const botaoTema = document.querySelector(".tema-botao");
if (botaoTema) {
  const rotular = () => {
    const escuro = document.documentElement.dataset.tema === "escuro";
    botaoTema.setAttribute("aria-label", escuro ? "Mudar para o tema claro" : "Mudar para o tema escuro");
    botaoTema.title = escuro ? "Tema claro" : "Tema escuro";
  };
  rotular();
  botaoTema.addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    localStorage.setItem("tema", novo);
    rotular();
  });
}

// Menu no celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");
if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
}

// Simulador de acabamento (home)
const simulador = document.querySelector(".simulador");
if (simulador) {
  const nome = simulador.querySelector(".amostra-nome");
  simulador.querySelectorAll(".amostra").forEach((botao) => {
    botao.addEventListener("click", () => {
      simulador.querySelectorAll(".amostra").forEach((b) => b.setAttribute("aria-pressed", "false"));
      botao.setAttribute("aria-pressed", "true");
      simulador.style.setProperty("--porta", botao.dataset.cor);
      simulador.style.setProperty("--veio", botao.dataset.veio);
      nome.textContent = botao.dataset.nome;
    });
  });
}

// Filtro de projetos
const grade = document.querySelector("[data-filtravel]");
if (grade) {
  const estado = { ambiente: "todos", regiao: "todas" };
  const cards = [...grade.querySelectorAll(".projeto")];
  const contagem = document.querySelector(".contagem");
  const vazio = grade.querySelector(".vazio");

  // Permite abrir já filtrado: projetos.html?ambiente=cozinha&regiao=serrana
  const params = new URLSearchParams(location.search);
  if (params.get("ambiente")) estado.ambiente = params.get("ambiente");
  if (params.get("regiao")) estado.regiao = params.get("regiao");

  function aplicar() {
    let visiveis = 0;
    cards.forEach((c) => {
      const ok =
        (estado.ambiente === "todos" || c.dataset.ambiente === estado.ambiente) &&
        (estado.regiao === "todas" || c.dataset.regiao === estado.regiao);
      c.hidden = !ok;
      if (ok) visiveis++;
    });
    vazio.hidden = visiveis > 0;
    contagem.textContent = visiveis === 1 ? "1 projeto" : `${visiveis} projetos`;
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", estado[chip.dataset.grupo] === chip.dataset.valor);
    });
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      estado[chip.dataset.grupo] = chip.dataset.valor;
      aplicar();
    });
  });
  document.querySelector("[data-limpar]")?.addEventListener("click", () => {
    estado.ambiente = "todos";
    estado.regiao = "todas";
    aplicar();
  });
  aplicar();
}

// Formulário: monta a mensagem e abre o WhatsApp (sem servidor por enquanto)
document.querySelectorAll("form[data-orcamento]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = new FormData(form);
    const nomeCliente = (dados.get("nome") || "").trim();
    const regiao = dados.get("regiao");
    const erro = form.querySelector(".erro");
    if (!nomeCliente || !regiao) {
      erro.textContent = !nomeCliente ? "Escreva seu nome para continuar." : "Escolha a sua região para continuar.";
      erro.hidden = false;
      return;
    }
    erro.hidden = true;
    const ambientes = dados.getAll("ambiente");
    const linhas = [
      `Olá! Meu nome é ${nomeCliente}.`,
      `Quero um orçamento de móveis planejados.`,
      `Região: ${regiao}${dados.get("bairro") ? " – " + dados.get("bairro") : ""}`,
      ambientes.length ? `Ambientes: ${ambientes.join(", ")}` : "",
      dados.get("detalhes") ? `Detalhes: ${dados.get("detalhes")}` : "",
    ].filter(Boolean);
    window.open(linkZap(linhas.join("\n")), "_blank", "noopener");
  });
});
