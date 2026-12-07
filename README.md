# Testadores da Google Play

Página simples (HTML/CSS/JS puro, sem build) para chamar testadores de um
**teste fechado** da Google Play. A pessoa abre o link, segue 3 passos e já
vira testadora — ninguém precisa aprovar.

## Como funciona

1. Um **Grupo Google aberto** ("qualquer pessoa pode participar").
2. Esse grupo é ligado como lista de testadores na faixa de teste fechado
   (ex.: "Teste fechado - Alpha") da Play Console.
3. A página manda a pessoa: entrar no grupo → aceitar o convite em
   `play.google.com/apps/testing/<pacote>` → instalar pela Play.
4. Aviso para manter o app instalado por 14 dias.

A página não envia nem guarda dados em servidor. O progresso dos passos fica
salvo só no aparelho da pessoa.

## Outro app

Em `config.js`, copie o bloco `sensei-timer-tv`, troque nome, ícone, pacote e
link do grupo, e mande o link com `?app=<chave>`.

## Ver no computador

```bash
cd ~/Documents/testadores-play && python3 -m http.server 8090
```

Abra http://127.0.0.1:8090
