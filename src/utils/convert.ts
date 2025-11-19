import YAML from 'yaml'
import { parse, ParseError, printParseErrorCode, getLocation } from 'jsonc-parser'

export type ConvertError = {
  message: string
  offset?: number
  length?: number
  line?: number
  column?: number
  code?: string
}

export function safeParseJsonc(input: string): { data?: unknown; error?: ConvertError } {
  try {
    const errors: ParseError[] = []
    const data = parse(input, errors, { allowTrailingComma: true })
    if (errors.length > 0) {
      const e = errors[0]
      const loc = getLocation(input, e.offset)
      return {
        error: {
          message: printParseErrorCode(e.error),
          offset: e.offset,
          length: e.length,
          line: loc.line + 1,
          column: loc.column + 1,
          code: String(e.error)
        }
      }
    }
    return { data }
  } catch (err: unknown) {
    return { error: { message: err instanceof Error ? err.message : 'Failed to parse JSON' } }
  }
}

export function toYaml(data: unknown, indent = 2): { yaml?: string; error?: ConvertError } {
  try {
    const yaml = YAML.stringify(data as any, { indent })
    return { yaml }
  } catch (err: unknown) {
    return { error: { message: err instanceof Error ? err.message : 'Failed to convert to YAML' } }
  }
}

export function convertJsoncToYaml(input: string, indent = 2): { yaml?: string; error?: ConvertError } {
  const parsed = safeParseJsonc(input)
  if (parsed.error) return { error: parsed.error }
  return toYaml(parsed.data, indent)
}

export function convertYamlToJson(input: string, indent = 2): { json?: string; error?: ConvertError } {
  try {
    const data = YAML.parse(input)
    const json = JSON.stringify(data, null, indent)
    return { json }
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'message' in err) {
      return { error: { message: (err as any).message as string } }
    }
    return { error: { message: 'Failed to parse YAML' } }
  }
}
