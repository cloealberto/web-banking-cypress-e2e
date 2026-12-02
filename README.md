# Web Banking — Automação de Testes E2E com Cypress

![Cypress](https://img.shields.io/badge/Cypress-14.5.1-17202C?style=for-the-badge&logo=cypress&logoColor=69D3A7)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Mochawesome](https://img.shields.io/badge/Reports-Mochawesome_HTML-4CAF50?style=for-the-badge)
[![Cypress E2E Tests](https://github.com/cloealberto/web-banking-cypress-e2e/actions/workflows/cypress.yml/badge.svg)](https://github.com/cloealberto/web-banking-cypress-e2e/actions/workflows/cypress.yml)

Projeto de portfólio focado em **automação de testes End-to-End (E2E)** utilizando **Cypress** e **JavaScript**, estruturado com **Custom Commands modularizados**, **Fixtures**, **boas práticas de seleção de elementos** e **geração automática de relatórios em HTML**.

---

## Objetivo do Projeto

Demonstrar, na prática, como estruturar e escalar uma suíte de testes E2E com **Cypress** para uma aplicação web bancária (**Web Banking**), cobrindo fluxos críticos de **autenticação (login)** e **transferências entre contas**.

O foco vai além de fazer testes passarem: o projeto aplica padrões de engenharia de qualidade voltados para **manutenibilidade**, **legibilidade**, **reutilização de código** e **rastreabilidade de evidências**.

---

## Componentes e Estrutura do Projeto

```text
web-banking-cypress-e2e/
├── .github/
│   └── workflows/
│       └── cypress.yml                # Pipeline CI no GitHub Actions (MySQL + API + Web + Cypress)
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js                # Cenários E2E de autenticação
│   │   └── transfer.cy.js             # Cenários E2E de transferências bancárias
│   ├── fixtures/
│   │   └── credentials.json           # Massa de dados (credenciais válidas e inválidas)
│   └── support/
│       ├── commands/
│       │   ├── common.js              # Comandos reutilizáveis de UI (toast, combobox)
│       │   ├── login.js               # Comandos de domínio para autenticação
│       │   └── transfers.js           # Comandos de domínio para transferências
│       ├── commands.js                # Ponto central de registro dos Custom Commands
│       └── e2e.js                     # Setup global e registro do mochawesome reporter
├── cypress.config.js                  # Configuração do Cypress (baseUrl e reporter HTML)
├── jsconfig.json                      # Configuração de tipagem/IntelliSense do Cypress
├── package.json                       # Dependências e scripts de execução
└── .gitignore                         # Exclusão de node_modules e artefatos gerados
```

### Principais tecnologias e módulos
- **Cypress (`^14.5.1`):** framework principal para execução dos testes E2E, asserções, navegação no DOM e captura de screenshots.
- **Custom Commands (`cypress/support/commands/`):** abstração de ações repetitivas e fluxos de negócio, divididos por responsabilidade:
  - `common.js`: `cy.validaMensagemDoToast(mensagem)` e `cy.selecionaOpcaoNaComboBox(labelDoCampo, opcao)`.
  - `login.js`: `cy.loginComCredenciaisValidas()` e `cy.loginComCredenciaisInvalidas()`.
  - `transfers.js`: `cy.fazerTransferencia(contaOrigem, contaDestino, valor)`.
- **Fixtures (`cypress/fixtures/`):** separação da massa de testes (`credentials.json`) da lógica das specs.
- **Cypress Mochawesome Reporter (`^5.0.0`):** geração automática de relatórios interativos em HTML consolidando resultados, tempo de execução e evidências.

---

## Guia de Instalação e Execução

### Pré-requisitos
Antes de rodar os testes, certifique-se de ter:
1. **[Node.js](https://nodejs.org/)** (versão LTS recomendada) e **npm** instalados.
2. As aplicações alvo em execução localmente:
   - **API:** [banco-api](https://github.com/juliodelimas/banco-api) rodando em `http://localhost:3000` com banco MySQL configurado.
   - **Aplicação Web:** [banco-web](https://github.com/juliodelimas/banco-web) rodando em `http://localhost:4000` *(URL configurada como `baseUrl` no `cypress.config.js`)*.

### 1. Clonar o repositório
```bash
git clone https://github.com/cloealberto/web-banking-cypress-e2e.git
cd web-banking-cypress-e2e
```

### 2. Instalar as dependências
Todas as dependências do projeto estão declaradas no `package.json`:
```bash
npm install
```

### 3. Executar os testes

- **Modo headless (executa toda a suíte no terminal e gera relatório HTML):**
  ```bash
  npm test
  ```

- **Modo interativo (abre a interface gráfica do Cypress com Time Travel para debug):**
  ```bash
  npm run cy:open
  ```

- **Executar uma spec específica:**
  ```bash
  npm test -- --spec "cypress/e2e/login.cy.js"
  npm test -- --spec "cypress/e2e/transfer.cy.js"
  ```

- **Executar em modo headed (visualizando o navegador pelo CLI):**
  ```bash
  npm run cy:headed
  ```

- **Sobrescrever a `baseUrl` para outro ambiente (opcional):**
  ```bash
  npx cypress run --config baseUrl=https://sua-url-de-qa.com
  ```

---

## Relatórios em HTML

A cada execução via CLI (`npm test`), o **`cypress-mochawesome-reporter`** gera automaticamente um relatório completo em HTML na pasta `cypress/reports/html/`.

Para visualizar o resultado, abra no navegador o arquivo:
```text
cypress/reports/html/index.html
```

O relatório apresenta:
- Resumo geral de testes aprovados, falhos e pendentes;
- Detalhamento por suíte (`Login`, `Transferências`) e tempo de execução de cada cenário;
- Evidências de screenshots integradas em caso de falhas ou capturas manuais.

*(A pasta `cypress/reports` está listada no `.gitignore` para manter o repositório limpo de artefatos gerados automaticamente.)*

---

## Integração Contínua (GitHub Actions)

O workflow [.github/workflows/cypress.yml](.github/workflows/cypress.yml) executa automaticamente a suíte E2E a cada **push** ou **Pull Request** direcionado à branch `main` (e também permite disparo manual via `workflow_dispatch`).

Em cada execução no CI, o pipeline:
1. Provisiona um container de serviço **MySQL 8.0** e inicializa o schema e a massa de dados de teste.
2. Clona e sobe automaticamente a [banco-api](https://github.com/juliodelimas/banco-api) (porta `3000`) e o [banco-web](https://github.com/juliodelimas/banco-web) (porta `4000`).
3. Executa toda a suíte Cypress em modo headless (`npm test`).
4. Publica o relatório HTML (`mochawesome-html-report`) e os screenshots (`cypress-screenshots`) como *Artifacts* disponíveis para download na aba **Actions**.

---

## Testes Implementados

### 1. Autenticação (`cypress/e2e/login.cy.js`)
| Cenário | Descrição | Validação |
| :--- | :--- | :--- |
| **Login com credenciais válidas** | Realiza autenticação utilizando credenciais válidas da fixture via `cy.loginComCredenciaisValidas()` | Exibe o título `Realizar Transferência` no dashboard |
| **Login com credenciais inválidas** | Tenta autenticar com credenciais inválidas via `cy.loginComCredenciaisInvalidas()` | Exibe o toast com a mensagem `Erro no login. Tente novamente.` |

### 2. Transferências (`cypress/e2e/transfer.cy.js`)
| Cenário | Descrição | Validação |
| :--- | :--- | :--- |
| **Transferência com dados e valor válidos** | Autentica no `beforeEach` e executa transferência entre contas com valor válido (`11`) via `cy.fazerTransferencia()` | Exibe o toast `Transferência realizada!` |
| **Transferência acima de R$ 5.000,00 sem token** | Tenta transferir valor superior ao limite (`5000.01`) sem informar token de autenticação | Exibe o toast `Autenticação necessária para transferências acima de R$5.000,00.` |

---

## Boas Práticas Aplicadas

- **Custom Commands modularizados por domínio:** separa ações genéricas de interface (`common.js`) das regras de negócio (`login.js`, `transfers.js`), mantendo os arquivos de teste curtos, declarativos e fáceis de manter.
- **Uso de Hooks (`beforeEach`):** elimina código repetido de navegação (`cy.visit('/')`) e autenticação antes de cada cenário, garantindo independência entre os testes.
- **Separação de massa de dados com Fixtures:** credenciais organizadas em `cypress/fixtures/credentials.json` em vez de valores fixos espalhados pelos testes.
- **Configuração centralizada com `baseUrl`:** permite usar rotas relativas (`cy.visit('/')`) e trocar de ambiente facilmente via CLI sem alterar o código das specs.
- **Navegação hierárquica no DOM + Aliases (`@alias`):** interação resiliente com componentes sem `id` único (como comboboxes) usando `label[for="..."]`, `.parent()` e `.as()`, evitando seletores CSS frágeis.
- **Seletores semânticos:** priorização de atributos estáveis e texto visível ao usuário (`cy.contains('button', 'Entrar')`).
- **Evidências e Relatórios automatizados:** screenshots estratégicos + relatório HTML consolidado via `cypress-mochawesome-reporter`.
- **Higiene de repositório e DX (Developer Experience):** `.gitignore` cobrindo `node_modules`, `screenshots`, `videos`, `downloads`, `reports` e variáveis de ambiente; `jsconfig.json` habilitando IntelliSense do Cypress; histórico versionado com branches por contexto e mensagens no padrão **Conventional Commits**.

---

## Autor

Desenvolvido por **Cloe Alberto de Souza** — [GitHub](https://github.com/cloealberto)
