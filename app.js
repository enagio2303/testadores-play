(function () {
  var cfg = window.TESTADORES_CONFIG || {};
  var apps = cfg.apps || {};
  var chave = new URLSearchParams(location.search).get("app") || cfg.padrao;
  var app = apps[chave];

  if (!app) {
    document.querySelector(".wrap").innerHTML =
      '<p class="erro">Link inválido: app não encontrado. Peça o link certo para quem te convidou.</p>';
    return;
  }

  function $(id) { return document.getElementById(id); }

  document.title = "Seja testador do " + app.nome;
  $("nome-app").textContent = app.nome;
  $("nome-loja").textContent = app.nomeNaLoja || app.nome;
  $("dispositivos").textContent = app.dispositivos || "";
  $("dias").textContent = app.dias || 14;
  if (app.icone) {
    $("icone").src = app.icone;
    $("icone").alt = app.nome;
    $("favicon").href = app.icone;
  }

  $("link-grupo").href = app.grupoUrl;
  $("link-convite").href = "https://play.google.com/apps/testing/" + app.pacote;
  $("link-loja").href = "https://play.google.com/store/apps/details?id=" + app.pacote;

  if (app.grupoEmail) $("rodape-grupo").textContent = "Grupo: " + app.grupoEmail;
  if (app.contato) {
    $("rodape-contato").innerHTML = "Dúvidas: ";
    var a = document.createElement("a");
    a.href = "mailto:" + app.contato;
    a.textContent = app.contato;
    $("rodape-contato").appendChild(a);
  }

  // Progresso fica salvo só neste aparelho (não envia nada para lugar nenhum).
  var chaveSalva = "testadores-play:" + chave;
  var feitos = {};
  try { feitos = JSON.parse(localStorage.getItem(chaveSalva) || "{}") || {}; } catch (e) { feitos = {}; }

  var passos = document.querySelectorAll(".passo");

  function desenhar() {
    var total = 0;
    passos.forEach(function (li) {
      var n = li.getAttribute("data-passo");
      var ok = !!feitos[n];
      li.classList.toggle("feito", ok);
      if (ok) total++;
    });
    $("barra").style.width = (total / passos.length) * 100 + "%";
    $("progresso-texto").textContent = total + " de " + passos.length + " passos feitos";
    $("pronto").hidden = total !== passos.length;
  }

  function salvar() {
    try { localStorage.setItem(chaveSalva, JSON.stringify(feitos)); } catch (e) {}
  }

  passos.forEach(function (li) {
    var n = li.getAttribute("data-passo");
    li.querySelector(".botao").addEventListener("click", function () {
      feitos[n] = true;
      salvar();
      desenhar();
    });
  });

  $("recomecar").addEventListener("click", function () {
    feitos = {};
    salvar();
    desenhar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  desenhar();
})();
