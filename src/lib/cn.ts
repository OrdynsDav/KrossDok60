type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[]
  | Record<string, unknown>

export function cn(...values: ClassValue[]): string {
  const out: string[] = []

  for (const value of values) {
    if (!value) continue

    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value))
    } else if (Array.isArray(value)) {
      const nested = cn(...value)
      if (nested) out.push(nested)
    } else if (typeof value === "object") {
      for (const key in value) {
        if (value[key]) out.push(key)
      }
    }
  }

  return out.join(" ")
}
