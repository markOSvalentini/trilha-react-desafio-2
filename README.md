# GitHub Wiki

Aplicação React para montar uma lista de repositórios do GitHub.

## Funcionalidades

- Buscar um repositório por `dono/nome` (ex.: `facebook/react`) ou pelo endereço completo
- Abrir o repositório no GitHub
- Remover um repositório da lista

A lista não é salva: ela é perdida ao recarregar a página.

## Tecnologias

React, styled-components e axios.

## Como rodar

```bash
npm install
npm start
```

Acesse http://localhost:3000. Para gerar a versão de produção, use `npm run build`.
