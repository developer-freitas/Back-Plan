# Backend Mastery Tracker — Go, SQL, DB Engineering & Docker

Aplicação web em **React + Vite + Tailwind CSS v4 + Lucide React** para acompanhar um roadmap de estudos de backend mapeado por seções reais dos cursos: Docker Mastery (Bret Fisher), SQL & PostgreSQL, Fundamentals of Database Engineering (Hussein Nasser) e Golang Backend.

## Funcionalidades

- **Dark mode profissional** (estilo Linear/Vercel): fundo `#0B0F19`, cards `#111827`, destaques em ciano `#00ADD8` e verde `#10B981`
- **Dashboard em tempo real**: Progresso Geral (%) com barra animada, Seções Concluídas (X / Total), Fase Atual e Horas Restantes Estimadas
- **Itens por tipo**: Obrigatório, Concluído (pré-marcado), Opcional e Pular por enquanto — com horas estimadas por seção
- **Filtros rápidos**: Todos, Obrigatórios, Pendentes, Concluídos e Opcionais / Pular — além de busca por texto
- **Anotações / Links do GitHub**: campo discreto em cada item para salvar notas, links de repositórios e comandos
- **Persistência automática em localStorage** + **Exportar JSON**, **Importar JSON** e **Resetar Progresso**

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
  App.jsx     # aplicação principal (dashboard, fases, filtros, anotações)
  data.js     # roadmap completo por seções reais (5 fases)
  index.css   # Tailwind v4 + scrollbar/estilos base
  main.jsx    # bootstrap React
```

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (via plugin `@tailwindcss/vite`)
- lucide-react (ícones)
