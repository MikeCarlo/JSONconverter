import { ChangeEvent, useId } from 'react'
import Editor from '@monaco-editor/react'

type Props = {
  id: string
  label: string
  value: string
  onChange: (next: string) => void
  placeholder?: string
  describedByIds?: string
  error?: string
  autoFocus?: boolean
  onUpload?: (file: File) => void
  onClear?: () => void
  overlayMessage?: string
  theme?: 'light' | 'dark'
}

export default function EditorPane({ id, label, value, onChange, placeholder, describedByIds, error, autoFocus, onUpload, onClear, overlayMessage, theme = 'light' }: Props) {
  const internalId = useId()
  const inputId = id || internalId
  const labelId = `${inputId}-label`
  const descId = `${inputId}-desc`
  const errorId = `${inputId}-error`

  const ariaDescribedBy = [describedByIds, error ? errorId : undefined, descId].filter(Boolean).join(' ').trim() || undefined

  function handleTextChange(e: ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value)
  }

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (onUpload) {
      onUpload(file)
    } else {
      const text = await file.text()
      onChange(text)
    }
    // reset so selecting same file again re-triggers
    e.currentTarget.value = ''
  }

  return (
    <section className="pane" aria-labelledby={labelId}>
      <div className="pane-header">
        <h2 id={labelId}>{label}</h2>
        <div className="toolbar">
          <label className="btn">
            <input
              type="file"
              accept=".json,.jsonc,application/json,text/plain"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            Upload
          </label>
          <button className="btn" onClick={onClear} disabled={!value} aria-label="Clear input">Clear</button>
        </div>
      </div>
      <div className="editor-container" aria-describedby={ariaDescribedBy}>
        <Editor
          height="100%"
          defaultLanguage="json"
          language="json"
          theme={theme === 'dark' ? 'vs-dark' : 'vs'}
          value={value}
          onChange={(v) => onChange(v ?? '')}
          options={{
            wordWrap: 'on',
            minimap: { enabled: false },
            renderWhitespace: 'selection',
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true
          }}
          beforeMount={(monaco) => {
            // allow comments by disabling validation; parsing is handled by jsonc-parser
            monaco.languages.json.jsonDefaults.setDiagnosticsOptions({ validate: false, allowComments: true })
          }}
        />
        {overlayMessage && (
          <div className="overlay-msg" role="status" aria-live="polite">
            {overlayMessage}
          </div>
        )}
      </div>
      <div id={descId} className="sr-only">Paste or upload JSON/JSONC. Comments and trailing commas are supported.</div>
      {error && (
        <div id={errorId} role="alert" className="error">{error}</div>
      )}
    </section>
  )
}
