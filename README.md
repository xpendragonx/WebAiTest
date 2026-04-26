# LifeEngine → Terreria-style 2D Game (Starter)

This repository contains a **starter conversion plan and playable prototype** for turning [LifeEngine](https://github.com/MaxRobinsonTheGreat/LifeEngine) into a Terraria-style 2D sandbox game.

## Tech stack

This project is now intentionally **pure HTML + CSS + JavaScript**.

- No npm packages
- No Python scripts
- No build step

## What is included

- A lightweight browser prototype with:
  - tile-based world generation
  - gravity + jumping
  - camera follow
  - block mining and placing
  - simple inventory bar
- A migration blueprint that maps LifeEngine ideas (cells, simulation ticks, evolution) into sandbox game systems.

## Quick start (pure browser)

1. Open `index.html` in a browser.
2. If your browser blocks local script loading from `file://`, serve the folder with **any** static file server you already use.

## Controls

- **A / D**: move
- **Space**: jump
- **Left Click**: mine block
- **Right Click**: place block
- **1/2/3**: select Dirt / Grass / Stone slot

## Why this approach

LifeEngine is currently a simulation-focused JS project. A safe way to convert toward a Terraria-like game is:

1. keep JS/web stack to reuse code faster
2. split simulation into chunked world updates
3. layer player/tool/inventory/combat systems on top
4. progressively replace the old automaton loop with entity + tile systems

For full breakdown, see `docs/porting-plan.md`.
