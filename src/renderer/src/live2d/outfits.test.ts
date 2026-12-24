import { describe, expect, it, vi } from 'vitest'
import { createOutfitControl } from './outfits'

const manifest = {
  outfits: [
    { id: 'coat', label: 'Coat', parts: ['PartCoat', 'PartAccessory'] },
    { id: 'shirt', label: 'Shirt', parts: ['PartShirt', 'PartAccessory'] }
  ]
}

function fixture() {
  const ids = ['PartFace', 'PartCoat', 'PartShirt', 'PartAccessory']
  const opacities = [0.8, 1, 0, 0.5]
  const parts = {
    getPartCount: () => ids.length,
    getPartId: (i: number) => ids[i],
    setPartOpacityByIndex: vi.fn((index: number, opacity: number) => {
      opacities[index] = opacity
    })
  }
  return { parts, opacities }
}

describe('author-configured outfits', () => {
  it('switches named clothing parts on one model and preserves all other parts', () => {
    const { parts, opacities } = fixture()
    const control = createOutfitControl(manifest, parts)!
    expect(control.options).toEqual([
      { id: 'coat', label: 'Coat' },
      { id: 'shirt', label: 'Shirt' }
    ])
    control.apply()
    expect(parts.setPartOpacityByIndex).not.toHaveBeenCalled()
    expect(control.select('missing')).toBe(false)
    expect(parts.setPartOpacityByIndex).not.toHaveBeenCalled()
    expect(control.select('shirt')).toBe(true)
    expect(opacities).toEqual([0.8, 0, 1, 1])
    // A motion/pose can overwrite these values. Apply after them each frame.
    opacities[1] = 1
    opacities[2] = 0
    opacities[0] = 0.4
    control.apply()
    expect(opacities).toEqual([0.4, 0, 1, 1])
    expect(control.select('coat')).toBe(true)
    expect(opacities).toEqual([0.4, 1, 0, 1])
  })

  it.each([
    undefined,
    { outfits: [{ id: 'coat', label: 'Coat', parts: ['PartCoat'] }] },
    { outfits: [manifest.outfits[0], { ...manifest.outfits[1], parts: ['PartUnknown'] }] },
    {
      outfits: [manifest.outfits[0], { ...manifest.outfits[1], parts: ['PartShirt', 'PartShirt'] }]
    },
    {
      outfits: [
        manifest.outfits[0],
        { ...manifest.outfits[1], parts: ['PartAccessory', 'PartCoat'] }
      ]
    },
    { outfits: [manifest.outfits[0], { ...manifest.outfits[1], id: 'coat' }] }
  ])('fails closed and does not write any part on an unusable preset (%j)', (definition) => {
    const { parts } = fixture()
    expect(createOutfitControl(definition, parts)).toBeNull()
    expect(parts.setPartOpacityByIndex).not.toHaveBeenCalled()
  })
})
