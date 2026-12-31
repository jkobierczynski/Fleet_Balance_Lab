# Fleet Balance Lab: making the ship matrix more balanced

Continues `TRANSCRIPT.md`. Conversation of 30 and 31 December 2026, written on 31 December 2026.

- [Short version](#short-version)
- [Part 1: the conversation](#part-1-the-conversation), in the original words
- [Part 2: all test results](#part-2-all-test-results)
- [Part 3: how the tests were done](#part-3-how-the-tests-were-done)
- [Sources](#sources)

## Short version

- 67% of the equal-crew pairings are one-sided: one side wins more than 90% of the time.
- General rule changes (missiles, shield recharge, deflection) barely help. Removing deflection makes it worse.
- In this model an extra gunner is worth less than an extra ship. Each extra crew member would have to add roughly 75% damage and toughness before a full crew matches several short-crewed copies of the same ship. At that level full crews crush single-seaters.
- Patch 5.0 did make multicrew ships stronger, by about 15 points against single-seaters. The gain went to the ship, not to the seats.
- Engineering is still missing from the default results, because no repair speeds are published. Full crews may therefore score too low.
- These are results of a simulation with AI pilots, not patch notes for the game.

---

# Part 1: the conversation

*Lines starting with* Work *summarise what happened between messages.*

**Jurgen:** What could make the ship matrix more balanced?

*Work: tried ten sets of general rules on the same 150 pairings, then let an auto-balancer adjust every ship version until its average neared 50%.*

**Claude:** **The biggest lever is making crew seats worth more. After that comes tuning a handful of ships.** General rule changes barely helped. I tested this on copies of the engine, so your lab is unchanged.

Right now 67% of the equal-crew pairings are one-sided, meaning one side wins more than 90% of the time.

**1. General rule changes don't fix it** (150 pairings each)

| Change | One-sided | Undecided |
|---|---|---|
| Now | 65% | 20% |
| No missiles | 61% | 28% |
| Half or double shield recharge | 62–63% | 20–21% |
| Half deflection | 71% | 15% |
| No deflection | 73% | 12% |
| All damage halved | 47% | 45% |

Removing deflection makes it worse, even though it's what made the Redeemer unkillable. Halving damage only looks better because more fights end undecided.

**2. Crew seats are worth too little**

I let an auto-balancer adjust each version's damage and toughness until its average neared 50%. The factor is the total strength it needed:

| Ship | Smallest crew | Full crew |
|---|---|---|
| Vanguard Warden | ×0.6 | ×2.1 |
| Redeemer | ×0.6 | ×2.9 |
| Corsair | ×0.16 | ×1.7 |
| Cutlass Black | ×1.7 | ×12 |

It's the same hull, so tuning its stats can't fix both. Two ships bring twice the damage and twice the toughness, so a second seat would have to make a ship about four times as strong overall to keep up. Options are stronger manned turrets, real jobs for engineers, or weaker solo flying of big ships.

**3. Single ships that stand out**

- **Too strong:** Ares Inferno (×0.15), Ares Ion (×0.28) and M80 (×0.55).
- **Too weak:** Arrow (×3.8), Gladius (×3.6), Sabre (×3.3) and Marauder (×2.5).
- **About right:** 325a and F7A.

**How far this gets you:** one-sided pairings fell from 68% to 43%, but undecided ones rose from 20% to 37%. The rest is mostly ships countering each other, which a good game should keep. I'd aim for averages between 40 and 60%, not 50 in every cell.

**Don't read these as patch notes.** The Inferno never runs out of ammo here, and my pilots dodge poorly, so light fighters probably need much less help than this. The factors are rough too, since each version had few fights per round.

I could add this as a "Balanced" preset in the lab, with a strength slider per ship and one for the value of a crew seat, so you can compare it with 5.0. Want me to build that?

**Jurgen:** I thought crew sites was already valued more to make multicrew gameplay more valuable, can you check that?

*Work: read the 5.0 patch notes and what could be found of CIG's engineering documents, then compared multicrew ships with single-seaters under 5.0 values and under values with the 5.0 changes roughly undone.*

**Claude:** **You're right: 5.0 does favour multicrew ships, and I should have said so.** But as far as I can find, the bonus goes to the ship, not to the crew seats. My model also leaves out engineering, so "crew seats are worth too little" was too strong.

**What CIG did**

- **Tougher big ships:** the 5.0 notes say large ships should take longer to kill, "to keep them as a viable option for multi-crew gameplay" [1]. Armor on heavy hulls is now 4 times what it was, and on large ships 11.5 times [1]. That's already in my ship data.
- **Tougher turrets:** most have 3.9 times the health [1]. My model doesn't have this, because turrets can't be shot off.
- **Engineering, since 4.5:** CIG's design document promises that a working crew can push a ship past its 4.4 performance [2], through repairs, firefighting and power management. My model doesn't have this either: engineers sit idle, and solo pilots shift power for free.
- **Bonus per seat:** I found none in the parts of the 5.0 notes I could read.

**Did 5.0 make crews worth more?**

I ran multicrew ships against single-seaters with the same number of people on each side, once with 5.0 values and once with the changes roughly undone:

| Multicrew ships | Before 5.0 | 5.0 |
|---|---|---|
| Full crew | 27% | 41% |
| Smallest crew | 53% | 69% |

Both gained about 15 points. The ships got better, but filling the seats didn't pay off any more than before. Some full crews gained a lot, such as the Hammerhead (24% to 52%) and 890 Jump (25% to 65%). The Vanguard, Redeemer, Cutlass and Scorpius hardly changed. Each ship had only about 44 fights per setting, so the single-ship numbers are rough.

**So what still holds:** in my model, an extra gunner is worth less than an extra ship. Whether that's true in the game depends on how much a good engineer adds, and I have no numbers for that.

**I also got the Paladin wrong.** I said its pilot has no guns, but the pilot can fire the wing turrets forward when nobody is in those seats [3]. So its two-person version is too weak in the lab, and a solo version is missing.

I'd fix the Paladin and add engineers who repair armor and restore shields during a fight, with a slider for how much they do. That would show how good an engineer has to be before a full crew beats extra ships. Want me to build that?

**Jurgen:** Yes, can you fix it to represent the current state? Can you add a slider for the multicrew premium, the repair armor and restore shield?

*Work: checked what engineers can repair in flight, added the three sliders and the Paladin fix, confirmed that old fights replay exactly the same with the sliders at 0, retrained the Paladin pilot, recalculated its results, and tested twelve slider settings.*

**Claude:** The Paladin is fixed, and the lab has three new sliders under **Multicrew**. I updated the Fleet balance lab page and `FleetBalanceLab.zip`.

**The sliders**

- **Multicrew premium:** extra damage and toughness for each gunner or engineer beyond the pilot.
- **Armor and hull repair:** how much the first engineer patches per minute, even under fire.
- **Shield restore:** how much shield the first engineer puts back per minute, starting with the weakest side.

Engineers are crew without a gun, so ships like the Vanguard have none. Each further engineer adds less: four do twice the work of one.

**All three start at 0, because that's as close to 5.0 as I can get.** I found no fixed bonus per crew member. CIG's guide says hull can be patched in flight, but doesn't say so for armor, and it gives no repair speeds [4]. So engineering is still missing from the default results, and full crews may score too low.

**The Paladin**

Its pilot now fires the wing turrets forward when those seats are empty, and there's a solo version. I retrained its pilot and reran its fights:

| Paladin crew | Equal crews | One against one |
|---|---|---|
| 1 of 4 | 69% | 48% |
| 2 of 4 | 59% | 67% |
| 4 of 4 | 33% | 68% |

**How much does a seat need to add?**

I tested full crews with equal numbers of people on both sides:

| Setting | Against the same ship with its smallest crew | Against single-seaters |
|---|---|---|
| Patch 5.0 | 12% | 49% |
| Premium 25% | 17% | 68% |
| Premium 50% | 33% | 83% |
| Premium 75% | 53% | 87% |
| Repair 100% a minute | 18% | 54% |
| Shield restore 200% a minute | 21% | 58% |

- **Full crews already hold their own against single-seaters** on average (49%), but that comes from the biggest ships. The Corsair, Scorpius and Cutlass won none of these fights.
- **Engineers alone don't fix it,** even at very high repair rates.
- **A premium has a price:** at 75%, full crews match several short-crewed copies of the same ship, but they crush single-seaters. A better fix may be to make big ships weaker when flown short-handed.

These are rough numbers, with 8 fights or fewer per matchup.

The screensaver still hasn't been run on Windows. For GitHub, upload the new screensaver, the `source` folder and the contents of `FleetBalanceLab-readme.zip`. `TRANSCRIPT.md` doesn't cover today's changes yet.

---

# Part 2: all test results

## General rule changes

The same 150 equal-crew pairings under each rule, 6 fights per pairing. *One-sided*: one side wins more than 90%. *Off-even*: average distance from 50%, so 0 is perfectly even and 50 is always the same winner. *More hulls win*: how often the side with more ships wins.

| Rule | One-sided | Off-even | Undecided | One-sided, small ships only | One-sided, big against small | More hulls win |
|---|---|---|---|---|---|---|
| Now | 65% | 36.0 | 20% | 68% | 70% | 52% |
| Deflection half | 71% | 38.5 | 15% | 72% | 76% | 56% |
| No deflection | 73% | 40.0 | 12% | 74% | 79% | 60% |
| No missiles | 61% | 34.0 | 28% | 70% | 69% | 49% |
| Missiles half | 65% | 34.7 | 24% | 64% | 72% | 50% |
| Shield recharge half | 63% | 35.8 | 20% | 64% | 70% | 52% |
| Shield recharge x2 | 62% | 35.8 | 21% | 64% | 68% | 52% |
| All damage half | 47% | 26.3 | 45% | 53% | 45% | 53% |
| Idle crew +10% recharge each | 65% | 36.3 | 21% | 68% | 70% | 52% |
| Deflection+missiles half | 71% | 38.1 | 18% | 79% | 75% | 55% |

"Idle crew +10% recharge each" gave every crew member without a gun a 10% shield recharge bonus. It changed nothing measurable.

## Auto-balancer

Fourteen rounds. The factor is total strength: its square root is applied to damage and to toughness, so ×4 means twice the damage and twice the toughness. Win rates are equal-crew averages from a small sample of pairings, so they differ from the full matrix. The Paladin rows date from before its fix.

| | Before | After |
|---|---|---|
| Spread of the averages (points) | 26.5 | 10.1 |
| One-sided pairings | 68% | 43% |
| Average distance from 50% | 37.5 | 27.3 |
| Undecided fights | 20% | 37% |

| Ship and crew | Factor needed | Win rate before | Win rate after |
|---|---|---|---|
| Polaris 3/12 | ×0.03 | 95% | 35% |
| Perseus 3/6 | ×0.09 | 92% | 72% |
| Polaris 6/12 | ×0.09 | 90% | 65% |
| Galaxy 1/6 | ×0.12 | 82% | 53% |
| Idris-M 8/28 | ×0.14 | 81% | 55% |
| Ares Inferno | ×0.15 | 94% | 41% |
| Perseus 4/6 | ×0.15 | 82% | 60% |
| Corsair 1/4 | ×0.16 | 89% | 27% |
| Idris-P 9/28 | ×0.16 | 67% | 55% |
| Polaris 12/12 | ×0.18 | 82% | 48% |
| Idris-K 9/28 | ×0.18 | 59% | 41% |
| Centaurus Mk V 1/4 | ×0.20 | 75% | 49% |
| 600i Explorer 1/5 | ×0.27 | 97% | 34% |
| Andromeda 1/4 | ×0.27 | 83% | 48% |
| Ares Ion | ×0.28 | 71% | 51% |
| Perseus 6/6 | ×0.41 | 82% | 60% |
| M80 | ×0.55 | 51% | 72% |
| Redeemer 1/4 | ×0.60 | 81% | 61% |
| Vanguard Warden 1/2 | ×0.62 | 71% | 46% |
| Idris-M 28/28 | ×0.66 | 34% | 44% |
| Idris-K 28/28 | ×0.74 | 60% | 54% |
| Paladin 2/4 | ×0.79 | 54% | 52% |
| Idris-P 28/28 | ×0.86 | 38% | 40% |
| 890 Jump 5/8 | ×0.93 | 38% | 43% |
| 325a | ×0.96 | 44% | 54% |
| Centaurus Mk V 4/4 | ×1.09 | 76% | 59% |
| F7A Mk II | ×1.11 | 47% | 38% |
| Redeemer 2/4 | ×1.12 | 72% | 52% |
| Eclipse | ×1.20 | 70% | 65% |
| Hammerhead 3/8 | ×1.28 | 38% | 58% |
| 600i Explorer 3/5 | ×1.34 | 52% | 55% |
| Retaliator 3/7 | ×1.41 | 32% | 38% |
| Scorpius 1/2 | ×1.62 | 54% | 41% |
| Cutlass Black 1/3 | ×1.66 | 58% | 57% |
| Mercury Star Runner 1/5 | ×1.67 | 26% | 33% |
| Corsair 4/4 | ×1.70 | 21% | 31% |
| Hammerhead 5/8 | ×1.70 | 55% | 56% |
| 890 Jump 8/8 | ×1.77 | 25% | 47% |
| L-21 Wolf | ×1.84 | 49% | 56% |
| Buccaneer | ×1.89 | 53% | 49% |
| Redeemer 3/4 | ×1.98 | 20% | 49% |
| Vanguard Warden 2/2 | ×2.11 | 42% | 58% |
| Paladin 4/4 | ×2.32 | 28% | 67% |
| Hammerhead 7/8 | ×2.42 | 42% | 51% |
| Andromeda 4/4 | ×2.43 | 28% | 51% |
| Marauder | ×2.53 | 21% | 27% |
| Redeemer 4/4 | ×2.89 | 25% | 43% |
| 600i Explorer 5/5 | ×3.23 | 23% | 53% |
| Sabre | ×3.29 | 25% | 57% |
| Hammerhead 8/8 | ×3.45 | 24% | 46% |
| Gladius | ×3.60 | 35% | 52% |
| Arrow | ×3.77 | 10% | 38% |
| Galaxy 6/6 | ×3.78 | 27% | 40% |
| Scorpius 2/2 | ×4.55 | 8% | 51% |
| Cutlass Black 2/3 | ×4.98 | 16% | 51% |
| Retaliator 7/7 | ×5.89 | 44% | 55% |
| Mercury Star Runner 3/5 | ×11.64 | 16% | 53% |
| Cutlass Black 3/3 | ×12.19 | 3% | 53% |
| Mercury Star Runner 5/5 | ×22.88 | 0% | 61% |

## Before and after patch 5.0

Multicrew ships against 11 single-seaters, equal numbers of people, 44 fights per ship and setting. Undecided fights count as half a win. "Before" undoes the published 5.0 changes per size class and is an approximation.

| Ship | Full crew, before | Full crew, 5.0 | Smallest crew, before | Smallest crew, 5.0 |
|---|---|---|---|---|
| Scorpius | 0% | 0% | 9% | 27% |
| Vanguard Warden | 25% | 23% | 58% | 68% |
| Cutlass Black | 0% | 0% | 28% | 34% |
| Redeemer | 31% | 27% | 45% | 53% |
| Perseus | 69% | 77% | 76% | 81% |
| Hammerhead | 24% | 52% | 40% | 61% |
| Polaris | 45% | 73% | 86% | 93% |
| Mercury Star Runner | 0% | 9% | 25% | 50% |
| Corsair | 5% | 23% | 70% | 89% |
| Andromeda | 9% | 26% | 56% | 82% |
| Paladin (before its fix) | 14% | 39% | 36% | 68% |
| Centaurus Mk V | 28% | 52% | 49% | 78% |
| 600i Explorer | 9% | 33% | 45% | 77% |
| Galaxy | 19% | 47% | 69% | 91% |
| 890 Jump | 25% | 65% | 47% | 73% |
| Idris-P | 70% | 75% | 82% | 85% |
| Idris-M | 64% | 77% | 81% | 88% |
| Idris-K | 68% | 75% | 78% | 86% |
| Retaliator | 8% | 5% | 24% | 24% |
| **All** | **27%** | **41%** | **53%** | **69%** |

## What a crew seat has to add

Full crews, equal numbers of people on both sides. "Against its smallest crew" is one or more full ships against several copies of the same ship with the fewest crew (8 fights per ship). "Against single-seaters" uses 3 or 4 fighters per ship and 3 fights each. *With engineers* are ships that have crew without a gun.

| Setting | Against its smallest crew | with engineers | without | Against single-seaters | with engineers | without |
|---|---|---|---|---|---|---|
| Patch 5.0 | 12% | 15% | 3% | 49% | 60% | 17% |
| Premium 10% | 13% | 18% | 0% | 58% | 67% | 34% |
| Premium 25% | 17% | 20% | 10% | 68% | 75% | 47% |
| Premium 50% | 33% | 31% | 40% | 83% | 85% | 78% |
| Premium 75% | 53% | 43% | 80% | 87% | 88% | 83% |
| Repair 50% a minute | 16% | 21% | 3% | 54% | 67% | 17% |
| Repair 100% a minute | 18% | 23% | 3% | 54% | 68% | 17% |
| Repair 200% a minute | 22% | 29% | 3% | 55% | 69% | 17% |
| Shield 100% a minute | 16% | 21% | 3% | 54% | 67% | 17% |
| Shield 200% a minute | 21% | 27% | 3% | 58% | 72% | 17% |
| Shield 400% a minute | 23% | 31% | 3% | 61% | 77% | 17% |
| Premium 25%, repair 50%, shield 100% | 32% | 40% | 10% | 74% | 84% | 47% |

Per ship, against its own smallest crew / against single-seaters:

| Ship | Patch 5.0 | Premium 25% | Premium 50% | Premium 75% | Repair 100% | Shield 200% |
|---|---|---|---|---|---|---|
| Scorpius | 13 / 0 | 25 / 22 | 50 / 33 | 100 / 44 | 13 / 0 | 13 / 0 |
| Vanguard Warden | 0 / 25 | 0 / 42 | 0 / 83 | 25 / 83 | 0 / 25 | 0 / 25 |
| Cutlass Black | 0 / 0 | 13 / 0 | 50 / 0 | 63 / 11 | 0 / 0 | 0 / 0 |
| Redeemer | 0 / 25 | 25 / 67 | 100 / 100 | 100 / 100 | 0 / 25 | 0 / 25 |
| Perseus | 0 / 100 | 6 / 100 | 38 / 100 | 50 / 100 | 50 / 100 | 31 / 100 |
| Hammerhead | 44 / 75 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 92 | 50 / 92 |
| Polaris | 0 / 94 | 0 / 100 | 13 / 100 | 0 / 100 | 0 / 94 | 0 / 89 |
| Mercury Star Runner | 0 / 13 | 6 / 25 | 38 / 67 | 50 / 83 | 0 / 21 | 44 / 38 |
| Corsair | 0 / 0 | 0 / 39 | 0 / 72 | 75 / 89 | 0 / 0 | 0 / 0 |
| Andromeda | 0 / 29 | 0 / 83 | 0 / 100 | 100 / 100 | 0 / 54 | 0 / 92 |
| Paladin | 0 / 33 | 0 / 67 | 50 / 100 | 100 / 100 | 0 / 33 | 0 / 33 |
| Centaurus Mk V | 0 / 75 | 0 / 100 | 19 / 100 | 50 / 100 | 19 / 100 | 50 / 100 |
| 600i Explorer | 0 / 17 | 0 / 22 | 19 / 89 | 44 / 94 | 0 / 33 | 0 / 33 |
| Galaxy | 0 / 75 | 0 / 100 | 0 / 100 | 0 / 100 | 6 / 88 | 6 / 88 |
| 890 Jump | 50 / 67 | 50 / 94 | 50 / 100 | 50 / 100 | 50 / 67 | 50 / 78 |
| Idris-P | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 100 |
| Idris-M | 38 / 83 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 83 | 50 / 83 |
| Idris-K | 31 / 100 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 100 | 50 / 100 |
| Retaliator | 0 / 11 | 0 / 22 | 0 / 33 | 0 / 44 | 0 / 17 | 0 / 17 |

A 50 against its own smallest crew often means that neither side could finish the other, especially for the Idris, 890 Jump and Hammerhead.

---

# Part 3: how the tests were done

- **Engine:** the same `sim.js` as the lab, with trained pilots, four-minute fights and the speed cap on. Sides swapped every other fight. An undecided fight counts as half a win.
- **Equal crews:** the smallest line-up that puts about the same number of people on both sides, up to 12 ships.
- **The sliders:** the premium multiplies rate of fire, missile damage, shields, recharge, armor and hull by 1 + premium × (gunners + √engineers). Repair and restore are shares of the ship's maximum per minute × √engineers. The square root is an assumption: it stops the 19 spare crew of an Idris from being worth 19 times one engineer.
- **Rerun the last test:** `node crew-value.js` in the `source` folder, about 15 minutes.

**What limits these results**

- Few fights per matchup, so single ships can be off by 15 points or more. The averages are steadier.
- AI pilots dodge less well than people, so light fighters probably need less help than the auto-balancer says.
- Ballistic ammunition never runs out, which flatters the Ares Inferno.
- No component damage, fires, turret loss or real engineering work, which are the things a crew handles in the game.
- Everyone flies stock weapons.

# Sources

1. [Star Citizen Alpha 5.0.0 patch notes, Star Citizen Wiki](https://starcitizen.tools/Update:Star_Citizen_Alpha_5.0.0)
2. [Alpha 4.5.0 engineering design document, Spectrum](https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-4-5-0-engineering-design-doc/8487232) (read as a search excerpt; the full page could not be opened)
3. [Q&A: Anvil Paladin, Star Citizen Wiki](https://starcitizen.tools/Comm-Link:Q%26A_-_Anvil_Paladin)
4. [Engineering Gameplay Guide, Star Citizen Wiki API](https://api.star-citizen.wiki/comm-links/20935)

Ship values: [Star Citizen Wiki API](https://api.star-citizen.wiki/), patch 5.0.0. Unofficial fan project, not affiliated with Cloud Imperium Games.
