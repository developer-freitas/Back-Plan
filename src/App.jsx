import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Award, BookOpen, Boxes, Check, CheckCircle2, Clock, Container, Database,
  Download, ExternalLink, FileJson, Filter, ListChecks, Lock,
  NotebookPen, RotateCcw, Save, Search, Server, Square, Upload, X, Zap,
} from 'lucide-react'
import { PHASES } from './data'

const STORAGE_KEY = 'backend-mastery-tracker-v2'

const ALL_ITEMS = PHASES.flatMap((p) => p.items.map((i) => ({ ...i, phaseId: p.id })))
const TOTAL_HOURS = ALL_ITEMS.reduce((s, i) => s + i.hours, 0)
const TOTAL_ITEMS = ALL_ITEMS.length

// Itens marcados como "Concluído" no roadmap já vêm pré-carregados
const PRE_COMPLETED = Object.fromEntries(
  ALL_ITEMS.filter((i) => i.type === 'done').map((i) => [i.id, { date: null, preloaded: true }])
)

// Normaliza o formato v2 ({ id: { date } }), aceitando também valores legados
// (booleanos ou strings) para que imports antigos continuem funcionando.
function normalizeCompleted(raw) {
  const out = {}
  if (!raw || typeof raw !== 'object') return out
  for (const [id, val] of Object.entries(raw)) {
    if (!val) continue
    if (typeof val === 'string') out[id] = { date: val }
    else if (typeof val === 'boolean') out[id] = { date: null }
    else out[id] = { date: val.date ?? null }
  }
  return out
}

const FILTERS = [
  { id: 'all', label: 'Todos', icon: ListChecks },
  { id: 'required', label: 'Obrigatórios', icon: Zap },
  { id: 'pending', label: 'Pendentes', icon: Clock },
  { id: 'done', label: 'Concluídos', icon: CheckCircle2 },
  { id: 'optional', label: 'Opcionais / Pular', icon: Square },
]

const PHASE_ICONS = [Container, Database, Server, Boxes, GithubIcon]

function defaultState() {
  return {
    completed: { ...PRE_COMPLETED },
    notes: {},
    initialized: true,
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed.initialized) {
        return { completed: normalizeCompleted(parsed.completed), notes: parsed.notes ?? {} }
      }
    }
  } catch (e) { /* dados corrompidos: recomeça limpo */ }
  return defaultState()
}

function ProgressBar({ value, className = '' }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-[#1F2937] ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#00ADD8] to-[#10B981] transition-all duration-700 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

function StatCard({ icon: Icon, label, children, accent = '#00ADD8' }) {
  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#111827] p-4 shadow-lg shadow-black/20">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
        <Icon size={14} style={{ color: accent }} />
        {label}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  )
}

function NoteEditor({ note, onSave, onClose }) {
  const [text, setText] = useState(note ?? '')
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus() }, [])
  return (
    <div className="mt-3 rounded-lg border border-[#1F2937] bg-[#0B0F19] p-3">
      <textarea
        ref={ref}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Anotações e links de GitHub deste módulo… (Ex: https://github.com/user/repo ou comandos aprendidos)"
        className="w-full resize-y rounded-md border border-[#1F2937] bg-[#111827] p-2 text-sm text-gray-200 placeholder:text-gray-500 focus:border-[#00ADD8] focus:outline-none"
      />
      <div className="mt-2 flex justify-end gap-2">
        <button
          onClick={onClose}
          className="flex items-center gap-1 rounded-md border border-[#1F2937] px-3 py-1.5 text-xs text-gray-400 hover:bg-[#1F2937]"
        >
          <X size={12} /> Cancelar
        </button>
        <button
          onClick={() => onSave(text)}
          className="flex items-center gap-1 rounded-md bg-[#00ADD8] px-3 py-1.5 text-xs font-semibold text-[#0B0F19] hover:bg-[#0095c1]"
        >
          <Save size={12} /> Salvar anotação
        </button>
      </div>
    </div>
  )
}

const TYPE_BADGES = {
  done: { label: 'Obrigatório', cls: 'bg-[#00ADD8]/10 text-[#00ADD8]' },
  required: { label: 'Obrigatório', cls: 'bg-[#00ADD8]/10 text-[#00ADD8]' },
  optional: { label: 'Opcional', cls: 'bg-purple-500/10 text-purple-400' },
  skip: { label: 'Pular por enquanto', cls: 'bg-amber-500/10 text-amber-400' },
}

function Item({ item, state, onToggle, onNote }) {
  const done = !!state.completed[item.id]
  const badge = TYPE_BADGES[item.type] ?? TYPE_BADGES.required
  const hasNote = !!state.notes[item.id]
  const [openNote, setOpenNote] = useState(false)

  return (
    <div
      className={`group rounded-lg border p-3 transition-colors ${
        done
          ? 'border-emerald-900/60 bg-emerald-950/20 opacity-70'
          : 'border-[#1F2937] bg-[#0B0F19] hover:border-[#00ADD8]/40'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(item.id)}
          aria-label={done ? 'Desmarcar item' : 'Marcar como concluído'}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
            done
              ? 'border-[#10B981] bg-[#10B981] text-[#0B0F19]'
              : 'border-gray-600 bg-transparent hover:border-[#00ADD8]'
          }`}
        >
          {done && <Check size={14} strokeWidth={3} />}
        </button>

        <div className="min-w-0 flex-1">
          <p className={`text-sm leading-relaxed ${done ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
            {item.text}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
            <span className={`rounded-full px-2 py-0.5 font-medium ${badge.cls}`}>
              {badge.label}
            </span>
            <span className="flex items-center gap-1 text-gray-500">
              <Clock size={11} /> {item.hours > 0 ? `${item.hours}h estimadas` : '0h'}
            </span>
            {done && state.completed[item.id]?.date && (
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 size={11} /> Concluído em {state.completed[item.id].date}
              </span>
            )}
          </div>

          {openNote && (
            <NoteEditor
              note={state.notes[item.id]}
              onClose={() => setOpenNote(false)}
              onSave={(text) => { onNote(item.id, text); setOpenNote(false) }}
            />
          )}
          {!openNote && hasNote && (
            <div className="mt-2 rounded-md border border-[#1F2937] bg-[#111827] p-2">
              <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-[#00ADD8]">
                <NotebookPen size={10} /> Anotações / Links do GitHub
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-xs text-gray-400">
                {state.notes[item.id]}
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setOpenNote((o) => !o)}
          title="Anotações / Links do GitHub"
          aria-label="Anotações e links deste tópico"
          className={`shrink-0 rounded-md p-1.5 transition-colors ${
            hasNote || openNote
              ? 'text-[#00ADD8]'
              : 'text-gray-600 opacity-0 group-hover:opacity-100 hover:text-[#00ADD8]'
          }`}
        >
          <NotebookPen size={15} />
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [state, setState] = useState(loadState)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)
  const fileRef = useRef(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, initialized: true }))
  }, [state])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const toggle = (id) =>
    setState((s) => {
      const completed = { ...s.completed }
      if (completed[id]) delete completed[id]
      else completed[id] = { date: new Date().toLocaleDateString('pt-BR') }
      return { ...s, completed }
    })

  const saveNote = (id, text) =>
    setState((s) => {
      const notes = { ...s.notes }
      if (text.trim()) notes[id] = text
      else delete notes[id]
      return { ...s, notes }
    })

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString(), version: 2 }, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `backend-mastery-progresso-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setToast('Progresso exportado com sucesso.')
  }

  const importProgress = (file) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        setState({
          completed: normalizeCompleted(data.completed),
          notes: data.notes ?? {},
        })
        setToast('Progresso importado com sucesso.')
      } catch {
        setToast('Erro: arquivo JSON inválido.')
      }
    }
    reader.readAsText(file)
  }

  const resetProgress = () => {
    if (window.confirm('Tem certeza? Isso apaga TODO o progresso e as anotações (volta ao estado inicial do roadmap).')) {
      setState(defaultState())
      setToast('Progresso resetado aos valores iniciais do roadmap.')
    }
  }

  const stats = useMemo(() => {
    const doneCount = ALL_ITEMS.filter((i) => state.completed[i.id]).length
    const overall = TOTAL_ITEMS ? (doneCount / TOTAL_ITEMS) * 100 : 0
    const remainingHours = ALL_ITEMS
      .filter((i) => !state.completed[i.id])
      .reduce((s, i) => s + i.hours, 0)
    let currentPhase = 'Roadmap concluído!'
    for (const phase of PHASES) {
      const inScope = phase.items.filter((i) => i.type === 'required' || i.type === 'done')
      if (inScope.some((i) => !state.completed[i.id])) {
        currentPhase = phase.title
        break
      }
    }
    return { doneCount, overall, remainingHours, currentPhase }
  }, [state])

  const matchesFilter = (item) => {
    const done = !!state.completed[item.id]
    switch (filter) {
      case 'required': return item.type === 'required' || item.type === 'done'
      case 'pending': return !done
      case 'done': return done
      case 'optional': return item.type === 'optional' || item.type === 'skip'
      default: return true
    }
  }

  const phaseData = PHASES.map((phase, idx) => {
    const items = phase.items.filter(
      (i) =>
        matchesFilter(i) &&
        (!search || i.text.toLowerCase().includes(search.toLowerCase()))
    )
    const inScope = phase.items.filter((i) => i.type === 'required' || i.type === 'done')
    const doneInScope = inScope.filter((i) => state.completed[i.id]).length
    const progress = inScope.length ? (doneInScope / inScope.length) * 100 : 0
    const doneHours = phase.items
      .filter((i) => state.completed[i.id])
      .reduce((s, i) => s + i.hours, 0)
    return { ...phase, items, progress, doneInScope, inScopeCount: inScope.length, doneHours, Icon: PHASE_ICONS[idx] }
  })

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-[#1F2937] bg-[#0B0F19]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight md:text-xl">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00ADD8] to-[#10B981] text-[#0B0F19]">
                <TerminalIcon />
              </span>
              Backend Mastery Tracker
              <span className="hidden rounded-full bg-[#00ADD8]/10 px-2 py-0.5 text-[10px] font-medium text-[#00ADD8] md:inline">
                Go, SQL, DB Engineering, Redis & Docker
              </span>
            </h1>
            <p className="mt-0.5 text-xs text-gray-500">
              Progresso salvo automaticamente no navegador (localStorage)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={exportProgress}
              className="flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-medium text-gray-300 hover:border-[#00ADD8] hover:text-[#00ADD8]"
            >
              <Download size={14} /> Exportar JSON
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-medium text-gray-300 hover:border-[#00ADD8] hover:text-[#00ADD8]"
            >
              <Upload size={14} /> Importar JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) importProgress(e.target.files[0])
                e.target.value = ''
              }}
            />
            <button
              onClick={resetProgress}
              className="flex items-center gap-1.5 rounded-lg border border-red-900/60 bg-[#111827] px-3 py-2 text-xs font-medium text-red-400 hover:border-red-500 hover:text-red-300"
            >
              <RotateCcw size={14} /> Resetar Progresso
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {/* Dashboard */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Filter} label="Progresso Geral">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[#00ADD8]">{stats.overall.toFixed(0)}</span>
              <span className="text-sm text-gray-400">%</span>
            </div>
            <ProgressBar value={stats.overall} className="mt-2" />
          </StatCard>
          <StatCard icon={CheckCircle2} label="Seções Concluídas" accent="#10B981">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-400">{stats.doneCount}</span>
              <span className="text-sm text-gray-400">/ {TOTAL_ITEMS}</span>
            </div>
            <p className="mt-1 text-[11px] text-gray-500">
              {TOTAL_ITEMS - stats.doneCount} seções restantes
            </p>
          </StatCard>
          <StatCard icon={BookOpen} label="Fase Atual">
            <p className="line-clamp-2 text-sm font-semibold leading-snug text-gray-200" title={stats.currentPhase}>
              {stats.currentPhase}
            </p>
          </StatCard>
          <StatCard icon={Clock} label="Horas Restantes Estimadas" accent="#10B981">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-400">{stats.remainingHours.toFixed(1)}</span>
              <span className="text-sm text-gray-400">h</span>
            </div>
            <p className="mt-1 text-[11px] text-gray-500">
              de {TOTAL_HOURS.toFixed(1)}h de estudo planejadas
            </p>
          </StatCard>
        </section>

        {/* Filtros + busca */}
        <section className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === id
                    ? 'border-[#00ADD8] bg-[#00ADD8]/10 text-[#00ADD8]'
                    : 'border-[#1F2937] bg-[#111827] text-gray-400 hover:border-gray-600'
                }`}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar seção…"
              className="w-full rounded-lg border border-[#1F2937] bg-[#111827] py-2 pl-9 pr-3 text-sm text-gray-200 placeholder:text-gray-500 focus:border-[#00ADD8] focus:outline-none"
            />
          </div>
        </section>

        {/* Fases */}
        <div className="mt-6 space-y-6">
          {phaseData.map((phase) => (
            <section
              key={phase.id}
              className="overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827] shadow-lg shadow-black/20"
            >
              <div className="flex flex-col gap-3 border-b border-[#1F2937] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00ADD8]/10 text-[#00ADD8]">
                    <phase.Icon size={20} />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold leading-snug md:text-base">{phase.title}</h2>
                    {phase.note && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#10B981]/80">{phase.note}</p>
                    )}
                    <p className="mt-0.5 flex items-center gap-2 text-[11px] text-gray-500">
                      <span>Meta: {phase.goal}</span>
                      <span className="text-gray-700">•</span>
                      <span>{phase.doneInScope}/{phase.inScopeCount} em foco</span>
                      {phase.doneHours > 0 && (
                        <>
                          <span className="text-gray-700">•</span>
                          <span className="text-emerald-400">{phase.doneHours.toFixed(1)}h concluídas</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:w-48">
                  <ProgressBar value={phase.progress} />
                  <span className="w-10 text-right text-xs font-semibold text-[#00ADD8]">
                    {phase.progress.toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="space-y-2 p-4">
                {phase.items.length === 0 ? (
                  <p className="py-4 text-center text-xs text-gray-600">
                    Nenhuma seção nesta fase corresponde ao filtro atual.
                  </p>
                ) : (
                  phase.items.map((item) => (
                    <Item
                      key={item.id}
                      item={item}
                      state={state}
                      onToggle={toggle}
                      onNote={saveNote}
                    />
                  ))
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Fase 5 destaque */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-[#10B981]/40 bg-gradient-to-b from-[#111827] to-[#0B0F19] shadow-xl shadow-emerald-950/20">
          <div className="flex items-center gap-3 border-b border-[#1F2937] p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#10B981]">
              <Award size={20} />
            </span>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold md:text-base">
                VagaCerta — Projeto Vitrine
                <span className="rounded-full bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-medium text-[#10B981]">
                  Portfólio de Contratação
                </span>
              </h2>
              <p className="mt-0.5 text-[11px] text-gray-500">
                Sistema de reservas/ingressos de alta concorrência — lote/vaga geral com contador atômico
                no Redis via Lua Script, PostgreSQL como fonte da verdade, Transactional Outbox + histórico de
                eventos append-only, Prometheus/Grafana, ADRs e matriz de carga realista (até 100 mil
                tentativas, ~3.300 req/s) comprovando zero overselling
              </p>
            </div>
            <ExternalLink size={14} className="ml-auto shrink-0 text-gray-600" />
          </div>
          <div className="flex items-center gap-2 border-t border-[#1F2937] px-5 py-3 text-[11px] text-gray-500">
            <GithubIcon size={13} />
            Dica: commits frequentes no repositório público valem mais que um projeto gigante abandonado.
          </div>
        </section>

        <footer className="mt-10 flex items-center justify-center gap-2 pb-6 text-[11px] text-gray-600">
          <FileJson size={12} />
          Dados persistidos localmente — exporte seu progresso antes de limpar o navegador.
          <Lock size={12} />
        </footer>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[#10B981]/40 bg-[#111827] px-4 py-3 text-sm text-gray-200 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  )
}

function TerminalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  )
}

// Ícone do GitHub (marca removida do lucide-react; mantido como SVG inline)
function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}
