# Guia de Deploy — Hostinger

> Como colocar o neuraxIA CRM no ar com domínio próprio usando sua hospedagem Hostinger.

---

## Opção A — Deploy via GitHub Actions (recomendado)

Após qualquer `git push`, o site é atualizado automaticamente.

### Passo 1 — Criar o arquivo de workflow

Crie o arquivo `.github/workflows/deploy.yml` no repositório:

```yaml
name: Deploy neuraxIA CRM

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          VITE_RELEVANCE_AGENT_URL: ${{ secrets.VITE_RELEVANCE_AGENT_URL }}
          VITE_BASE44_APP_ID: ${{ secrets.VITE_BASE44_APP_ID }}

      - name: Deploy to Hostinger via FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.4
        with:
          server: ${{ secrets.FTP_SERVER }}
          username: ${{ secrets.FTP_USERNAME }}
          password: ${{ secrets.FTP_PASSWORD }}
          local-dir: ./dist/
          server-dir: /public_html/
```

### Passo 2 — Adicionar secrets no GitHub

1. No GitHub, vá em **Settings** → **Secrets and variables** → **Actions**
2. Adicione os seguintes secrets:

| Secret | Onde encontrar |
|---|---|
| `FTP_SERVER` | Hostinger → Hospedagem → FTP (ex: `ftp.seudominio.com.br`) |
| `FTP_USERNAME` | Hostinger → Hospedagem → FTP → Usuário FTP |
| `FTP_PASSWORD` | Hostinger → Hospedagem → FTP → Senha FTP |
| `VITE_RELEVANCE_AGENT_URL` | Relevance AI → Deploy → Embed URL |
| `VITE_BASE44_APP_ID` | Base44 → Settings → App ID |

---

## Opção B — Deploy manual (mais simples para começar)

### Passo 1 — Gerar o build local

```bash
npm run build
```

Isso cria a pasta `dist/` com todos os arquivos prontos para produção.

### Passo 2 — Acessar o Hostinger File Manager

1. Acesse o painel do Hostinger
2. Vá em **Hospedagem** → **Gerenciador de Arquivos**
3. Navegue até a pasta `public_html/`

### Passo 3 — Fazer upload

1. Selecione todos os arquivos da pasta `dist/` local
2. Faça upload para `public_html/`
3. Confirme que o arquivo `index.html` está na raiz de `public_html/`

### Passo 4 — Configurar o domínio

1. No Hostinger → **Domínios** → aponte `app.neuraxia.com.br` (ou subdomínio escolhido) para `public_html/`
2. Ative o SSL gratuito (Let's Encrypt) em **SSL** → **Instalar**

---

## Configuração do roteamento (SPA)

Como o neuraxIA CRM é uma Single Page Application, crie o arquivo `.htaccess` na raiz do `public_html/`:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

Isso garante que todas as rotas sejam redirecionadas para o `index.html`, evitando erros 404 ao navegar diretamente para uma URL.

---

## Domínios sugeridos

| URL | Uso |
|---|---|
| `app.neuraxia.com.br` | CRM principal |
| `neuraxia.com.br` | Site institucional (já existente) |
| `contextia.com` | ConteXtIA (já configurado) |

---

## Verificação pós-deploy

Acesse a URL e verifique:

- [ ] Dashboard carrega com dados mockados
- [ ] Fontes Syne e Space Mono carregam do Google Fonts
- [ ] Gráficos Recharts renderizam corretamente
- [ ] Navegação entre módulos funciona
- [ ] Formulários de empresa e usuário aceitam digitação sem perda de foco
- [ ] Chat IA responde (mesmo que com dados mock antes de integrar Relevance AI)
- [ ] Exportação CSV funciona no navegador

---

**© 2025 neuraxIA — Uma solução neuraxIA.**
