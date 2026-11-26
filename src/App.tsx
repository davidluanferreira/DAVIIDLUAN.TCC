import { useEffect, useState } from 'react'
import heroImage from './assets/hero-gym.png'

const programs = [
  {
    number: '01',
    title: 'Musculação',
    text: 'Estrutura completa e acompanhamento para você ganhar força e massa muscular.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '02',
    title: 'Funcional',
    text: 'Treinos dinâmicos para elevar sua resistência, mobilidade e performance.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '03',
    title: 'Personal',
    text: 'Um plano exclusivo, desenhado para acelerar seus resultados com segurança.',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=85',
  },
]

const benefits = [
  ['Equipamentos de ponta', 'Máquinas e pesos livres de alta performance.'],
  ['Profissionais qualificados', 'Um time preparado para acompanhar sua evolução.'],
  ['Ambiente que inspira', 'Energia, estrutura e comunidade no mesmo lugar.'],
  ['Horários flexíveis', 'Treine no seu ritmo, todos os dias da semana.'],
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-2">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
      <path d="m5 12 4 4L19 6" />
    </svg>
  )
}

function ForgeChallenge() {
  const [status, setStatus] = useState<'idle' | 'playing' | 'finished'>('idle')
  const [time, setTime] = useState(10)
  const [reps, setReps] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (status !== 'playing') return
    if (time === 0) {
      setStatus('finished')
      return
    }
    const timer = window.setTimeout(() => setTime((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [status, time])

  const discount = reps >= 20 ? 50 : reps >= 15 ? 30 : reps >= 10 ? 20 : reps >= 5 ? 10 : 5
  const code = `FORGE${discount}`

  function startGame() {
    setReps(0)
    setTime(10)
    setCopied(false)
    setStatus('playing')
  }

  function copyCode() {
    void navigator.clipboard?.writeText(code)
    setCopied(true)
  }

  return (
    <section id="desafio" className="relative overflow-hidden border-y border-white/10 bg-[#0e0e0e] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute -top-44 -right-44 h-[520px] w-[520px] rounded-full bg-[#d7ff37]/10 blur-[100px]" />
      <div className="relative mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="eyebrow">Forge Challenge</p>
          <h2 className="section-title">Sua força<br />vale desconto.</h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/55">
            Faça o máximo de repetições em 10 segundos. Quanto mais rápido você for, maior será seu desconto na primeira mensalidade.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-5 gap-1">
            {[
              ['5', '5%'],
              ['5+', '10%'],
              ['10+', '20%'],
              ['15+', '30%'],
              ['20+', '50%'],
            ].map(([goal, prize]) => (
              <div key={prize} className="border border-white/10 bg-white/[.03] px-2 py-3 text-center">
                <strong className="block font-display text-xl text-[#d7ff37]">{prize}</strong>
                <span className="text-[8px] font-bold tracking-wider text-white/35 uppercase">{goal} reps</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative border border-white/15 bg-[#151515] p-5 shadow-2xl sm:p-8">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-extrabold tracking-[.2em] text-white/35 uppercase">Cronômetro</p>
              <strong className={`font-display text-6xl leading-none ${time <= 3 && status === 'playing' ? 'text-[#d7ff37]' : ''}`}>
                {String(time).padStart(2, '0')}<span className="text-2xl text-white/30">s</span>
              </strong>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-extrabold tracking-[.2em] text-white/35 uppercase">Repetições</p>
              <strong className="font-display text-6xl leading-none text-[#d7ff37]">{String(reps).padStart(2, '0')}</strong>
            </div>
          </div>

          <div className="mb-7 h-2 overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#d7ff37] transition-[width] duration-150"
              style={{ width: `${Math.min((reps / 20) * 100, 100)}%` }}
            />
          </div>

          {status === 'idle' && (
            <div className="flex min-h-72 flex-col items-center justify-center border border-dashed border-white/15 bg-black/20 px-6 text-center">
              <div className="relative mb-8 flex h-20 w-64 items-center justify-center">
                <span className="h-3 w-40 bg-[#d7ff37]" />
                <span className="absolute left-5 h-16 w-4 border-4 border-[#d7ff37]" />
                <span className="absolute left-11 h-12 w-3 bg-[#d7ff37]" />
                <span className="absolute right-5 h-16 w-4 border-4 border-[#d7ff37]" />
                <span className="absolute right-11 h-12 w-3 bg-[#d7ff37]" />
              </div>
              <h3 className="font-display text-4xl uppercase">Pronto para o desafio?</h3>
              <p className="mt-2 max-w-sm text-xs leading-5 text-white/45">Aperte o botão o mais rápido que puder antes do tempo acabar.</p>
              <button onClick={startGame} className="mt-7 bg-[#d7ff37] px-8 py-4 text-xs font-extrabold tracking-[.16em] text-black uppercase transition hover:bg-white">
                Iniciar desafio
              </button>
            </div>
          )}

          {status === 'playing' && (
            <button
              onClick={() => setReps((value) => value + 1)}
              className="group flex min-h-72 w-full touch-manipulation select-none flex-col items-center justify-center border border-[#d7ff37]/40 bg-[#d7ff37] text-black transition active:scale-[.98] active:bg-white"
            >
              <span className="font-display text-[7rem] leading-[.75] sm:text-[9rem]">FORÇA!</span>
              <span className="mt-5 text-[11px] font-extrabold tracking-[.2em] uppercase">Clique para fazer uma repetição</span>
            </button>
          )}

          {status === 'finished' && (
            <div className="flex min-h-72 flex-col items-center justify-center border border-[#d7ff37] bg-[#d7ff37] px-6 text-center text-black">
              <p className="text-[10px] font-extrabold tracking-[.2em] uppercase">Desafio concluído</p>
              <p className="mt-3 font-display text-8xl leading-none">{discount}% OFF</p>
              <p className="mt-2 text-sm font-bold">Você fez {reps} repetições. Resultado conquistado.</p>
              <div className="mt-6 flex w-full max-w-sm border-2 border-black bg-white">
                <strong className="flex-1 px-4 py-3 font-mono text-sm tracking-[.18em]">{code}</strong>
                <button onClick={copyCode} className="bg-black px-5 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <button onClick={startGame} className="mt-5 text-[10px] font-extrabold tracking-[.16em] uppercase underline underline-offset-4">
                Jogar novamente
              </button>
            </div>
          )}
          <p className="mt-4 text-center text-[9px] leading-4 tracking-wide text-white/30 uppercase">
            Válido na primeira mensalidade. Um resgate por CPF. Benefício não cumulativo.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="overflow-hidden bg-[#0b0b0b] text-white">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10">
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#" className="font-display text-[2rem] leading-none tracking-[.12em]" aria-label="Forge início">
            FORGE<span className="text-[#d7ff37]">.</span>
          </a>
          <nav className="hidden items-center gap-9 text-[11px] font-bold tracking-[.18em] text-white/70 uppercase md:flex">
            <a className="transition hover:text-white" href="#sobre">A academia</a>
            <a className="transition hover:text-white" href="#treinos">Treinos</a>
            <a className="transition hover:text-white" href="#desafio">Desafio</a>
            <a className="transition hover:text-white" href="#planos">Planos</a>
            <a className="transition hover:text-white" href="#contato">Contato</a>
          </nav>
          <a href="#planos" className="hidden items-center gap-3 bg-[#d7ff37] px-6 py-3 text-xs font-extrabold tracking-[.14em] text-black uppercase transition hover:bg-white sm:flex">
            Teste grátis <ArrowIcon />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center border border-white/20 md:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className="h-px bg-white" />
              <span className="h-px bg-white" />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#0b0b0b] px-5 py-6 md:hidden">
            <div className="flex flex-col gap-5 text-sm font-bold tracking-[.14em] uppercase">
              {[
                ['#sobre', 'A academia'],
                ['#treinos', 'Treinos'],
                ['#desafio', 'Desafio'],
                ['#planos', 'Planos'],
                ['#contato', 'Contato'],
              ].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section className="relative flex min-h-[760px] items-end lg:min-h-screen lg:items-center">
        <img src={heroImage} alt="Atleta realizando levantamento terra na academia" className="absolute inset-0 h-full w-full object-cover object-[66%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,.94)_0%,rgba(5,5,5,.72)_38%,rgba(5,5,5,.08)_72%),linear-gradient(0deg,rgba(5,5,5,.9)_0%,transparent_48%)]" />
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-0">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-extrabold tracking-[.24em] text-[#d7ff37] uppercase">
              <span className="h-px w-10 bg-[#d7ff37]" /> Sua melhor versão começa aqui
            </p>
            <h1 className="font-display text-[clamp(4.8rem,11vw,10rem)] leading-[.78] tracking-[-.02em] uppercase">
              Forje seu
              <span className="block text-[#d7ff37]">limite.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/65 sm:text-lg">
              Mais que uma academia. O espaço, a orientação e a energia que você precisa para transformar esforço em resultado.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#planos" className="flex items-center gap-4 bg-[#d7ff37] px-7 py-4 text-xs font-extrabold tracking-[.14em] text-black uppercase transition hover:bg-white">
                Comece agora <ArrowIcon />
              </a>
              <a href="#treinos" className="border border-white/30 px-7 py-4 text-xs font-extrabold tracking-[.14em] uppercase transition hover:border-white hover:bg-white hover:text-black">
                Conheça a Forge
              </a>
            </div>
          </div>
        </div>
        <div className="absolute right-8 bottom-8 hidden items-center gap-6 text-[10px] font-bold tracking-[.18em] text-white/45 uppercase lg:flex">
          <span>Role para explorar</span><span className="h-12 w-px bg-white/25" />
        </div>
      </section>

      <section id="sobre" className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 divide-x divide-white/10 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {[
            ['10+', 'Anos transformando'],
            ['2.5k', 'Alunos ativos'],
            ['35', 'Profissionais'],
            ['06–23h', 'Todos os dias'],
          ].map(([value, label]) => (
            <div key={label} className="py-8 pl-5 first:pl-0 lg:py-10 lg:pl-8">
              <strong className="font-display text-4xl tracking-wide text-[#d7ff37] sm:text-5xl">{value}</strong>
              <p className="mt-1 text-[10px] font-bold tracking-[.14em] text-white/45 uppercase">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="treinos" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Encontre seu ritmo</p>
              <h2 className="section-title">Treinos que<br />movem você.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/50">
              Seja qual for seu objetivo, existe um treino pensado para desafiar seu corpo e respeitar sua jornada.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {programs.map((program) => (
              <article key={program.title} className="group relative min-h-[480px] overflow-hidden bg-[#171717]">
                <img src={program.image} alt={`Treino de ${program.title}`} className="absolute inset-0 h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/5" />
                <span className="absolute top-6 left-6 font-display text-2xl text-[#d7ff37]">{program.number}</span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-5xl tracking-wide uppercase">{program.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">{program.text}</p>
                  <a href="#planos" className="mt-6 flex items-center gap-3 text-[11px] font-extrabold tracking-[.16em] text-[#d7ff37] uppercase">
                    Saiba mais <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#d7ff37] px-5 py-24 text-black sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1380px] gap-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-extrabold tracking-[.22em] uppercase">Por que a Forge?</p>
            <h2 className="font-display text-[clamp(4rem,8vw,7.5rem)] leading-[.82] uppercase">Estrutura para<br />ir além.</h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-black/65">
              Cada detalhe foi pensado para que nada fique entre você e o seu próximo nível.
            </p>
          </div>
          <div className="grid gap-px bg-black/20 sm:grid-cols-2">
            {benefits.map(([title, text], index) => (
              <div key={title} className="bg-[#d7ff37] p-6 sm:min-h-44">
                <span className="font-display text-xl text-black/35">0{index + 1}</span>
                <h3 className="mt-6 text-base font-extrabold uppercase">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-black/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ForgeChallenge />

      <section id="planos" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="eyebrow justify-center">Escolha seu plano</p>
            <h2 className="section-title">Seu próximo passo.</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/50">Planos simples, sem letras miúdas. Escolha como quer começar.</p>
          </div>
          <div className="mt-14 grid items-center gap-5 lg:grid-cols-3">
            {[
              { name: 'Start', price: '119', features: ['Área de musculação', 'Avaliação inicial', 'App de treinos'] },
              { name: 'Performance', price: '169', featured: true, features: ['Acesso completo', 'Aulas coletivas', 'Avaliação trimestral', '1 convidado por mês'] },
              { name: 'Unlimited', price: '249', features: ['Todos os benefícios', 'Consultoria nutricional', 'Bioimpedância mensal', 'Acesso a todas unidades'] },
            ].map((plan) => (
              <article key={plan.name} className={`relative border p-8 ${plan.featured ? 'border-[#d7ff37] bg-[#d7ff37] text-black lg:py-12' : 'border-white/15 bg-[#121212]'}`}>
                {plan.featured && <span className="absolute top-0 right-6 -translate-y-1/2 bg-white px-3 py-1 text-[9px] font-extrabold tracking-[.16em] uppercase">Mais escolhido</span>}
                <p className="text-xs font-extrabold tracking-[.18em] uppercase">{plan.name}</p>
                <div className="mt-6 flex items-end">
                  <span className="mb-2 text-sm font-bold">R$</span>
                  <strong className="font-display text-7xl leading-none">{plan.price}</strong>
                  <span className={`mb-2 text-xs ${plan.featured ? 'text-black/55' : 'text-white/45'}`}>/mês</span>
                </div>
                <div className={`my-7 h-px ${plan.featured ? 'bg-black/20' : 'bg-white/10'}`} />
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm"><CheckIcon /> {feature}</li>
                  ))}
                </ul>
                <a href="#contato" className={`mt-8 flex w-full items-center justify-between border px-5 py-4 text-xs font-extrabold tracking-[.14em] uppercase transition ${plan.featured ? 'border-black bg-black text-white hover:bg-white hover:text-black' : 'border-white/25 hover:bg-white hover:text-black'}`}>
                  Escolher plano <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="relative min-h-[520px] bg-[#171717]">
        <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2000&q=85" alt="Interior amplo da academia Forge" className="absolute inset-0 h-full w-full object-cover opacity-30 grayscale" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto flex min-h-[520px] max-w-[1380px] flex-col items-center justify-center px-5 text-center">
          <p className="eyebrow justify-center">7 dias por nossa conta</p>
          <h2 className="font-display text-[clamp(4rem,9vw,8rem)] leading-[.82] uppercase">Pronto para<br /><span className="text-[#d7ff37]">começar?</span></h2>
          <a href="mailto:contato@forgeacademia.com.br" className="mt-9 flex items-center gap-4 bg-[#d7ff37] px-8 py-4 text-xs font-extrabold tracking-[.14em] text-black uppercase transition hover:bg-white">
            Agende seu treino grátis <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="bg-[#080808] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-6 border-b border-white/10 pb-9 sm:flex-row sm:items-center">
          <a href="#" className="font-display text-3xl tracking-[.12em]">FORGE<span className="text-[#d7ff37]">.</span></a>
          <div className="flex flex-wrap gap-5 text-[10px] font-bold tracking-[.16em] text-white/50 uppercase">
            <a className="hover:text-white" href="#">Instagram</a>
            <a className="hover:text-white" href="#">Youtube</a>
            <a className="hover:text-white" href="#">Política de privacidade</a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-2 pt-6 text-[10px] tracking-[.12em] text-white/30 uppercase sm:flex-row">
          <p>© 2025 Forge Academia</p>
          <p>Força se constrói todos os dias.</p>
        </div>
      </footer>
    </main>
  )
}
