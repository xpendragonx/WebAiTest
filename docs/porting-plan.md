# Porting Plan: LifeEngine to Terraria-Style 2D Game

## 1) High-level architecture

## Current LifeEngine strengths to reuse
- Grid/tile mental model
- Tick/update loop
- Cell type logic and neighborhood checks

## New subsystems to add
- Player controller (movement, collisions, tools)
- Chunked world management (streaming/loading)
- Block mining/placing + inventory
- Biomes and procedural terrain
- Hostile/passive entities
- Crafting and progression

## 2) Data model transition

### Suggested core objects
- `Tile`: `{ id, hardness, drops, lightBlock, friction }`
- `Chunk`: `{ tiles[width*height], entities[], dirtyRegions[] }`
- `World`: `{ seed, chunks, timeOfDay, weatherState }`
- `Player`: `{ pos, vel, hp, hunger, inventory, equipped }`

### Mapping LifeEngine cells -> game tiles
- Empty -> Air
- Food -> Plants / pickup items
- Wall -> Solid blocks
- Producer -> Growable flora blocks
- Killer -> Hazard tiles/traps

## 3) Incremental milestones

1. **Prototype movement and terrain** (done in this repo)
2. Add chunking + deterministic seed generation
3. Add tool tiers and per-block hardness
4. Add item drops + pickup physics
5. Add crafting grid + recipes
6. Add enemy AI and combat loop
7. Add save/load and world persistence

## 4) Technical notes

- Fixed timestep updates (e.g. 60 Hz simulation)
- Render interpolation for smoother movement
- Keep world logic deterministic from `seed`
- Use sparse chunk maps for large worlds

## 5) Practical next steps for your GitHub source project

1. Copy LifeEngine source into a new branch/folder (e.g. `legacy-lifeengine/`)
2. Preserve original simulation as a test mode
3. Build new runtime around a chunked `World` module
4. Add player and camera modules
5. Migrate cell rules into tile metadata + entity systems
6. Track parity through small test scenes
