# Backend Mastery Tracker — Go, SQL, DB Engineering, Redis & Docker

Aplicação web em **React 19 + Vite + Tailwind CSS v4** para acompanhar um roadmap de estudos backend júnior de alto impacto, com tema dark mode profissional, persistência automática no `localStorage` e exportação/importação de progresso em JSON.

## Roadmap (estrutura v2 — 5 fases)

| Fase | Conteúdo | Carga |
| --- | --- | --- |
| FASE 1 | Docker Mastery — Base de Ambiente (Bret Fisher) | ~6.8h |
| FASE 2 | SQL & PostgreSQL — Prática com Volume de Dados (Stephen Grider) | ~17.2h |
| FASE 3 | Fundamentals of Database Engineering (Hussein Nasser) | ~20.0h |
| FASE 4 | Golang Backend + Redis Cache/Concorrência + Fechamento Docker | ~41.9h |
| FASE 5 | Projeto Vitrine — VagaCerta (Sistema de Reservas/Ingressos de Alta Concorrência) | ~16.0h |

A FASE 4 segue a ordem lógica: **1º** código Go + Postgres → **2º** camada Redis (cache, locks distribuídos, mensageria) → **3º** empacotamento final Docker & CI.

A FASE 5 é o projeto vitrine **VagaCerta**: infra Postgres + Redis com contenção (Lua Script, waiting room), Go workers com JWT/Idempotency-Key, testes de carga até 1M simulado comprovando zero overselling e entrega com CI, logs e README público.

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
