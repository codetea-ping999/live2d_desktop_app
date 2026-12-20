# Bundled models (optional)

Put Live2D model folders here to ship them inside the app (read-only):

```
src/renderer/models/
  Hatsune Miku/
    model.json          (Cubism 2)  or  *.model3.json (Cubism 4)
    textures/ motions/ …
```

- In development they are listed as "(bundled)" in the model selector.
- `npm run build:mac` copies them to `Live2D Desktop.app/Contents/Resources/models/`.
- Everything in this folder except this README is git-ignored, because most
  models may not be redistributed. Check the model's license before shipping it.

Models the user imports from the UI are stored separately in the app's data folder
(`~/Library/Application Support/Live2D Desktop/models/` on macOS).

## Optional outfits (Cubism 4/5)

A model author can enable the **Outfit** selector in the desktop settings by adding
`Live2DDesktopOutfits` to the top level of the model's own `*.model3.json` before
importing, or before adding a bundled model. Keep its existing fields. Example
fragment (replace the example IDs with the actual IDs of your model's clothing parts):

```json
{
  "Live2DDesktopOutfits": {
    "outfits": [
      { "id": "coat", "label": "Coat", "parts": ["PartCoat"] },
      { "id": "shirt", "label": "Shirt", "parts": ["PartShirt"] }
    ]
  }
}
```

- Supply 2–12 presets with unique IDs and distinct lists of actual Cubism part IDs.
  Name only clothing layers that can be independently shown/hidden at opacity 1/0;
  do not include parts for the face, hair, body, or gaze. Shared clothing parts
  can be listed in more than one outfit.
- The model keeps its authored appearance until you make a selection. The app
  shows the chosen parts and hides only the other declared clothing parts, on
  the same live model. The selection is remembered per model until app exit.
- Missing or invalid declarations disable the picker without changing the model.
  Cubism 2, automatic part separation and rigging, and VTube Studio export are
  not supported by this feature.
