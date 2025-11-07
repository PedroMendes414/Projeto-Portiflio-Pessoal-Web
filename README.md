---
# Projeto Portfólio Pessoal (Web)

Esse é o projeto de portfólio pessoal desenvolvido como parte da mentoria 2.0 em testes de software.

## 🚀 Sobre o Projeto

Este repositório contém o código-fonte do front-end (aplicação web) de um portfólio pessoal. O objetivo do projeto é demonstrar habilidades em testes de software servir como uma plataforma para a mentoria em testes de software, 
utilizando conceitos como: Plano de testes, Casos de teste, Tests charts e etc, utilizando a wiki do proprio github para registrar tudo, além do mais foi utilizado o Cypress para a automação de testes E2E.

**Este projeto consome uma API de back-end que deve estar em execução. Para mais detalhes, consulte a seção de Pré-requisitos.**

## 💻 Tecnologias Utilizadas

O projeto foi construído utilizando as seguintes tecnologias:

* **EJS (42.5%):** Utilizado como motor de templates para renderizar as páginas HTML de forma dinâmica.
* **CSS (32.5%):** Responsável pela estilização e design visual do portfólio.
* **JavaScript (25.0%):** Utilizado para a lógica de front-end e interatividade da aplicação.
* **Node.js / Express:** (Inferido pela estrutura) Utilizado para o servidor back-end que serve a aplicação web.
* **Cypress:** Utilizado para a automação de testes E2E (End-to-End).

## 📂 Estrutura do Projeto:


O repositório está organizado da seguinte maneira:
* **`/cypress`**: Contém todos os testes automatizados (E2E) e configurações relacionadas ao Cypress.
* **`/public`**: Armazena arquivos estáticos servidos diretamente ao cliente (CSS, JS de front-end, imagens).
* **`/resources`**: Destinado a armazenar mídias e outros recursos.
* **`/src`**: Contém a lógica principal da aplicação do lado do servidor (Express).
* **`/views`**: Contém os arquivos de template EJS, que são renderizados para formar as páginas HTML.

## 🛠️ Como Baixar e Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

### 1. Pré-requisitos

* **Node.js:** [Node.js](https://nodejs.org/en/) instalado.
* **Git:** [Git](https://git-scm.com/) instalado.
* **API Back-end:** A API de back-end deve estar clonada e em execução.
    * Repositório da API: [https://github.com/PedroMendes414/Projeto-Portiflio-Pessoal-API](https://github.com/PedroMendes414/Projeto-Portiflio-Pessoal-API)

### 2. Baixando o Repositório (Aplicação Web)

Clone este repositório usando Git:

```bash
git clone [https://github.com/PedroMendes414/Projeto-Portiflio-Pessoal-Web.git](https://github.com/PedroMendes414/Projeto-Portiflio-Pessoal-Web.git)
cd Projeto-Portiflio-Pessoal-Web
```

### 3. Instalando as Dependências:]
```bash
npm install
```

### 4. Executando a Aplicação
```bash
npm start
```
# Testes
Este projeto utiliza Cypress para testes End-to-End, garantindo a qualidade e o funcionamento esperado das interfaces e fluxos de usuário.

1. Para abrir a interface do Cypress (Modo Interativo):
```bash
npx cypress open
```
2. Para executar os testes em modo "headless" (via terminal):
```bash
npx cypress run
```
3. Os relatórios HTML utilizando o mochawasame serão gerados em:
```bash
reports/html
```
