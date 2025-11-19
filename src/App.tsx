import { useEffect, useMemo, useState } from 'react'
import EditorPane from './components/EditorPane'
import OutputPane from './components/OutputPane'
import { convertJsoncToYaml, convertYamlToJson } from './utils/convert'

export default function App() {
  const [input, setInput] = useState<string>('')
  const [yaml, setYaml] = useState<string>('')
  const [error, setError] = useState<string | undefined>(undefined)
  const [showValueExpected, setShowValueExpected] = useState<boolean>(false)
  const [yamlError, setYamlError] = useState<string | undefined>(undefined)
  const [lastEdited, setLastEdited] = useState<'json' | 'yaml'>('json')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (saved === 'light' || saved === 'dark') return saved
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  // simple memoized conversion without debounce; adjust later if needed
  const result = useMemo(() => lastEdited === 'json' ? convertJsoncToYaml(input) : { yaml, error: undefined }, [input, lastEdited, yaml])

  useEffect(() => {
    if (result.error) {
      const { message, line, column } = result.error
      const loc = line && column ? ` (line ${line}, col ${column})` : ''
      setError(`${message}${loc}`)
      setYaml('')
      setShowValueExpected(message === 'ValueExpected')
    } else {
      setError(undefined)
      setYaml(result.yaml || '')
      setShowValueExpected(false)
    }
  }, [result])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function handleUpload(file: File) {
    file.text().then((t) => {
      setShowValueExpected(false)
      setInput(t)
    })
  }

  function clear() {
    // Clear both editors and reset errors/overlays
    setLastEdited('yaml')
    setInput('')
    setYaml('')
    setError(undefined)
    setYamlError(undefined)
    setShowValueExpected(false)
  }

  function handleInputChange(next: string) {
    // Hide the overlay as soon as the user types anything
    if (showValueExpected) setShowValueExpected(false)
    setLastEdited('json')
    setInput(next)
  }

  function handleYamlChange(next: string) {
    setYaml(next)
    setLastEdited('yaml')
    const res = convertYamlToJson(next)
    if (res.error) {
      setYamlError(res.error.message)
      return
    }
    setYamlError(undefined)
    setError(undefined)
    setShowValueExpected(false)
    setInput(res.json || '')
  }

  return (
    <div className="app">
      <header>
        <div className="header-row">
          <h1>JSON/JSONC → YAML Converter</h1>
          {/* Moon icon placed before the toggle */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}>
            <span className="moon-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 0 1 11.21 3c-.17 0-.34 0-.5.02a.75.75 0 0 0-.33 1.38 7 7 0 1 0 9.22 9.22.75.75 0 0 0 1.38-.33c.02-.16.02-.33.02-.5Z"/>
              </svg>
            </span>
            <label className="switch" title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}>
            <input
              type="checkbox"
              className="sr-only"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle theme"
              checked={theme === 'dark'}
              onChange={() => {
                const next = theme === 'dark' ? 'light' : 'dark'
                setTheme(next)
                try { localStorage.setItem('theme', next) } catch {}
              }}
            />
            <span className="track" aria-hidden="true"></span>
            <span className="thumb" aria-hidden="true"></span>
            </label>
          </div>
        </div>
        <p className="subtle">Paste or upload JSON/JSONC on the left; YAML appears on the right.</p>
      </header>
      <div className="pane-grid">
        <EditorPane
          id="editor"
          label="JSON/JSONC Input"
          value={input}
          onChange={handleInputChange}
          onUpload={handleUpload}
          onClear={clear}
          autoFocus
          placeholder={`{\n  // Comments and trailing commas are allowed\n  "name": "Example",\n}`}
          error={showValueExpected ? undefined : error}
          overlayMessage={showValueExpected ? 'A value is expected here. Start typing to continue.' : undefined}
          theme={theme}
        />
        <OutputPane id="output" label="YAML Output" value={yaml} theme={theme} editable onChange={handleYamlChange} error={yamlError} />
      </div>
      <footer className="footer">made by <a href="https://carlosolutions.com" target="_blank" rel="noreferrer">Carlo Solutions</a></footer>
    </div>
  )
}
