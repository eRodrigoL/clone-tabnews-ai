# Clone TabNews

O projeto está em desenvolvimento. A página inicial exibe o total de publicações do TabNews e oferece um link para o site oficial.

## Como rodar localmente

Você precisa de Node.js 26 e npm. Se usar o nvm, execute `nvm install` na raiz do repositório para instalar e ativar a versão indicada em `.nvmrc`. Na raiz do repositório, instale as dependências e inicie o servidor de desenvolvimento:

```sh
npm ci
npm run dev
```

Abra <http://localhost:3000>.

Para usar `/api/v1/status` e executar os testes de ponta a ponta com o banco local, configure `POSTGRES_USER`, `POSTGRES_PASSWORD` e `POSTGRES_DB` em `.env.development` e inicie o PostgreSQL com `docker compose up -d --wait postgres`. O host e a porta padrão são `127.0.0.1` e `5432`.

A rota e os testes dão prioridade à `DATABASE_URL` quando ela está configurada. Em URLs do Neon sem `sslmode`, a conexão usa `verify-full`.

## Scripts

| Comando                | Descrição                                                          |
| ---------------------- | ------------------------------------------------------------------ |
| `npm run dev`          | Inicia o servidor de desenvolvimento.                              |
| `npm run build`        | Gera o build de produção.                                          |
| `npm start`            | Inicia o servidor de produção após o build.                        |
| `npm test`             | Gera o build, testa as rotas HTTP com Vitest e encerra o servidor. |
| `npm run lint`         | Verifica o código com ESLint.                                      |
| `npm run format`       | Formata os arquivos com Prettier.                                  |
| `npm run format:check` | Verifica a formatação com Prettier.                                |

## Estrutura do projeto

O projeto usa Next.js com App Router, React, JavaScript e CSS.

- `app/page.js` implementa a página inicial e consulta o total de publicações no servidor.
- `app/celebration.js` exibe a animação de confetes no navegador e respeita a preferência por movimento reduzido.
- `app/layout.js` define o idioma e os metadados da aplicação e carrega `app/globals.css`.

O contador usa o cabeçalho `x-pagination-total-rows` da API pública do TabNews. A consulta tem revalidação configurada para 60 segundos e um limite de 8 segundos por tentativa. Se o total estiver indisponível, a página exibe uma mensagem no lugar do contador.
