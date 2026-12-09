// Configuração dos apps que podem receber testadores.
// Para outro app: copie o bloco "sensei-timer-tv", troque os dados e
// mande o link com ?app=<chave>  (ex.: .../?app=meu-outro-app).
// Sem ?app= a página usa o app de PADRAO.
window.TESTADORES_CONFIG = {
  padrao: "sensei-timer-tv",

  apps: {
    "sensei-timer-tv": {
      nome: "Timer Sensei TV",
      nomeNaLoja: "Timer Sensei",
      icone: "img/sensei-timer.png",
      pacote: "br.com.senseitimer.tv",
      // Grupo Google aberto ("qualquer pessoa pode participar"),
      // ligado como lista de testadores no "Teste fechado - Alpha".
      grupoUrl: "https://groups.google.com/g/sensei-timer-testadores",
      grupoEmail: "sensei-timer-testadores@googlegroups.com",
      dispositivos: "na sua TV (Android TV, Google TV ou TV Box com Google Play)",
      dias: 14,
      contato: "contato@senseitimer.com.br",
    },
  },
};
