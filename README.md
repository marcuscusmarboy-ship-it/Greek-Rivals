# GREEK RIVALS

A browser-playable third-person 3D mythological arena game. Choose a god, hero, monster, Titan, or shadow, fight alongside AI teammates, contest the central sanctuary, and charge your ultimate.

## Play

Once GitHub Pages is enabled and the deployment workflow completes:

https://marcuscusmarboy-ship-it.github.io/Greek-Rivals/

For a local run, clone the repository and run `python3 -m http.server 8000` from its folder, then open http://localhost:8000. The game needs an internet connection to load Three.js from jsDelivr.

## Launch roster — 12 champions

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
| Hermes | Shadow | Blink Flurry | Winged Dash | Messenger’s Circuit |
| Thanatos | Shadow | Death Mark | Shadowstep | Soul Harvest |
| Perseus | Shadow | Mirror Guard | Helm of Invisibility | Gorgon Reflection |

The six monster/Titan/villain champions and three Shadows each have individual Q/E/ultimate kits. The Shadows are high-mobility flankers: Hermes specializes in rapid movement, Thanatos marks and pursues targets with cooldown resets on eliminations, and Perseus uses brief invisibility and projectile reflection. Their models have prototype silhouette details; final character art and animations are still future work. The selection screen displays each character's kit.

## Team-up synergies

- **Stone & Shield — Athena + Medusa:** The player gains gradual self-recovery while the paired ally is nearby.
- **Labyrinth War — Ares + Minotaur:** Ares gains bonus basic-attack damage while Minotaur is nearby.
- **Thunder Through Time — Zeus + Kronos:** Zeus builds ultimate charge faster while Kronos is nearby.

Team-ups activate when the matching AI ally is alive and close to the player.

## Match features

- Third-person arena with a central capture objective.
- Five AI allies and six AI opponents.
- Basic attacks, Q/E abilities, dash, ultimate, respawns, pause, match timer, score limit, and elimination stats.
- Hero-specific ability labels and role information, across four roles: Vanguard, Duelist, Strategist, and Shadow.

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

## Browser tests

Playwright smoke tests cover the 12-character roster, Shadow ability descriptions, match startup, keyboard controls, pause/resume, browser errors, and a narrow mobile viewport.

Run locally with Node.js installed:

```bash
npm install
npx playwright install chromium
npm test
```

GitHub Actions runs the same tests on pushes to `main`, pull requests, and manual workflow dispatches. Test screenshots and traces are uploaded when a run produces them.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the static game to GitHub Pages after pushes to `main`. If Pages has not been configured, open **Settings → Pages** and select **GitHub Actions** as the source.
