# 🍹 DrinkMaster

Projeto desenvolvido para a disciplina de Programação Web Fullstack.

O sistema consiste em uma aplicação React SPA (Single Page Application) que consome a API pública TheCocktailDB para realizar buscas de drinks e exibir informações como imagem, categoria, tipo e instruções de preparo.

---

# 📌 Tecnologias utilizadas

* React.js
* Vite
* JavaScript
* Material UI
* Axios
* Context API
* useMemo
* Git/GitHub

---

# 🌐 API utilizada

TheCocktailDB:

[https://www.thecocktaildb.com/api.php](https://www.thecocktaildb.com/api.php)

A API fornece dados de drinks em formato JSON.

---

# ⚙️ Funcionalidades

* Busca de drinks por nome
* Exibição de imagem do drink
* Exibição da categoria
* Exibição do tipo (alcoólico/não alcoólico)
* Exibição do tipo de copo
* Exibição das instruções de preparo
* Traduções parciais para português
* Validação de campo obrigatório
* Mensagens de erro
* Interface responsiva
* Cards estilizados

---

# 🧠 Conceitos React utilizados

## Context API

Foi utilizada para gerenciamento global de estados da aplicação, incluindo:

* lista de drinks
* loading
* mensagens de erro

## useMemo

Foi utilizado para:

* otimizar a ordenação dos drinks
* evitar renderizações desnecessárias

---

# 🎨 Biblioteca externa utilizada

Material UI

A biblioteca foi utilizada para:

* componentes visuais
* cards
* inputs
* botões
* grid responsivo
* alerts
* estilização geral da interface

---

# ▶️ Como executar o projeto

## 1. Clonar o repositório

```bash
git clone https://github.com/JvictorGarcia/FrontEND-React.git
```

---

## 2. Entrar na pasta do projeto

```bash
cd drinkmaster
```

---

## 3. Instalar dependências

```bash
npm install
```

---

## 4. Executar o projeto

```bash
npm run dev
```

---

## 5. Abrir no navegador

```text
http://localhost:5173
```

---

# 📂 Estrutura do projeto

```text
src/
 ├── components/
 ├── contexts/
 ├── App.jsx
 ├── main.jsx
```

---

# 🚀 Deploy

Projeto publicado utilizando Vercel.

---

# 👨‍💻 Desenvolvedor

José Victor Garcia

---

# 📖 Disciplina

AS64A - Programação Web Fullstack
