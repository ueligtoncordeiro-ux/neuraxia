# Como subir o projeto no GitHub — Passo a Passo

> Guia completo para quem está fazendo isso pela primeira vez.  
> Tempo estimado: 15 minutos.

---

## O que você vai precisar

- [ ] Conta no GitHub → [github.com](https://github.com) (gratuita)
- [ ] Git instalado no seu computador → [git-scm.com](https://git-scm.com)
- [ ] Os arquivos do projeto (pasta `neuraxia-crm/`)

---

## Parte 1 — Criar a conta e o repositório no GitHub

### 1.1 Criar conta (se ainda não tiver)
1. Acesse [github.com](https://github.com)
2. Clique em **Sign up**
3. Use o e-mail da neuraxIA
4. Escolha o plano **Free**

### 1.2 Criar o repositório
1. No GitHub, clique no **+** no canto superior direito → **New repository**
2. Preencha:
   - **Repository name:** `neuraxia-crm`
   - **Description:** `neuraxIA Retail Intelligence Platform`
   - **Visibility:** `Private` ← importante, o código é proprietário
   - **NÃO** marque "Add a README file" (já temos um)
3. Clique em **Create repository**
4. Guarde a URL do repositório — vai ser algo como:  
   `https://github.com/SEU_USUARIO/neuraxia-crm.git`

---

## Parte 2 — Instalar o Git no computador

### Windows
1. Acesse [git-scm.com/download/win](https://git-scm.com/download/win)
2. Baixe e instale com as configurações padrão
3. Abra o **Git Bash** (aparece no menu iniciar após instalação)

### Mac
1. Abra o **Terminal** (Command+Space → "Terminal")
2. Digite: `git --version`
3. Se não estiver instalado, o Mac vai oferecer instalar automaticamente

---

## Parte 3 — Configurar o Git pela primeira vez

Abra o terminal (Git Bash no Windows, Terminal no Mac) e execute:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

Use o mesmo e-mail da sua conta GitHub.

---

## Parte 4 — Subir o projeto

### 4.1 Abrir o terminal na pasta do projeto

**Windows:**
1. Abra a pasta `neuraxia-crm` no Explorer
2. Clique com botão direito em espaço vazio
3. Selecione **Git Bash Here** ou **Open in Terminal**

**Mac:**
1. Abra o Terminal
2. Digite `cd ` (com espaço no final)
3. Arraste a pasta `neuraxia-crm` para o terminal
4. Pressione Enter

### 4.2 Inicializar o repositório Git local

```bash
git init
```

Você verá: `Initialized empty Git repository in .../neuraxia-crm/.git/`

### 4.3 Conectar com o repositório no GitHub

Substitua `SEU_USUARIO` pelo seu usuário GitHub:

```bash
git remote add origin https://github.com/SEU_USUARIO/neuraxia-crm.git
```

### 4.4 Adicionar todos os arquivos

```bash
git add .
```

### 4.5 Criar o primeiro commit

```bash
git commit -m "feat: neuraxIA CRM v0.1 MVP — Retail Intelligence Platform"
```

### 4.6 Enviar para o GitHub

```bash
git branch -M main
git push -u origin main
```

Na primeira vez, o GitHub vai pedir seu usuário e senha.  
**Atenção:** a senha pedida não é a senha do GitHub, é um **Token de Acesso Pessoal**.

---

## Parte 5 — Criar o Token de Acesso (necessário para push)

1. No GitHub → clique na sua foto → **Settings**
2. Role até o final → **Developer settings**
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token**
4. Preencha:
   - **Note:** `neuraxia-crm deploy`
   - **Expiration:** 90 days (ou No expiration)
   - **Scopes:** marque `repo` (acesso completo aos repositórios)
5. Clique **Generate token**
6. **Copie o token gerado — ele só aparece uma vez**
7. Quando o Git pedir a senha no terminal, cole este token

---

## Parte 6 — Verificar se funcionou

1. Acesse `https://github.com/SEU_USUARIO/neuraxia-crm`
2. Você deve ver os arquivos do projeto:
   ```
   docs/
   public/
   src/
   .env.example
   .gitignore
   index.html
   package.json
   README.md
   vite.config.js
   ```

---

## Como atualizar o projeto (após mudanças)

Sempre que fizer alterações nos arquivos, execute no terminal dentro da pasta `neuraxia-crm`:

```bash
# 1. Verificar o que mudou
git status

# 2. Adicionar as mudanças
git add .

# 3. Descrever o que foi alterado
git commit -m "fix: corrige bug de input nos formulários"

# 4. Enviar para o GitHub
git push
```

### Exemplos de mensagens de commit

```bash
git commit -m "feat: adiciona módulo de campanhas com agendamento"
git commit -m "fix: corrige perda de foco nos campos de empresa"
git commit -m "style: ajusta paleta de cores do dashboard"
git commit -m "docs: atualiza README com instruções de deploy"
```

---

## Comandos Git mais usados

| Comando | O que faz |
|---|---|
| `git status` | Mostra arquivos alterados |
| `git add .` | Prepara todos os arquivos para commit |
| `git commit -m "mensagem"` | Salva um ponto de restauração |
| `git push` | Envia para o GitHub |
| `git pull` | Baixa atualizações do GitHub |
| `git log --oneline` | Histórico de commits |

---

## Próximo passo após o GitHub

Com o repositório no ar, o próximo passo é configurar o deploy automático no Hostinger.  
Consulte o arquivo `docs/DEPLOY.md` para o passo a passo completo.

---

**© 2025 neuraxIA — Uma solução neuraxIA.**
