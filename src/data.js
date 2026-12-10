// Estrutura exata do roadmap — dados iniciais pré-carregados

export const PHASES = [
  {
    id: 'fase-1',
    title: 'FASE 1: Docker Mastery — Base & Ambiente (Bret Fisher)',
    goal: '~7h',
    items: [
      { id: 'f1i1', text: 'Ciclo de vida de containers (docker run, ps, stop, exec -it, logs)', hours: 2, type: 'required' },
      { id: 'f1i2', text: 'Persistência de dados com Volumes (Named Volumes e Bind Mounts) para rodar PostgreSQL sem perder dados', hours: 2, type: 'required' },
      { id: 'f1i3', text: 'Redes no Docker (Networks bridge customizadas para comunicação entre containers)', hours: 1.5, type: 'required' },
      { id: 'f1i4', text: 'Criação de Dockerfile básico (FROM, WORKDIR, COPY, RUN, CMD vs ENTRYPOINT)', hours: 1.5, type: 'required' },
      { id: 'f1i5', text: 'Docker Swarm, Kubernetes (K8s) e Registries corporativos (Deixar para nível Pleno)', hours: 0, type: 'skip' },
    ],
  },
  {
    id: 'fase-2',
    title: 'FASE 2: SQL na Prática — Volume & Queries Reais',
    goal: '~12h',
    items: [
      { id: 'f2i1', text: 'Subir PostgreSQL via Docker e gerar massa de 500k+ linhas com generate_series', hours: 3, type: 'required' },
      { id: 'f2i2', text: 'Modelagem relacional, chaves primárias/estrangeiras, normalização e tipos de dados', hours: 3, type: 'required' },
      { id: 'f2i3', text: 'Consultas avançadas: INNER/LEFT JOIN, GROUP BY, HAVING, Subqueries e CTEs (WITH)', hours: 3, type: 'required' },
      { id: 'f2i4', text: 'Window Functions (ROW_NUMBER, RANK, LAG, LEAD)', hours: 2, type: 'required' },
      { id: 'f2i5', text: 'Transações (BEGIN, COMMIT, ROLLBACK) e criação básica de índices', hours: 1, type: 'required' },
    ],
  },
  {
    id: 'fase-3',
    title: 'FASE 3: Fundamentals of Database Engineering (Hussein Nasser)',
    goal: '~20h',
    items: [
      { id: 'f3i1', text: 'Propriedades ACID e Níveis de Isolamento na prática (simulando travamentos em duas sessões)', hours: 4, type: 'required' },
      { id: 'f3i2', text: 'Database Indexing & B-Trees (índices simples, compostos, EXPLAIN ANALYZE e impacto na escrita)', hours: 5, type: 'required' },
      { id: 'f3i3', text: 'Controle de Concorrência: Pessimistic Locking (SELECT ... FOR UPDATE) vs. Optimistic Locking', hours: 4, type: 'required' },
      { id: 'f3i4', text: 'Database Engines: InnoDB vs. MyISAM vs. RocksDB/LevelDB (B-Trees vs. LSM-Trees)', hours: 3, type: 'required' },
      { id: 'f3i5', text: 'Escalabilidade: Partitioning, Sharding e Replication (Master/Replica)', hours: 4, type: 'required' },
      { id: 'f3i6', text: 'Homomorphic Encryption (Criptografia Homomórfica) (Baixo retorno para Júnior)', hours: 0, type: 'skip' },
    ],
  },
  {
    id: 'fase-4',
    title: 'FASE 4: Golang Backend + Docker Compose (Fechamento)',
    goal: '~18h',
    items: [
      { id: 'f4i1', text: 'Fundamentos Go: Variáveis, func, struct, Ponteiros, Interfaces e Generics (Pular novidades Go 1.19)', hours: 4, type: 'required' },
      { id: 'f4i2', text: 'Concorrência em Go: Goroutines, Channels e Sync', hours: 3, type: 'required' },
      { id: 'f4i3', text: 'API REST com go-chi + Estrutura limpa de projeto (handlers, services, repositories)', hours: 4, type: 'required' },
      { id: 'f4i4', text: 'Integração Go + PostgreSQL aplicando transações ACID e índices otimizados', hours: 3, type: 'required' },
      { id: 'f4i5', text: 'Testes de Unidade (testing) cobrindo regras de negócio críticas', hours: 2, type: 'required' },
      { id: 'f4i6', text: 'Fila (mensageria assíncrona) e Autenticação com Keycloak (OAuth2/OIDC)', hours: 2, type: 'required' },
      { id: 'f4i7', text: 'Voltar ao Docker Mastery: Multi-stage Builds em Go (imagem Alpine < 20MB) + docker-compose.yml completo + GitHub Actions CI', hours: 2, type: 'required' },
    ],
  },
  {
    id: 'fase-5',
    title: 'FASE 5: Projeto Vitrine no GitHub (Diferencial de Contratação)',
    goal: '~10h',
    items: [
      { id: 'f5i1', text: 'Criar repositório completo (ex: API de Carteira Digital ou Motor de Simulados) rodando 100% com docker compose up', hours: 3, type: 'required' },
      { id: 'f5i2', text: 'Implementar controle de concorrência real nas transações críticas do banco', hours: 3, type: 'required' },
      { id: 'f5i3', text: 'Documentar no README.md o antes/depois de performance usando EXPLAIN ANALYZE', hours: 2, type: 'required' },
      { id: 'f5i4', text: 'Configurar pipeline no GitHub Actions rodando testes automatizados a cada push', hours: 2, type: 'required' },
    ],
  },
]

export const CAPSTONE_CHECKLIST = [
  { id: 'cap1', text: 'Repositório GitHub público com README.md profissional (badges, screenshots, arquitetura)' },
  { id: 'cap2', text: 'docker-compose.yml sobe toda a stack com um único comando (app + PostgreSQL + fila + Keycloak)' },
  { id: 'cap3', text: 'Makefile ou scripts de entrada (make up, make test, make migrate)' },
  { id: 'cap4', text: 'Cobertura de testes acima de 70% nas regras de negócio críticas (transações concorrentes)' },
  { id: 'cap5', text: 'Benchmarks no README com EXPLAIN ANALYZE (antes/depois dos índices)' },
  { id: 'cap6', text: 'Pipeline GitHub Actions verde: lint + testes + build da imagem Docker a cada push' },
  { id: 'cap7', text: 'Multi-stage build com imagem Go Alpine menor que 20MB publicada no GHCR' },
  { id: 'cap8', text: 'Documentação de endpoints (OpenAPI/Swagger ou README detalhado)' },
]
