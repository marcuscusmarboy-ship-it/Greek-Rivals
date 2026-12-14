# GREEK RIVALS

A browser-playable third-person 3D mythological arena game. Choose an Olympian or a legendary monster, fight alongside AI teammates, contest the central sanctuary, and charge your ultimate.

## Play

Once GitHub Pages is enabled and the deployment workflow completes:

https://marcuscusmarboy-ship-it.github.io/Greek-Rivals/

For a local run, clone the repository and run `python3 -m http.server 8000` from its folder, then open http://localhost:8000. The game needs an internet connection to load Three.js from jsDelivr.

## Launch roster — 9 champions

| Champion | Role | Q | E | Ultimate |
|---|---|---|---|---|
| Zeus | Duelist | Chain Light | Thunderstep | Olympian Storm |
| Athena | Vanguard | Aegis Restore | Spear Lunge | Divine Guard |
| Ares | Vanguard | War Cry | Blade Rush | God of War |
| Minotaur | Vanguard | Labyrinth Wall | Bull Charge | Maze Breaker |
| Cerberus | Vanguard | Triune Guard | Hellhound Leap | Gatekeeper |
| Medusa | Duelist | Petrifying Gaze | Serpent Volley | Stone Garden |
| Hydra | Duelist | Regenerating Scales | Venom Fan | Many-Headed Onslaught |
| Hades | Strategist | Soul Well | Shade Step | Underworld Veil |
| Kronos | Strategist | Time Dilation | Chrono Shift | Age of Titans |

The six new monster/Titan/villain champions each have a distinct silhouette element, role stats, and individual Q/E/ultimate behavior. The selection screen displays each character's kit.

## Team-up synergies

- **Stone & Shield — Athena + Medusa:** Athena gains gradual self-recovery while Medusa is nearby.
- **Labyrinth War — Ares + Minotaur:** Ares gains bonus basic-attack damage while Minotaur is nearby.
- **Thunder Through Time — Zeus + Kronos:** Zeus builds ultimate charge faster while Kronos is nearby.

Team-ups activate when the matching AI ally is alive and close to the player.

## Match features

- Third-person arena with a central capture objective.
- Five AI allies and six AI opponents.
- Basic attacks, Q/E abilities, dash, ultimate, respawns, pause, match timer, score limit, and elimination stats.
- Hero-specific ability labels and role information.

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

## Current scope and next steps

This is still an evolving single-player-versus-AI prototype, not a finished online 6v6 service. It does not yet have network multiplayer, matchmaking, account progression, full character animation, sound, or multiple maps. Next priorities are to improve character models and animation, make AI use character abilities and objective tactics, refine balance, and then build online multiplayer.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the static game to GitHub Pages after pushes to `main`. If Pages has not been configured, open **Settings → Pages** and select **GitHub Actions** as the source.
