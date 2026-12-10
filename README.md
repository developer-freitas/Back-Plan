# Backend Mastery Tracker — Roadmap Júnior de Alto Impacto

Aplicação web em **React + Vite + Tailwind CSS v4 + Lucide React** para acompanhar um roadmap de estudos de backend (Docker → SQL → Database Engineering → Golang → Projeto Vitrine no GitHub).

## Funcionalidades

- **Dark mode profissional** (estilo Linear/Vercel): fundo `#0B0F19`, cards `#111827`, destaques em `#00ADD8` (Go) e `#10B981` (concluído)
- **Dashboard em tempo real**: progresso geral (%) com barra animada, contador de tarefas concluídas, fase atual e horas estimadas restantes
- **Checkboxes interativos**: item riscado/opaco ao concluir, com registro da data de conclusão
- **Filtros rápidos**: Todos, Obrigatórios (Foco Júnior), Pendentes, Concluídos e Opcionais / Pular por enquanto — além de busca por texto
- **Anotações por tópico**: caixa de texto discreta em cada item para links de repositórios, comandos e notas rápidas
- **Projeto Vitrine (Capstone)**: checklist de entrega para o GitHub no final da página
- **Persistência automática em localStorage** + **Exportar / Importar progresso (JSON)** e **Resetar Tudo**

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:3000
npm run build    # gera o build de produção em dist/
npm run preview  # serve o build de produção localmente
```

## Estrutura

```
src/
  App.jsx     # aplicação principal (dashboard, fases, filtros, capstone)
  data.js     # roadmap completo (5 fases + checklist capstone)
  index.css   # Tailwind v4 + scrollbar/estilos base
  main.jsx    # bootstrap React
```

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (via plugin `@tailwindcss/vite`)
- lucide-react (ícones)
