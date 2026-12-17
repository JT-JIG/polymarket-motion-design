# ASTRA SKILL ROUTER — use the right repo skill when required
Goal: faster work, less readjusting. Astra MUST consult this before every project, pick smallest effective set, prove tool-per-shot. Listing != using.

## RULES
1. Before building: output TOOL PLAN (scene -> tool -> why -> fallback). JT/Muse approves plan before render.
2. Install+prove once per tool (version + tiny test). Unproven tool = unavailable, use fallback, never claim.
3. Per-shot log in delivery: shot, tool actually run, command/output proof.
4. Fewer tools used well > all listed. Default pipeline unless trigger fires.

## DEFAULT PIPELINE (every motion project)
Remotion (scene code/render) + FFmpeg (export/audio) + imagegen (frames/textures) + speech/Whisper (VO/subtitles) + design stack (Dembrandt tokens, awesome-design-md system, Open Props, Lucide icons, chroma palette, Impeccable audit)

## TRIGGER MAP
| Need | Tool | Fallback |
|---|---|---|
| Kinetic type/UI scenes, exact timing | Remotion | Python/Pillow |
| Shader/gradient/3D web scene | Three.js | Babylon.js / PlayCanvas |
| Real ocean/water | Babylon.js | Three.js shader |
| Code-to-MP4 fast draft | HyperFrames | Remotion |
| Handmade doodle/ink feel | anidoodle, line-art-animation | Sakuga VFX accents |
| Anime impact accents | Sakuga VFX | PixelFX |
| Exploded product/machine view | anatomy, Teardown | Blender MCP |
| Product video shot ideas | video-shotcraft (124 shots) | Scrolltide folder fan |
| Photo -> 3D model | TRELLIS.2, Polyfork models | Blender MCP |
| Build 3D scene by prompt | Blender MCP (Blender 4.3.2 installed) | Godot 4.7.2 installed |
| Game/interactive | Godot, Phaser 2D, OpenGame | PlayCanvas |
| Physics crash/stack | Rapier | Godot physics |
| Fire/slash/portal FX | PixelFX | EffectCraft |
| Game SFX one-liners | ZzFX | Mixkit SFX |
| 3D scan cleanup | SuperSplat | Blender |
| Sprite 2.5D | Sprite Stacking | Phaser |
| Voiceover + word subtitles | speech + Whisper | JT voice note |
| Tedious cuts/edit | scarlet, OpenMontage | FFmpeg |
| AI image/video heavy | ComfyUI, LTX-Video (GPU, optional) | imagegen |
| Folder/card fan UI | Scrolltide pattern (spring fan) | Magic UI bento |

## INSTALL TIERS
Tier1 install+prove now: Remotion, Three.js, HyperFrames, Codex CLI, imagegen, speech, Whisper, Blender MCP, Rapier, PixelFX, ZzFX
Tier2 on trigger: Babylon, PlayCanvas, Phaser, TRELLIS.2, Polyfork, Teardown, anatomy, anidoodle, line-art, Sakuga, EffectCraft, video-shotcraft, scarlet, OpenMontage, SuperSplat, Sprite Stacking, OpenGame
Tier3 heavy/optional: ComfyUI, LTX-Video, Lemo-Opuscar, DaVinci MCP
Already proven in Astra: Blender 4.3.2, FFmpeg 7.1.5, Godot 4.7.2, Node 24, Python/Pillow/NumPy/SciPy

## SOURCES
Carrera 15, niko motion studio 5, nicco 17 game/3D repos, Jonnyhlkw design stack, Scrolltide UI. Full URLs in SKILLS-CARRERA-15.md / SKILLS-NIKO-MOTION-STUDIO.md
