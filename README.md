# Backend Mastery Tracker — Go, SQL, DB Engineering, Redis & Docker

Aplicação web em **React 19 + Vite + Tailwind CSS v4** para acompanhar um roadmap de estudos backend júnior de alto impacto, com tema dark mode profissional, persistência automática no `localStorage` e exportação/importação de progresso em JSON.

## Roadmap (estrutura v2 — 5 fases)

| Fase | Conteúdo | Carga |
| --- | --- | --- |
| FASE 1 | Docker Mastery — Base de Ambiente (Bret Fisher) | ~6.8h |
| FASE 2 | SQL & PostgreSQL — Prática com Volume de Dados (Stephen Grider) | ~17.2h |
| FASE 3 | Fundamentals of Database Engineering (Hussein Nasser) | ~20.0h |
| FASE 4 | Golang Backend + Redis Cache/Concorrência + Fechamento Docker | ~41.9h |
| FASE 5 | Projeto Vitrine — VagaCerta (Sistema de Reservas/Ingressos de Alta Concorrência) | ~18.0h |

A FASE 4 segue a ordem lógica: **1º** código Go + Postgres → **2º** camada Redis (cache, locks distribuídos, mensageria) → **3º** empacotamento final Docker & CI.

A FASE 5 é o projeto vitrine **VagaCerta**: sistema de reservas/ingressos de alta concorrência com modelo v1 de lote/vaga geral (assento numerado fica como evolução futura), contador atômico no Redis (`stock:evento = 10`) decrementado via Lua Script e PostgreSQL como fonte da verdade.

### FASE 5 — VagaCerta (especificação revisada)

**Marcos do projeto:**

- **V1 — núcleo:** Redis Lua, PostgreSQL fonte da verdade, TTL de 5 minutos, reconciler de vagas fantasmas, testes em escada.
- **V1.1:** Transactional Outbox (`outbox_events`: reserva e evento gravados na mesma transação no PostgreSQL; worker em Go publica depois com entrega at-least-once e consumidor idempotente), histórico de eventos append-only para auditoria (reserva criada, confirmada, expirada e estornada como registros imutáveis), Prometheus + Grafana e ADRs em `/docs/adr`.
- **V2:** teste de falha simples (matar worker e derrubar Redis durante a rajada, provando reconciliação sem overselling) e matriz de contenção completa.

**Matriz de carga (escala realista, mantendo as proporções):**

| Cenário | Vagas × Tentativas | Duração / Observação |
| --- | --- | --- |
| Escada | 1k → 10k → 50k → 100k tentativas | registrar onde a latência degrada e o que saturou primeiro |
| Principal | 10 × 100 mil | 30 s (~3.300 req/s) |
| Pico | 10 × 30 mil | 10 s |
| Contenção média | 100 × 100 mil | — |
| Vazão | 10 mil × 100 mil | 30 s — ~330 escritas/s no PostgreSQL, ~1.000 inserções/s contando histórico de eventos e outbox; as outras 90 mil tentativas são rejeitadas no Redis |

Auditoria ao final de cada rodada: reservas ativas ≤ vagas; nenhuma reserva duplicada por usuário/evento; todo hold expirado devolveu a vaga exatamente uma vez; zero overselling.

**Fora do escopo agora:** OpenTelemetry/Jaeger, cenário de 1 milhão de vagas e 1 milhão de requisições locais (em 10s seriam 100 mil req/s, gargalando rede, portas efêmeras, CPU do gerador e descritores de arquivo antes da API — o 1M fica como arquitetura distribuída documentada), circuit breaker formal e assento numerado.

## Funcionalidades

- **Dashboard superior** com 4 cards: Progresso Geral (% + barra), Seções Concluídas (X / Total), Fase Atual e Horas Restantes Estimadas.
- **Filtros**: Todos, Obrigatórios, Pendentes, Concluídos e Opcionais / Pular, além de busca por texto.
- **Checkboxes interativos** por item, preservando os IDs do roadmap (`f1i1` … `f5i5`).
- **Anotações / Links do GitHub** expansíveis por item, com botão discreto.
- **Datas de conclusão** registradas automaticamente ao marcar um item.
- **Exportar / Importar JSON** no formato `{ completed: { id: { date } }, notes: {}, version: 2 }`.
- **Resetar Progresso** volta ao estado inicial do roadmap (itens pré-concluídos inclusos).
- Persistência automática no `localStorage` do navegador — nenhum dado sai da sua máquina.

## Rodando localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Stack

- React 19 + Vite 8
- Tailwind CSS v4 (tema dark: `#0B0F19` / `#111827` / `#1F2937`, destaques em `#00ADD8` e `#10B981`)
- lucide-react (ícones)
- Sem backend: todo o estado vive no `localStorage`
