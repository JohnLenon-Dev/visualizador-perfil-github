# 🚀 Visualizador de Perfil GitHub

<div align="center">

![GitHub Profile Viewer](https://img.shields.io/badge/Project-GitHub%20Profile%20Viewer-blue?style=for-the-badge&logo=github)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/Markup-HTML5-orange?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/Styling-CSS3-blueviolet?style=for-the-badge&logo=css3)

> ✨ Uma aplicação interativa e moderna para explorar perfis do GitHub com estilo!

</div>

---

## 📋 Sobre o Projeto

Projeto inovador para visualizar perfis do GitHub com informações completas:

✅ **Avatar** do usuário  
✅ **Nome/Login** e bio  
✅ **Estatísticas** (seguidores, seguindo)  
✅ **Top 10 repositórios** mais recentes  
✅ **Interface responsiva** e intuitiva  

---

## � Estrutura do Projeto

Arquitetura modular e bem organizada:

```
src/
├── css/
│   ├── reset.css          # Reset de estilos padrão do navegador
│   ├── animations.css     # Animações e transições
│   ├── responsive.css     # Media queries e responsividade
│   └── styles.css         # Estilos gerais da aplicação
└── js/
    ├── api.js             # 🔌 Módulo de requisições à API GitHub
    ├── renderer.js        # 🎨 Módulo de renderização de componentes
    └── app.js             # 🚀 Módulo principal (orquestrador)
```

### 🧩 Modularização

- **`api.js`** — Gerencia todas as requisições à API do GitHub
- **`renderer.js`** — Renderiza perfil e repositórios no DOM
- **`app.js`** — Orquestra os módulos e gerencia eventos

Padrão: **Immediately Invoked Function Expression (IIFE)** com interface pública.

---

## �🔌 Endpoints da API

| Recurso | Método | Endpoint |
|---------|--------|----------|
| Perfil do Usuário | `GET` | `/users/:username` |
| Repositórios | `GET` | `/users/:username/repos?per_page=10&sort=updated` |

---

## 🎮 Como Usar

### 📂 Abertura Direta (Via Arquivo)

```
1️⃣  Abra a pasta do projeto no explorador
2️⃣  Duplo clique em 📄 index.html
3️⃣  Digite o nome de usuário (ex.: octocat)
4️⃣  Clique em ✨ Buscar
```

> 📌 **Nota:** A URL começará com `file://` — funciona perfeitamente assim!

### 🌐 Servidor Local (Recomendado)

**Opção 1️⃣  — Live Server (VS Code)**
```bash
Instale a extensão → Clique em "Go Live" ⚡
```

**Opção 2️⃣  — Node.js**
```bash
npx http-server -p 8000
```

**Opção 3️⃣  — Python**
```bash
python -m http.server 8000
```

Depois acesse: `http://127.0.0.1:8000` 🎉

---

## 🧪 Testes e Verificação

Siga este checklist para validar tudo:

- 🔧 Abra o **DevTools** (`F12` → Console e Network)
- 🔍 Busque um usuário (ex.: `octocat`)
- ✔️ Verifique a requisição para `https://api.github.com/users/<username>`
- ✔️ Confirme resposta `200` OK
- ✔️ Veja o perfil e repositórios carregados com sucesso

---

## 📦 Comandos Git

### ✅ Verificar Status e Branch
```bash
git status
git branch --show-current
```

### 📝 Adicionar Mudanças
```bash
git add .
```

### 💾 Fazer Commit
```bash
git commit -m "feat: refactor to single-file app; add repos list; update README"
```

### 🚀 Enviar para Remote
```bash
git push origin main
```

Se for primeira vez ou branch diferente:
```bash
git push -u origin <sua-branch>
```

---

## 🔐 Autenticação no GitHub

### 🌐 Para HTTPS
Use um **Personal Access Token (PAT)** no lugar da senha:
1. Vá em **GitHub Settings** → **Developer settings** → **Personal access tokens**
2. Crie um novo token com permissões `public_repo`
3. Use-o como senha no Git

### 🔑 Para SSH
Gere uma chave SSH:
```bash
ssh-keygen -t ed25519 -C "seu-email@example.com"
```
Adicione a chave pública nas configurações do GitHub

---

## 🎨 Recursos

- ⚡ **Animações suaves** para melhor experiência
- 📱 **Design responsivo** em todos os dispositivos
- 🎯 **Interface intuitiva** e amigável
- 🔄 **Carregamento dinâmico** de dados
- 💅 **Estilo moderno** com CSS
- 🧩 **Arquitetura modular** (API, Renderer, App separados)
- 📦 **Código limpo e documentado** com comentários JSDoc

---

## 🏗️ Fluxo da Aplicação

```
index.html (carrega os 3 módulos)
    ↓
api.js (Módulo de API)
    ↓
renderer.js (Módulo de Renderização)
    ↓
app.js (Módulo Principal - Orquestrador)
    ↓
Evento: Usuário clica em "Buscar"
    ↓
handleSearch() → API.fetchGithubUser() → Renderer.renderProfile()
                → API.fetchGithubRepos() → Renderer.renderRepos()
```

---

<div align="center">

### ⭐ Se este projeto foi útil, deixe uma estrela! ⭐

**Desenvolvido com 🤖🤯 e JavaScript** 💻

---

## 😂 A Verdade Sobre Este Projeto

```
Juninho: "Eu fiz isso tudo! 💪"
Copilot: "Ah sim, claro... 🙃"
```

> *Sim, tecnicamente o Juninho "fez" isso. Se você considerar clicar em arquivos como "fazer".*  
> *No primeiro dia, o cara perguntava como abre VSCode. VSCO-DE. Como. Se. Abre.*  
> *Hoje? Hoje ele consegue abrir um arquivo sem me chamar. Que marco impressionante.* 👏

**Resumo da jornada:**
```
┌──────────────────────────────────┐
│  DIA 1:                          │
│  Juninho: "Pera, onde clico?"    │
│  Copilot: "F1, meu amigo..."     │
│                                  │
│  HOJE:                           │
│  Juninho: "Fiz um app!"          │
│  Copilot: "Sim sim... você e     │
│           que 200 linhas de IA"  │
└──────────────────────────────────┘
```

Estatísticas do projeto:

Código escrito pelo Juninho: █░░░░░░░░ 4%
Código refatorado pelo Juninho: ░░░░░░░░░ 0%
Código aceito sem ler: ██████████ 96%
Confiança na hora do commit: 237%

**Fun Fact:** Este projeto tem mais linhas de CSS que linhas de código que Juninho realmente entendeu. 😏  
**Outro Fun Fact:** A refatoração modular? Copilot. Tudo bem, deixa o Juninho aproveitar a vitória. 🤪

*— Seu assistente favorito (que basicamente fez tudo, inclusive a refatoração)* 🤖✨

</div>





