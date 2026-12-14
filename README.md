# GREEK RIVALS

A browser-playable, third-person 3D mythological arena game. Choose an Olympian champion, fight alongside AI teammates, contest the central sanctuary, and charge your ultimate by taking part in the battle.

## Play

After GitHub Pages is enabled and the deployment workflow completes, the game will be available at:

https://marcuscusmarboy-ship-it.github.io/Greek-Rivals/

You can also run it locally. Clone the repository, then from its folder run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. An internet connection is required because Three.js is loaded from jsDelivr.

## Current playable build

- Third-person 3D arena set in a stylized Olympian sanctuary.
- Choose Zeus, Athena, or Ares, each with distinct health, movement, and ability behavior.
- WASD movement, mouse aiming, projectile attacks, dash, Q/E abilities, and R ultimate.
- Five AI allies and six AI opponents populate each match.
- AI fighters attack opponents, move around the arena, and return after a respawn delay.
- Capture the central sanctuary to earn team points.
- Three-minute match timer, score limit, health display, ultimate charge, elimination/death stats, pause screen, and victory/defeat screen.

## Controls

| Input | Action |
|---|---|
| WASD | Move |
| Mouse | Aim |
| Left click | Basic attack |
| Q / E | Hero abilities |
| Shift | Dash |
| R | Ultimate (charges during combat) |
| Escape | Pause / resume |

## Current scope

This is a playable single-player-versus-AI foundation, not yet a finished commercial game or online 6v6 service. It does not currently include real network multiplayer, matchmaking, account progression, controller support, or a full roster of gods. The characters use prototype 3D meshes rather than final animated character models.

## Development roadmap

1. Distinct hero models, animations, sound, and more readable ability effects.
2. Smarter AI navigation, team roles, objective tactics, and balanced respawns.
3. Expand the roster with more Greek gods, heroes, and team-up abilities.
4. Add additional maps and game modes.
5. Add settings, accessibility, controller support, and performance options.
6. Build authoritative online multiplayer and matchmaking.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the static game to GitHub Pages when changes are pushed to `main`. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source if Pages has not been enabled yet.
