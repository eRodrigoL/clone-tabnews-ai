# AGENTS.md

Orientações para todos os agentes que trabalham neste repositório.

## GitHub Flow

Siga o GitHub Flow para toda alteração.

1. Atualize a `main` local com a `origin/main` e sempre crie a branch de trabalho a partir dessa `main` atualizada.
2. Faça os commits na branch de trabalho, publique-a no remoto e abra um pull request para a `main`.
3. Após o merge, volte para a `main`, atualize-a e apague a branch de trabalho tanto localmente quanto no remoto.

## Tecnologias

- Next.js com App Router e React.
- JavaScript e CSS.

Consulte o `package.json` para as versões das dependências, o requisito de Node.js e os scripts disponíveis.

## Comandos disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia o servidor de produção após o build.
- `npm run lint`: verifica o código com ESLint.
- `npm run format`: formata os arquivos com Prettier.
- `npm run format:check`: verifica a formatação com Prettier.
- `npm test`: gera o build e executa os testes de ponta a ponta.

## Testes de rotas

Toda rota deve ter um teste de ponta a ponta (e2e) que faça uma requisição HTTP ao servidor Next.js em execução. A suíte deve usar uma instância real do PostgreSQL e verificar no banco os dados retornados pelas rotas que o consultam, sem mocks do servidor ou do banco.
