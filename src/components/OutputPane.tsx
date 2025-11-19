import { useId, useState } from 'react'
import Editor from '@monaco-editor/react'

type Props = {
  id: string
  label: string
  value: string
  onCopy?: () => void
  onDownload?: () => void
  theme?: 'light' | 'dark'
  editable?: boolean
  onChange?: (next: string) => void
  error?: string
}

export default function OutputPane({ id, label, value, onCopy, onDownload, theme = 'light', editable = false, onChange, error }: Props) {
  const internalId = useId()
  const outputId = id || internalId
  const labelId = `${outputId}-label`
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      if (onCopy) return onCopy()
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      // no-op
    }
  }

  function download() {
    if (onDownload) return onDownload()
    const blob = new Blob([value], { type: 'text/yaml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'output.yaml'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="pane" aria-labelledby={labelId}>
      <div className="pane-header">
        <h2 id={labelId}>{label}</h2>
        <div className="toolbar">
          <button className="btn" onClick={copy} aria-label="Copy YAML">{copied ? 'Copied' : 'Copy'}</button>
          <button className="btn" onClick={download} aria-label="Download YAML">Download</button>
        </div>
      </div>
      <div className="editor-container" aria-live="polite">
        <Editor
          height="100%"
          defaultLanguage="yaml"
          language="yaml"
          theme={theme === 'dark' ? 'vs-dark' : 'vs'}
          value={value}
          options={{
            readOnly: !editable,
            domReadOnly: !editable,
            wordWrap: 'on',
            minimap: { enabled: false },
            renderWhitespace: 'selection',
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true
          }}
          onChange={(v) => onChange && onChange(v ?? '')}
        />
      </div>
      {error && <div className="error" role="alert">{error}</div>}
    </section>
  )
}
