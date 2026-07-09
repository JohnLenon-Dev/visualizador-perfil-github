# visualizador-perfil-github

Projeto simples para visualizar perfis do GitHub — avatar, nome/login, bio, seguidores, seguindo e lista dos 10 repositórios mais atualizados.

Endpoints utilizados

- Perfil: `GET /users/:username`
- Repositórios: `GET /users/:username/repos?per_page=10&sort=updated`

Como usar (abertura direta via arquivo `index.html`)

1. Abra a pasta do projeto no explorador de arquivos.
2. Dê um duplo clique em `index.html` para abrir no navegador (URL começará com `file://`).
3. No campo de busca digite o nome de usuário do GitHub (ex.: `octocat`) e clique em **Buscar**.

Observação: para compatibilidade máxima com import/export (ES Modules) e testes locais, recomendamos servir pelos métodos abaixo, mas a versão atual também funciona via `file://`.

Como rodar em servidor local (opcional, recomendado)

- Usando Live Server (VS Code): instale a extensão e clique em *Go Live*.
- Usando Node (sem instalar globalmente):
```
npx http-server -p 8000
```
- Usando Python:
```
python -m http.server 8000
```
Depois abra `http://127.0.0.1:8000` no navegador.

Testes e verificação

- Abra o DevTools (F12) → Console e Network.
- Busque um usuário (ex.: `octocat`).
- Verifique se a requisição `https://api.github.com/users/<username>` retorna `200` e se o perfil e repositórios aparecem.

Comandos Git básicos (na pasta do projeto)

- Verificar status e branch atual:
```
git status
git branch --show-current
```
- Adicionar mudanças:
```
git add .
```
- Fazer commit:
```
git commit -m "feat: refactor to single-file app; add repos list; update README"
```
- Enviar para o remote (ex.: `origin`):
```
git push origin main
```
Se sua branch for diferente ou for a primeira vez, use:
```
git push -u origin <sua-branch>
```

Notas sobre autenticação

- Para `HTTPS`, use um Personal Access Token (PAT) no lugar da senha.
- Para `SSH`, gere uma chave (`ssh-keygen`) e adicione a chave pública nas configurações do GitHub.

Se quiser, eu posso executar os comandos `git add`/`commit`/`push` agora a partir deste workspace.