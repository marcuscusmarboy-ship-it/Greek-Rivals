# GREEK RIVALS

A browser-playable 3D arena prototype inspired by mythological team hero shooters.

## Run it

Open **[index.html](./index.html)** in a modern browser while connected to the internet. The prototype loads Three.js as an ES module from jsDelivr, so it needs network access. For the most reliable local run, use VS Code Live Server or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Current prototype

- Third-person 3D arena set in a stylized Olympian sanctuary.
- Select Zeus, Athena, or Ares.
- Player movement, mouse aiming, projectile attacks, dash, Q/E abilities, and an ultimate.
- AI-controlled allies and opponents fill the arena.
- Capture the central sanctuary to earn points; first team to 100 wins (or highest score at time limit).
- Health, team score, objective timer, and victory/defeat screen.

## Controls

| Input | Action |
|---|---|
| WASD | Move |
| Mouse | Aim |
| Left click | Basic attack |
| Q / E | Hero abilities |
| Shift | Dash |
| R | Ultimate (charges as you defeat opponents) |

## Next development targets

1. Replace placeholder character meshes with distinct hero models and animations.
2. Improve bot navigation, team coordination, and objective behavior.
3. Add more gods, maps, team-up abilities, sound, and visual effects.
4. Add networking and authoritative 6v6 multiplayer.
5. Add accessibility, settings, and performance options.

This is an early playable prototype, not a finished online 6v6 game.