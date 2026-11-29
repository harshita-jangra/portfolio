import { useTheme } from './hooks/useTheme.js'

// TEMPORARY STYLE CHECK PAGE: will be replaced by the real layout in Prompt 7.
function App() {
  const { theme, toggleTheme } = useTheme()

  const swatches = [
    { token: '--bg', className: 'bg-bg' },
    { token: '--panel', className: 'bg-panel' },
    { token: '--text', className: 'bg-text' },
    { token: '--muted', className: 'bg-muted' },
    { token: '--accent', className: 'bg-accent' },
  ]

  return (
    <main className="blueprint-grid min-h-screen bg-bg text-text p-8">
      <div className="mx-auto max-w-2xl space-y-8">
        <header className="flex items-center justify-between border-b border-border pb-4">
          <h1 className="font-heading text-3xl font-bold">Style check</h1>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded border border-border bg-panel px-4 py-2 font-mono text-sm text-text hover:text-accent"
          >
            Theme: {theme}
          </button>
        </header>

        <section className="space-y-2 rounded-lg border border-border bg-panel p-6">
          <p className="font-heading text-xl font-medium">Heading font sample (Space Grotesk)</p>
          <p className="font-body text-base">Body font sample (Inter)</p>
          <p className="font-mono text-sm text-accent">Mono font sample (JetBrains Mono)</p>
          <p className="font-hand text-2xl text-muted">Handwritten note sample (Caveat)</p>
        </section>

        <section className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {swatches.map((swatch) => (
            <div key={swatch.token} className="rounded border border-border bg-panel p-3">
              <div className={`h-12 w-full rounded border border-border ${swatch.className}`} />
              <p className="mt-2 font-mono text-xs text-muted">{swatch.token}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default App
