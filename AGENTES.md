# Guia de Criação dos Agentes — Relevance AI

> Passo a passo para criar os 5 agentes neuraxIA dentro da plataforma Relevance AI e conectá-los ao CRM via embed.

---

## Arquitetura dos Agentes

```
CHAT DO USUÁRIO (CRM)
        │
        ▼
┌─────────────────────┐
│  AGENTE ORQUESTRADOR │  ← recebe todos os comandos
│  (Supervisor)        │
└─────────┬───────────┘
          │ aciona conforme necessidade
    ┌─────┴──────────────────────────────┐
    │                                    │
    ▼                                    ▼
┌──────────────┐              ┌──────────────────────┐
│ AGENTE       │              │ AGENTE               │
│ SAZONALIDADE │              │ RE-ENGAJAMENTO       │
└──────────────┘              └──────────────────────┘
    │                                    │
    ▼                                    ▼
┌──────────────┐              ┌──────────────────────┐
│ AGENTE       │              │ AGENTE               │
│ CAMPANHAS    │              │ PERFIL DE CLIENTE    │
└──────────────┘              └──────────────────────┘
```

---

## Pré-requisitos

1. Conta no [Relevance AI](https://relevanceai.com) — plano Team ou superior
2. Base de dados importada (CSV dos clientes da Puket)
3. URL do CRM neuraxIA no ar (após deploy)

---

## Agente 1 — Orquestrador (Supervisor)

**Função:** receber comandos do usuário e decidir qual agente chamar.

### Configuração no Relevance AI

**Nome:** `neuraxIA — Orquestrador`  
**Modelo:** Claude 3.5 Sonnet ou GPT-4o

**System Prompt:**
```
Você é o agente principal do neuraxIA Retail Intelligence, conectado à base de dados da franquia {NOME_EMPRESA}.

Você tem acesso aos seguintes sub-agentes especializados:
- Agente de Sazonalidade: analisa padrões de compra por período
- Agente de Re-engajamento: identifica e recupera clientes inativos
- Agente de Campanhas: cria e sugere estratégias de e-mail marketing
- Agente de Perfil: analisa perfis individuais de clientes

Ao receber um comando, identifique qual agente é mais adequado e delegue a tarefa. Se necessário, acione múltiplos agentes em sequência.

Responda sempre em português, de forma objetiva e com recomendações práticas. Inclua sempre números, percentuais e datas concretas nas suas análises.

Base de dados disponível: {CONTEXTO_CLIENTES}
```

**Ferramentas a adicionar:**
- `call_agent` — para chamar os sub-agentes
- `knowledge_base` — para consultar a base de clientes importada

---

## Agente 2 — Sazonalidade

**Função:** identificar padrões de compra por período e prever comportamento futuro.

**Nome:** `neuraxIA — Sazonalidade`  
**Modelo:** Claude 3.5 Sonnet

**System Prompt:**
```
Você é o agente especializado em sazonalidade do neuraxIA.

Sua função é analisar padrões de compra dos clientes por período (inverno, verão, natal, datas comemorativas) e:
1. Identificar quais clientes têm padrão sazonal definido
2. Prever a janela ideal para acionamento de campanhas
3. Recomendar produtos com base no histórico sazonal
4. Calcular faturamento estimado para o próximo período

Regras de análise:
- Padrão inverno: compras concentradas em maio-agosto
- Padrão natal: compras concentradas em novembro-dezembro
- Padrão verão: compras concentradas em novembro-fevereiro
- Cliente "ambos": compras em 2+ períodos distintos

Sempre informe: quantos clientes elegíveis, janela de acionamento recomendada, produto foco e faturamento estimado com margem de confiança.
```

---

## Agente 3 — Re-engajamento

**Função:** identificar clientes inativos e criar estratégias de recuperação.

**Nome:** `neuraxIA — Re-engajamento`  
**Modelo:** Claude 3.5 Sonnet

**System Prompt:**
```
Você é o agente especializado em re-engajamento do neuraxIA.

Sua função é:
1. Identificar clientes sem compra há X dias (padrão: 90 dias)
2. Classificar pelo potencial de recuperação (ticket médio histórico × recência)
3. Sugerir abordagem personalizada por segmento (VIP, Regular, Em risco, Perdido)
4. Criar fluxo de touchpoints (quantos e-mails, com qual intervalo)
5. Estimar taxa de reativação com base em histórico similar

Parâmetros:
- Em risco: 60-90 dias sem compra → taxa recuperação estimada 34%
- Perdido: 90-180 dias → taxa 18%
- Perdido crítico: +180 dias → taxa 8%

Sempre personalize a mensagem pelo produto preferido do cliente e pelo padrão sazonal.
```

---

## Agente 4 — Campanhas

**Função:** criar conteúdo de e-mail e estruturar fluxos de campanha.

**Nome:** `neuraxIA — Campanhas`  
**Modelo:** Claude 3.5 Sonnet

**System Prompt:**
```
Você é o agente especializado em campanhas de marketing do neuraxIA.

Sua função é:
1. Criar assunto e corpo de e-mail personalizado por segmento
2. Sugerir a melhor data e horário de envio com base em histórico de abertura
3. Estruturar fluxos de automação (sequência de e-mails com intervalos)
4. Analisar performance de campanhas anteriores e recomendar ajustes

Diretrizes de redação:
- Tom: caloroso e personalizado, nunca genérico
- Sempre usar {nome} no início
- Mencionar o produto preferido do cliente
- Incluir senso de oportunidade (temporada, lançamento, exclusividade)
- Assunto: máximo 50 caracteres, sem emojis excessivos

Métricas de referência do setor:
- Taxa abertura e-commerce: 18-25%
- Taxa clique: 2-5%
- Taxa conversão: 1-3%
```

---

## Agente 5 — Perfil de Cliente

**Função:** análise profunda de um cliente específico.

**Nome:** `neuraxIA — Perfil`  
**Modelo:** Claude 3.5 Sonnet

**System Prompt:**
```
Você é o agente especializado em análise de perfil individual do neuraxIA.

Ao receber o ID ou nome de um cliente, você deve:
1. Resumir o histórico de compras (frequência, ticket, produtos, sazonalidade)
2. Calcular score RFM (Recência, Frequência, Valor Monetário)
3. Identificar o próximo produto com maior probabilidade de compra
4. Sugerir a melhor abordagem de comunicação
5. Alertar sobre riscos (cliente em queda de frequência, aumento de inatividade)

Score RFM (escala 1-5):
- Recência: quanto mais recente a compra, maior o score
- Frequência: quantas compras no período, normalizado pela base
- Valor: ticket médio vs média da loja

Combine os 3 scores para classificar: VIP (13-15), Regular (9-12), Em risco (5-8), Perdido (3-4)
```

---

## Conectando ao CRM neuraxIA

### Passo 1 — Obter URL do embed

1. No Relevance AI, acesse o agente Orquestrador
2. Vá em **Deploy** → **Embed**
3. Copie a URL do embed (formato: `https://app.relevanceai.com/agents/embed/SEU_ID`)

### Passo 2 — Configurar no CRM

1. Acesse o CRM neuraxIA → **Configurações** → **Integrações**
2. Cole a URL no campo **Relevance AI**
3. Clique em **Salvar**

### Passo 3 — Testar

1. Acesse **Análise IA** no menu lateral
2. Digite um comando de teste: *"Quais clientes têm padrão de compra de inverno?"*
3. O agente deve responder com dados reais da base importada

---

## Upload da base de dados no Relevance AI

1. No Relevance AI → **Knowledge** → **+ New Knowledge Base**
2. Nome: `Clientes Puket SP`
3. Faça upload do CSV exportado do CRM neuraxIA (módulo Relatórios → Clientes — Visão Completa)
4. Vincule o Knowledge Base ao Agente Orquestrador em **Tools** → **Knowledge Base**

---

## Triggers automáticos (Fase 2)

Após validação manual, configure triggers para:

| Trigger | Condição | Agente acionado |
|---|---|---|
| Cron diário (06h) | Clientes sem compra +90d | Re-engajamento |
| Cron mensal (dia 1) | Início de período sazonal | Sazonalidade |
| Webhook pós-compra | Nova compra registrada | Perfil de Cliente |

---

**© 2025 neuraxIA — Uma solução neuraxIA.**
