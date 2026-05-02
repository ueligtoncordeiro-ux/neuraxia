# neuraxIA — Retail Intelligence Platform

> CRM inteligente com análise de clientes, automação de marketing e agentes de IA para redes de franquias.

---

## Visão Geral

O **neuraxIA CRM** é o primeiro produto da **neuraxIA Retail Intelligence**, desenvolvido inicialmente para a rede de franquias **Puket, Lez a Lez e Hi-Happy**. O sistema centraliza dados de clientes, identifica padrões sazonais de compra, sugere campanhas personalizadas e aciona agentes de IA (via Relevance AI) para análise e automação.

```
neuraxIA (holding)
└── Retail Intelligence Platform  ← este repositório
    ├── Dashboard de KPIs
    ├── Gestão de Clientes (RFM)
    ├── Análise de Sazonalidade
    ├── Campanhas de Marketing
    ├── Importação de Dados (Fase 1)
    ├── Análise IA (chat com agentes)
    └── Configurações (empresas, usuários, módulos)
```

---

## Stack Técnica

| Camada | Tecnologia |
|---|---|
| Frontend | React 18 + Vite |
| Gráficos | Recharts |
| Agentes IA | Relevance AI (embed) |
| Autenticação | Base44 |
| Disparo de e-mails | SendGrid / Resend (Fase 2) |
| Deploy | Hostinger / GitHub Pages |

---

## Pré-requisitos

- **Node.js** v18 ou superior → [nodejs.org](https://nodejs.org)
- **npm** v9+ (vem junto com o Node)
- Conta no **GitHub** → [github.com](https://github.com)
- Conta no **Relevance AI** → [relevanceai.com](https://relevanceai.com)

---

## Instalação local

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/neuraxia-crm.git
cd neuraxia-crm

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Abra o arquivo .env e preencha os valores

# 4. Inicie o servidor de desenvolvimento
npm run dev
# Acesse: http://localhost:3000
```

---

## Scripts disponíveis

```bash
npm run dev      # Servidor local com hot reload
npm run build    # Gera a pasta dist/ para produção
npm run preview  # Preview da build de produção localmente
npm run lint     # Verifica erros de código
```

---

## Estrutura do projeto

```
neuraxia-crm/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx          # Ponto de entrada React
│   └── App.jsx           # Aplicação completa (componentes, dados, lógica)
├── docs/
│   ├── AGENTES.md        # Guia de criação dos agentes Relevance AI
│   └── DEPLOY.md         # Passo a passo de deploy no Hostinger
├── .env.example          # Template de variáveis de ambiente
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## Módulos do sistema

| Módulo | Status | Descrição |
|---|---|---|
| Dashboard | ✅ MVP | KPIs, gráficos, alertas dos agentes |
| Clientes | ✅ MVP | Base RFM, filtros, edição, exportação CSV |
| Sazonalidade | ✅ MVP | Padrões históricos e previsão IA |
| Campanhas | ✅ MVP | Criação, agendamento, métricas |
| Relatórios | ✅ MVP | Exportação por módulo e filtros |
| Análise IA | ✅ MVP | Chat com agente neuraxIA (embed Relevance AI) |
| Importar Dados | ✅ MVP | Upload CSV/XLSX, mapeamento de colunas |
| Configurações | ✅ MVP | Empresas, usuários, módulos, integrações |
| Auth Base44 | 🔄 Sprint 3 | Login real com controle de acesso |
| Redes Sociais | 📋 Fase 2 | Meta Graph API |
| WhatsApp | 📋 Fase 2 | BSP (Zenvia / Twilio) |

---

## Arquitetura de dados (Fase 1)

```
GESTOR DA FRANQUIA
      │
      │ Upload manual (CSV/XLSX)
      ▼
 neuraxIA CRM
 (mapeamento + validação)
      │
      ▼
 Agentes Relevance AI
 (análise + recomendações)
      │
      ▼
 Dashboard + Alertas
```

**Fase 2:** integração direta via API com ERP/PDV (Linx, Totvs), Meta Graph API e WhatsApp Business.

---

## Branding neuraxIA

```
Marca principal: neuraxIA
Ícone: nx (verde ácido #C8FF00)
Tipografia display: Syne 800
Tipografia mono: Space Mono
Background: #0A0A0B
Acento: #C8FF00
```

Todos os sub-produtos seguem o padrão de rodapé: **"Uma solução neuraxIA."**

---

## Roadmap

- **Sprint 1** ✅ — CRUD empresas, usuários, edição de cliente
- **Sprint 2** ✅ — Criação de campanhas, filtros dashboard, importação CSV
- **Sprint 3** 🔄 — Auth Base44, deploy Hostinger, dados reais Puket
- **Sprint 4** 📋 — Agentes Relevance AI (5 agentes com encadeamento)
- **Fase 2** 📋 — Integrações nativas ERP, Meta, WhatsApp

---

## Segurança

- Variáveis sensíveis (API keys) **nunca** vão para o repositório — use `.env` (já no `.gitignore`)
- O arquivo `.env.example` serve de template sem valores reais
- Permissões de usuário por perfil: Admin / Gestor / Operador

---

## Licença

Produto proprietário. Todos os direitos reservados.  
**© 2025 neuraxIA — Uma solução neuraxIA.**
