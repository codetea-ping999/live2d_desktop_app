export interface OutfitOption {
  id: string
  label: string
}

interface Outfit extends OutfitOption {
  visibleParts: Set<number>
}

interface Parts {
  getPartCount(): number
  getPartId(index: number): string
  setPartOpacityByIndex(index: number, opacity: number): void
}

export interface OutfitControl {
  readonly options: readonly OutfitOption[]
  select(id: string): boolean
  apply(): void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isIdentifier(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(value)
}

/**
 * An author explicitly opts in, naming only the clothing layers the viewer
 * may control. Unknown/malformed layers disable the feature for this model.
 */
export function createOutfitControl(definition: unknown, parts: Parts): OutfitControl | null {
  if (
    !isRecord(definition) ||
    !Array.isArray(definition.outfits) ||
    definition.outfits.length < 2 ||
    definition.outfits.length > 12
  ) {
    return null
  }

  // Read the real IDs instead of getPartIndex, which returns synthetic slots
  // for missing IDs in the SDK.
  const indices = new Map<string, number>()
  for (let i = 0; i < parts.getPartCount(); i++) indices.set(parts.getPartId(i), i)

  const outfits = new Map<string, Outfit>()
  const controlled = new Set<number>()
  const layouts = new Set<string>()
  for (const item of definition.outfits) {
    if (
      !isRecord(item) ||
      !isIdentifier(item.id) ||
      outfits.has(item.id) ||
      typeof item.label !== 'string' ||
      !item.label.trim() ||
      item.label.length > 60 ||
      !Array.isArray(item.parts) ||
      item.parts.length === 0 ||
      item.parts.length > 32
    ) {
      return null
    }
    const visibleParts = new Set<number>()
    for (const id of item.parts) {
      const index = isIdentifier(id) ? indices.get(id) : undefined
      if (index === undefined || visibleParts.has(index)) return null
      controlled.add(index)
      visibleParts.add(index)
    }
    const layout = [...visibleParts].sort((a, b) => a - b).join(',')
    if (layouts.has(layout)) return null
    layouts.add(layout)
    outfits.set(item.id, { id: item.id, label: item.label.trim(), visibleParts })
  }

  let active: Outfit | null = null
  const apply = (): void => {
    if (!active) return
    for (const index of controlled) {
      parts.setPartOpacityByIndex(index, active.visibleParts.has(index) ? 1 : 0)
    }
  }

  return {
    options: [...outfits.values()].map(({ id, label }) => ({ id, label })),
    select(id) {
      const outfit = outfits.get(id)
      if (!outfit) return false
      active = outfit
      apply()
      return true
    },
    apply
  }
}
