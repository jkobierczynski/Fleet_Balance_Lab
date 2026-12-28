# Fleet Balance Lab

**A 3D space combat simulator that tests whether Star Citizen's ship balance is right, and doubles as a Windows screensaver.**

Fleets fight on their own, with every trajectory, velocity, thrust and aim vector drawn in space. In the background, thousands more fights fill in the win-rate tables. Change a rule with a slider and watch what it does to the balance.

### [▶ Try the live demo](https://jurgenkobierczynski.com/Fleet_Balance_Lab/source/fleet.html)

It runs in any modern browser with WebGL 2. There is nothing to install.

[![A Hammerhead with its six-part shield turning purple at the front, in a fight against a Perseus, F7A, Sabre and M80](docs/screenshot.jpg)](https://jurgenkobierczynski.com/Fleet_Balance_Lab/)

## What it does

- **31 ships with patch 5.0.0 data**, from the Pitbull to the Polaris: hull, armor, deflection, shields, speeds, turn rates, thrust, power and weapons.
- **Crew sizes.** Fly a Vanguard, Cutlass, Redeemer or Hammerhead with a full or partial crew. A turret without a gunner stays silent.
- **Two win-rate tables**: equal crews on both sides, and one against one.
- **Shields you can read.** They fade from blue to purple to red, then break. The biggest ships have six separate shield parts.
- **Pilots that taught themselves.** They learned when to attack, break off and boost by fighting each other, and were rewarded only for winning.
- **Your own rules.** Sliders for weapon damage, shields, armor, missiles, thrust and aim, plus a switch for the Master Modes speed cap.

![One-against-one table with the win rate of every ship against every other](docs/matrix.png)

![The lab with its balance sliders next to a running fight](docs/lab.jpg)

## Install the screensaver

You need Windows 10 or 11 with Microsoft Edge or Google Chrome. It works offline.

1. Download [`FleetBalanceLab.scr`](FleetBalanceLab.scr) and put it in a folder where it can stay.
2. Right-click it and choose **Install**.
3. To open the lab, click **Settings** in the Windows screen saver dialog. Your sliders and chosen fights carry over to the screensaver.

The file is not code-signed, so Windows SmartScreen will probably warn you. You can also [build it yourself](#build-and-rerun-the-tests).

To remove it, pick another screensaver, then delete the `.scr` and the folder `%LOCALAPPDATA%\FleetBalanceLab`.

## Controls

| Input | What it does |
|---|---|
| Move the mouse | Look around (drag when not in full screen) |
| Scroll | Zoom |
| Click | Follow the next ship |
| `M` | Table with equal crews |
| `1` | Table one against one |
| `V` `T` `P` | Vectors, trails, predicted path |
| `G` `S` | Grid, shields |
| `C` `N` | Next camera, next fight |
| `L` `F` | Open the lab, start full screen (browser only) |
| `Esc` | Exit |

## What it found so far

These are results of this model with AI pilots, not proof about the live game.

- **Extra hulls usually beat extra gunners.** Two solo Vanguards do better than one with a gunner. One against one, a full crew does help.
- **Hit and run does not pay in a duel.** Breaking off lets the enemy's shield recharge too.
- **The Master Modes speed cap makes no clear difference** to light fighters under 5.0 rules. The answer changed as the pilots got better, so treat it as open.
- **Quick, fragile ships score lower here than experienced pilots rate them.** The AI dodges less well than people do.

## How far to trust it

Ship stats come from the [Star Citizen Wiki API](https://api.star-citizen.wiki/), read on 28 December 2026 for patch 5.0.0. Where the data stops, the model has to assume:

- how armor deflection fades as armor wears down
- how much hull damage disables a ship (40% of the total)
- how maneuvering thrust splits over the directions
- how fast crewed turrets turn, and how accurate pilots are
- which crew seat fires which gun

There is no component damage, sub-targeting, distortion or shield swapping. Ship shapes are generic stand-ins at the real size. The lab lists every assumption, and many have a slider.

## Build and rerun the tests

Everything is in [`source`](source).

| File | Purpose |
|---|---|
| `fleet.html` | The complete page, with its own copy of the engine, pilots and results |
| `sim.js` | The combat engine, without graphics |
| `fleetlab.c` | The Windows screensaver, which embeds `fleet.html` |
| `tac.json`, `base.json` | Trained pilots and stored results |

**Build the screensaver** with [Zig](https://ziglang.org/), on any system:

```sh
cd source
zig cc -std=c23 -O2 -s -municode -D_WIN32_WINNT=0x0A00 -target x86_64-windows-gnu \
  -Wl,--subsystem,windows fleetlab.c -o FleetBalanceLab.scr \
  -luser32 -lgdi32 -lshell32 -ladvapi32
```

**Rerun the experiments** with [Node.js](https://nodejs.org/). No packages are needed. Times are for two CPU cores.

```sh
cd source
node diagnose.js arw war1   # why one ship beats another: aim, range, hits
node ladder.js              # fighter ladder, duels and squads of three (about 6 minutes)
node experiment.js          # every statistic, updates base.json (about 20 minutes)
node learn.js 1 10          # train new pilots, writes learned_cap.json (about 20 minutes)
```

These scripts write JSON files. They don't change `fleet.html`, which keeps its own copy.

## Contributing

Real combat data helps most, such as shots fired and hits from your own 5.0 fights. Please open an issue if you have some, or if a ship's numbers or crew seats look wrong.

## License

[Apache License 2.0](LICENSE). Made by Jurgen Kobierczynski with Claude Opus 5.6.

This is an unofficial fan project. It is not affiliated with or endorsed by Cloud Imperium Games. Star Citizen and the ship names belong to their owners.
