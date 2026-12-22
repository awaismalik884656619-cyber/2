# Validation
Ran and passed: TypeScript check; asset paths; word order and caption coverage; 46 beats (average 1.46 s); SVG markup generated for all 2017 frames with no invalid values; Remotion webpack bundle.
Transcript: speech recognition matched the script (only homophone spellings differed: mina/mynah, damn/dam). Word timings: forced alignment with pocketsphinx.
Not run: any video or still render, visual review of framing/overlaps, audio mix listening test, the GitHub workflow, the old engine's 3D framing/stability gates (they do not apply to this SVG story).
Changes from the base engine: this story is drawn in 2D SVG, not the Three.js rigs; old engine source is kept unchanged.
