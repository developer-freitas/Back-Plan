// Backend Mastery Tracker — Go, SQL, DB Engineering, Docker & Redis
// Conteúdo exato pré-carregado, mapeado por seções reais dos cursos.
// type: 'done' (concluído), 'required' (obrigatório), 'optional' (opcional), 'skip' (pular)

export const PHASES = [
  {
    id: 'fase-1',
    title: 'FASE 1: Docker Mastery — Base de Ambiente (Bret Fisher)',
    goal: '~6.8h',
    items: [
      { id: 'f1i1', text: 'Seções 1 e 2: Quick Start & Course Introduction', hours: 0.7, type: 'done' },
      { id: 'f1i2', text: 'Seção 3: The Best Way to Setup Docker for Your OS', hours: 1.3, type: 'required' },
      { id: 'f1i3', text: 'Seção 4: Creating and Using Containers Like a Boss', hours: 1.5, type: 'required' },
      { id: 'f1i4', text: 'Seção 5: Container Images, Where To Find Them and How To Build Them', hours: 1.1, type: 'required' },
      { id: 'f1i5', text: 'Seção 6: Persistent Data: Volumes, Volumes, Volumes (Essencial para Postgres)', hours: 0.7, type: 'required' },
      { id: 'f1i6', text: 'Seção 7: Dockerfile ENTRYPOINT', hours: 0.5, type: 'required' },
      { id: 'f1i7', text: 'Seção 8: Making It Easier with Docker Compose: The Multi-Container Tool', hours: 1.0, type: 'required' },
      { id: 'f1i8', text: 'Seções 9 a 11 (Swarm), 14 a 21 (Kubernetes), 25 (Docker 19.03) e 26 (Clips)', hours: 0, type: 'skip' },
    ],
  },
  {
    id: 'fase-2',
    title: 'FASE 2: SQL & PostgreSQL — Prática com Volume de Dados',
    goal: '~17.2h',
    items: [
      { id: 'f2i1', text: 'Seções 1 a 11: Fundamentos, Filtering, Tables, Joins, Aggregations, Large Datasets, Sorting, Unions, Subqueries & Operators (Pular Seção 12: Local Install)', hours: 6.0, type: 'required' },
      { id: 'f2i2', text: 'Seções 13 a 21: Complex Datatypes, Constraints, Design Patterns e Queries Complexas', hours: 4.3, type: 'required' },
      { id: 'f2i3', text: 'Seções 22 a 25: Internals of PostgreSQL, Indexes for Performance, Basic & Advanced Query Tuning', hours: 2.9, type: 'required' },
      { id: 'f2i4', text: 'Seções 26 a 30: CTEs (Simples e Recursivas), Views, Materialized Views e Concurrency/Transactions', hours: 1.9, type: 'required' },
      { id: 'f2i5', text: 'Seções 31 e 32: Schema Migrations & Schema vs Data Migrations', hours: 2.1, type: 'required' },
    ],
  },
  {
    id: 'fase-3',
    title: 'FASE 3: Fundamentals of Database Engineering (Hussein Nasser)',
    goal: '~19.2h',
    items: [
      { id: 'f3i1', text: 'Seção 2: ACID (Pular Seção 1: Updates)', hours: 2.3, type: 'required' },
      { id: 'f3i2', text: 'Seção 3: Understanding Database Internals', hours: 1.9, type: 'required' },
      { id: 'f3i3', text: 'Seções 4 e 5: Database Indexing & B-Tree vs B+Tree in Production', hours: 3.1, type: 'required' },
      { id: 'f3i4', text: 'Seções 6 e 7: Database Partitioning & Database Sharding', hours: 2.1, type: 'required' },
      { id: 'f3i5', text: 'Seção 8: Concurrency Control (Optimistic vs Pessimistic Locking)', hours: 1.3, type: 'required' },
      { id: 'f3i6', text: 'Seções 9 e 10: Database Replication & Database System Design', hours: 2.4, type: 'required' },
      { id: 'f3i7', text: 'Seção 11: Database Engines (InnoDB, RocksDB, LevelDB)', hours: 1.1, type: 'required' },
      { id: 'f3i8', text: 'Seção 12: Database Cursors', hours: 0.6, type: 'required' },
      { id: 'f3i9', text: 'Seção 14: Database Security', hours: 1.5, type: 'required' },
      { id: 'f3i10', text: 'Seção 13: NoSQL Architecture (Fazer após Fase 4)', hours: 3.7, type: 'optional' },
      { id: 'f3i11', text: 'Seção 15 (Homomorphic Encryption) e Seções 16 a 18 (Q&A, Discussions e Archived Lectures)', hours: 0, type: 'skip' },
    ],
  },
  {
    id: 'fase-4',
    title: 'FASE 4: Golang Backend + Integração & Deploy',
    goal: '~30.2h',
    items: [
      { id: 'f4i1', text: 'Go Seções 1 a 8 + 2/3 da Seção 9: Fundamentos, Controle, Slices, Funções, Ponteiros e Structs', hours: 3.8, type: 'done' },
      { id: 'f4i2', text: 'Go Seções 9 (fim) a 14: Exercício final, Interfaces, Generics, panic/defer/recover, Pacotes e Goroutines', hours: 1.7, type: 'required' },
      { id: 'f4i3', text: 'Go Seções 15 a 17: Estrutura do Projeto, Criação do Domínio e Validando Erros', hours: 2.9, type: 'required' },
      { id: 'f4i4', text: 'Go Seções 18 a 21: Conceitos Web, Chi Framework, Endpoints e Testando Endpoints (Pular Seção 22)', hours: 3.0, type: 'required' },
      { id: 'f4i5', text: 'Go Seções 23 e 24 (Database & Status Codes) + SQL Seções 33 e 34 (APIs & Repository Pattern)', hours: 3.7, type: 'required' },
      { id: 'f4i6', text: 'Go Seções 25 e 26: Autenticação JWT & Gestão de Env', hours: 3.0, type: 'required' },
      { id: 'f4i7', text: 'Go Seção 27: Enviando Emails (Assincronismo)', hours: 1.9, type: 'required' },
      { id: 'f4i8', text: 'Go Seções 28 e 29 (Performance, Resiliência, Refatoração e Testes) + SQL Seções 35 e 36 (Security & Fast Parallel Testing)', hours: 4.8, type: 'required' },
      { id: 'f4i9', text: 'Docker Seções 12, 22, 23, 24, 27 e 28: Registries, GitHub Actions CI, Security Defaults e Reviews de Dockerfile/Compose', hours: 2.4, type: 'required' },
    ],
  },
  {
    id: 'fase-5',
    title: 'FASE 5: Projeto Vitrine no GitHub (Portfólio de Contratação)',
    goal: '~10.0h',
    items: [
      { id: 'f5i1', text: 'Criar API completa em Go + PostgreSQL rodando 100% via docker compose up com controle de concorrência real', hours: 4.0, type: 'required' },
      { id: 'f5i2', text: 'Documentar no README.md benchmarks reais com EXPLAIN ANALYZE (antes e depois dos índices)', hours: 3.0, type: 'required' },
      { id: 'f5i3', text: 'Configurar CI no GitHub Actions com testes automatizados passando e publicar no LinkedIn/GitHub', hours: 3.0, type: 'required' },
    ],
  },
  {
    id: 'fase-6',
    title: 'FASE 6: Redis — Cache, Mensageria e Concorrência Distribuída',
    goal: '~9.9h',
    items: [
      { id: 'f6i1', text: 'Redis Seções 1, 2 e 4: Fundamentos, Comandos de Leitura/Escrita, TTL e Setup', hours: 1.3, type: 'required' },
      { id: 'f6i2', text: 'Redis Seções 5, 6, 7 e 8: Hashes, Gotchas, Design Patterns de Cache e Pipelining', hours: 2.2, type: 'required' },
      { id: 'f6i3', text: 'Redis Seções 9, 11 e 15: Sets, Sorted Sets (Rankings/Rate Limit) e Lists', hours: 1.8, type: 'required' },
      { id: 'f6i4', text: 'Redis Seção 13: From Relational Data to Redis (Integração Postgres + Cache)', hours: 1.0, type: 'required' },
      { id: 'f6i5', text: 'Redis Seções 17 e 18: Lua Scripting & Concurrency Issues (Locks Distribuídos e Race Conditions)', hours: 2.6, type: 'required' },
      { id: 'f6i6', text: 'Redis Seção 21: Service Communication with Streams (Mensageria Assíncrona)', hours: 1.0, type: 'required' },
      { id: 'f6i7', text: 'Redis Seções 3, 10, 12, 16, 19 e 20: Prática E-Commerce e RediSearch (Traduzir conceitos para go-redis)', hours: 4.8, type: 'optional' },
      { id: 'f6i8', text: 'Redis Seções 14 (HyperLogLog) e 22 (Bonus)', hours: 0, type: 'skip' },
    ],
  },
]
