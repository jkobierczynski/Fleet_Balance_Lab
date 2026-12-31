# Fleet Balance Lab: transcript of the making and calibration

Written on 30 December 2026. The work was done on 28 and 29 December 2026.

**What is in here**

- [Part 1: the conversation](#part-1-the-conversation). All 37 messages from Jurgen and the replies from Claude, in order and in their original words.
- [Part 2: the calibration log](#part-2-the-calibration-log). What changed in the model at each step, why, and what it did to the results.
- [Part 3: the model as it stands](#part-3-the-model-as-it-stands). Current settings, assumptions and known gaps.

**How to read it**

- Lines starting with *Work* summarise what happened between messages: lookups, code, test runs. The commands and code themselves are left out, because they run to thousands of lines. The current code is in the `source` folder.
- Typing errors in the messages are left as they were.
- Early answers contain numbers and conclusions that were later corrected. They are kept as they were given. Part 2 shows which ones changed.

---

# Part 1: the conversation

## 1. The idea

**Jurgen:** I am thinking about Star Citizen ship ship combat balancing. What if we build a sandbox to test combat balancing, just to test if balancing is right. Lets make it a screensaver.

**Claude:** I'll build this as a self-running fleet-combat simulator. It will double as a real screensaver and keep score, so the win rates show you what's out of balance. First I'm pulling current ship numbers so it isn't running on made-up stats.

*Work: found live patch 5.0.0 data in the Star Citizen Wiki API and pulled a cross-section of ships from light fighter to capital. Sabre, Redeemer, Perseus and Polaris first came back as old 4.10 copies and were fetched again.*

**Jurgen:** Make it a 3d screen saver with trajectories, vectors

**Claude:** Good call. 3D with trajectories and vectors suits this, and I'll build it that way. Two last data lookups for the Polaris gun list, then I'll write the engine.

**Jurgen:** Avenger One was complaining about master modes a limiting factor where lighter ships had an edge, it would be cool if we can prove it!

*Work: wrote the combat engine, fixed the order of hit detection, searched for the best speed and range for each pilot, wrote the 3D page, ran the speed cap experiment and the first win matrix, checked how robust the result was, and built the Windows screensaver.*

**Claude:** I built the 3D screensaver with a balance lab behind it, and used it to test the Master Modes claim. The simulation partly supports the claim, but it isn't proof. It runs in the browser, and `FleetBalanceLab.zip` has the Windows version.

**Does the speed cap favour light ships?**

I ran duels with the Arrow, Gladius and Buccaneer against the Sabre, F7A, Warden, Cutlass and Redeemer. The table shows how often the light ship won.

| Rules | Cap on | Cap off |
|---|---|---|
| Roughly pre-5.0, all weapons | 23% | 12% |
| Roughly pre-5.0, guns only | 29% | 23% |
| 5.0, all weapons | 15% | 11% |
| 5.0, guns only | 21% | 20% |

- **Before 5.0:** the cap clearly helped light ships. With guns only, they beat the Sabre 63% of the time with it and 46% without.
- **In 5.0:** the effect is small, and with guns alone it's gone.
- **Overall:** the cap never gave light ships the edge across the board. They almost never beat the F7A, Warden or Redeemer either way.

I couldn't find Avenger One's argument in writing, so I tested it as you described it.

**Other balance findings, with equal crew on both sides**

- **Strongest and weakest:** the Perseus comes out on top, winning 85% on average. The Cutlass Black is last at about 0%, partly because it counts as three crew.
- **F7A:** it beats almost everything below capital size.
- **Shields:** they stay up for 75% of the time a ship is dying. CIG's stated goal is about two-thirds.

**What the results rest on**

- **Real data:** ship and most gun stats are live 5.0.0 values from the Star Citizen Wiki API.
- **My assumptions:** these include how deflection fades, when a ship counts as disabled, shield recharge delay and missile health. The pre-5.0 rules are approximate, and the pilots are AI. The lab lists the main assumptions, and sliders let you change most of them.

**Installing the screensaver**

1. Unzip it and put `FleetBalanceLab.scr` in a permanent folder.
2. Right-click it and choose Install. "Settings" in the Windows dialog opens the lab.

I tested the page and its full-screen mode in Chrome on Linux, but I couldn't run the `.scr` on Windows, so tell me if it misbehaves. It isn't code-signed, so SmartScreen will probably warn you. The source is in the zip.

## 2. Crews, score tables and controls

**Jurgen:** Use variations of crew in the multiple person ships like Vanguard, Cutlass. Keep score tables. make it for the user possible to scroll around the action with a mouse. exit with any key.

*Work: added short-crew versions, where a turret without a gunner stays silent, saved score tables, the mouse camera and key exit, and ran the crew experiment.*

**Claude:** All four changes are in, and I've updated both the lab page and `FleetBalanceLab.zip`. Replace your old `.scr` with the new one.

**What's new**

- **Crew sizes:** the Vanguard flies with 1 or 2 people, the Cutlass with 1 to 3 and the Redeemer with 1 to 4. The Perseus, Hammerhead and Polaris also get short-handed versions. A turret with no gunner doesn't fire. Labels show the crew, such as "Cutlass Black 1/3".
- **Score tables:** each fight that plays to the end adds wins, losses, kills, ships lost and damage for every ship and crew size. The top of the table shows on screen, and the lab has the full sortable version plus the latest fights. Scores are saved between sessions, with a separate table for each set of balance settings.
- **Mouse:** move to look around, scroll to zoom, and click to follow the next ship. The automatic camera returns after 20 seconds without mouse input.
- **Exit:** any key closes it, and the mouse no longer does. View switches for vectors, trails and grid are now in the lab.

**What crew size does to balance**

The first column is the average win rate against the other ships when both sides bring the same number of people. The second is a duel against the same ship with a full crew.

| Ship | Crew | Equal people | Against full crew |
|---|---|---|---|
| Vanguard Warden | 1 | 85% | 14% |
| | 2 | 52% | even |
| Cutlass Black | 1 | 13% | 2% |
| | 2 | 8% | about even |
| | 3 | 0% | even |
| Redeemer | 1 | 67% | 0% |
| | 4 | 56% | even |

- **Gunners win duels, but extra ships usually win fights.** Two solo Wardens do much better than one with a gunner, because each ship brings its own shields and armor.
- **The third Cutlass seat adds nothing here,** because it has no gun. A new slider lets you give spare crew a shield recharge bonus.
- **The speed cap matters most against a solo Cutlass:** light fighters beat it 89% of the time with the cap and 63% without.

Which seat fires which gun is my reading of the ship data, so tell me if one looks wrong. Mouse control, key exit and saved scores all worked in Chrome on Linux, but I still haven't been able to run the `.scr` on Windows.

**Jurgen:** I want just the Escape to end the screensaver, and total matrix comparison of all ships behind a key

*Work: ran every pairing that had no result yet and added the full matrix screen.*

**Claude:** Only Escape ends the screensaver now, and **M** opens the full matrix. I've updated the lab page and `FleetBalanceLab.zip`, so replace your old `.scr` with the new one.

**Full matrix**

- **Coverage:** it compares all 12 ships in every crew size I simulate, which makes 25 versions against each other. Both sides bring about the same number of people.
- **Reading it:** each cell is how often the ship on the left wins. Point at a cell to see the exact line-up, such as "1 Cutlass Black (2 of 3 crew) against 2 Sabre", and how many fights it's based on.
- **Live numbers:** it keeps filling in as background fights finish, and it follows your slider settings. Press M again to close it.

**Other keys:** since they no longer exit, these now work in the screensaver too:

- **V, T, P, G:** vectors, trails, predicted path and grid
- **C:** next camera
- **N:** next fight

**What stands out in the matrix**

- **Best value per person:** the Polaris with only 3 of its 12 crew averages 95%.
- **Best of the smaller ships:** the solo Vanguard Warden averages 76% and beats every fighter at least 98% of the time.
- **Torpedo counter:** the Eclipse loses to nearly every smaller ship, but beats the Perseus at any crew size and a fully crewed Polaris almost every time.
- **Hammerhead against Hammerhead:** always a draw, because their guns can't get through each other's armor.

These averages cover all 24 opponents, so they differ from the lab's crew section, which only compares against fully crewed ships. Most cells rest on 48 to 60 fights, so treat gaps of 10 to 15 points as noise.

In Chrome on Linux, other keys and the mouse left it running and Escape closed it. I still can't run the `.scr` on Windows itself, so check Escape there first. If it ever sticks, Ctrl+Alt+Del gets you out.

## 3. Questioning the physics

**Jurgen:** What determinates the hitzone? The size of the ship?

**Claude:** Yes, it's set by the ship's length, width and height. Each ship's hitzone is one smooth egg shape (an ellipsoid) stretched to those dimensions, not the actual hull outline.

| Ship | Hitzone (length × width × height) | Area seen from the front |
|---|---|---|
| Gladius | 20 × 15 × 6 m | about 70 m² |
| Hammerhead | 115 × 60 × 18 m | about 840 m² |

- **Direction matters:** the hitzone turns with the ship, so a fighter is a small target nose-on and a much bigger one from above.
- **Shields:** they use the same shape as the hull. On the Perseus, Hammerhead and Polaris, the side that gets hit also decides which of the four shield faces takes the damage.
- **Missiles:** they go off when they pass close enough, from about 12 m for a Gladius up to 44 m for the largest ships.
- **No weak spots:** engines, turrets and cockpits can't be hit separately. All hull damage goes into one pool.

**What this means for the results**

- **Winged fighters are too easy to hit from the front.** The egg shape fills in the empty space above and below the wings. That probably hurts light fighters most, because they rely on not being hit.
- **Two lengths are wrong, and that's my mistake.** I used 38 m for the Vanguard Warden and 166 m for the Polaris, but the ship data says 48 m and 181 m. Both are a bit too hard to hit, so their win rates may be slightly flattering. Several widths and heights are also my estimates, because I only pulled the lengths for those ships.
- **Distant ships look bigger than they are.** I enlarge them on screen so you can see them, so a shot can seem to pass through a ship and still be a correct miss.

The fix would be to correct the sizes and give each ship a separate body, wings and engine pods to hit, then rerun all the matchups. The light fighter and Warden numbers could shift noticeably.

Want me to make that change and rerun the matrix?

**Jurgen:** Different types of shields are correctly counted in?

**Claude:** Partly. Each ship has its own stock shield from the 5.0 data, but the finer differences between shield models aren't in there.

**Counted correctly**

- **Strength and recharge:** I compared all 12 ships with the 5.0 values I pulled, and they match. A Buccaneer has 2,527 shield points, a Gladius 7,414 and a Polaris 1.94 million.
- **Bubble or four faces:** the smaller ships have one shield all around. The Perseus, Hammerhead and Polaris have four separate faces, so one side can fail while the others hold.
- **Energy against ballistic:** patch 5.0 gives all shields the same resistance ranges, and up to 80% soaking of ballistic fire. Both weaken as the shield drains, and the ballistic damage that isn't soaked goes on to the armor.

**Simplified or guessed**

- **Recharge delay:** every ship waits 4 seconds after a hit, or about 7 after a shield drops. That's my guess, not game data. 5.0 made both delays longer, so this could matter, especially for ships that rely on breaking off to recharge.
- **Four-face split:** I divide strength and recharge equally over the faces. Pilots can't shift strength to the side under fire.

**Not in there**

- **Swapping shields:** you can't fit a military, stealth, industrial or civilian model. Everyone flies the stock one.
- **Separate generators:** a ship with several is treated as having one combined shield, so you can't knock out just one.
- **Power and distortion:** there are no power settings, and no distortion weapons.

The totals are sound for stock ships, but the recharge delay is the weak spot. I'd look up the real delay for each shield and put it in with the hitzone fix, so the matchups only need one rerun. After that, a shield picker would let you test a stealth Sabre against a military one.

Want me to fix the delays and hitzones together, then rerun the matrix?

**Jurgen:** Are axial and rotational maximum accelerations and maximum speeds applied?

*Work: logged peak speed, acceleration and turn rate in the running simulation for all 12 ships.*

**Claude:** Mostly yes. I ran test fights for all 12 ships, logged the peaks and compared them with the ship data.

| Ship | Boost speed: data / reached | Forward thrust: data / reached | Turn rate: pitch, yaw / reached |
|---|---|---|---|
| Gladius | 520 / 519 m/s | 9.8 / 12.2 g | 68, 52 / 60 °/s |
| Arrow | 515 / 514 m/s | 15.2 / 18.9 g | 75, 57 / 66 °/s |
| Warden | 458 / 455 m/s | 9.9 / 12.4 g | 44, 38 / 41 °/s |
| Hammerhead | 340 / 168 m/s | 5.6 / 5.4 g | 20, 20 / 20 °/s |

**Applied from real data**

- **Top speed:** the combat speed limit, boost speed and overall maximum all hold. After boosting, a ship slows down gradually, so it can be above its combat limit for a moment.
- **Main engine thrust:** each ship uses its own figure.
- **Turn rate:** it never goes above the ship's limit.

**Guessed or simplified**

- **Boost thrust:** the extra 25% is my number, which is why the fighters exceed the data. The three largest ships never boost.
- **Sideways, up, down and braking thrust:** I use 55% of the main engine for smaller ships and 20% for the three largest. The game has separate values per direction.
- **Pitch and yaw:** they're averaged into one turn rate, so pulling up is no faster than turning flat. The higher boosted turn rates aren't used.
- **Roll:** the roll rate isn't applied.
- **Rotational acceleration:** the data I pulled doesn't include it, so I use a short ramp-up: about 0.15 seconds for smaller ships and 1 second for the largest.

**Missing**

- **Turret turning speed:** turrets point at a target instantly. That favours turret ships against fast light fighters, which should be able to outrun a gunner's aim.

The turret gap and the sideways thrust guess matter most for your Master Modes question, because dodging is how light fighters survive. I'd treat the light fighter results as provisional until those are fixed.

I'd do one physics pass covering turret speed, thrust per direction, separate pitch, yaw and roll, shield delays and hitzones. Then I'd redo the tactics search and rerun everything, using real values wherever I can find them.

Want me to go ahead with that full pass?

**Jurgen:** The ships have balancing in form of capacitors, that means they can recharge their shields, weapons, engines based on their balance. Is that counted in?

**Claude:** Only partly. Weapons and boost have their own energy stores that drain and refill, but there's no power balancing between shields, weapons and engines.

**Counted in**

- **Weapon energy:** a gun fires at its full rate for a while, then has to pause and recharge. A Panther repeater lasts about 12 seconds of constant fire, then rests for about 3. Over time that roughly matches the sustained damage in the ship data.
- **Boost energy:** boosting drains a store that refills slowly. The store size and refill rate are the Gladius values, which I applied to every ship. How fast it drains is my guess.
- **Shield recharge:** each ship recharges at its own rate from the data, but that rate never changes.

**Missing**

- **Power choices:** a pilot can't move power to shields when hurt, to weapons for a kill or to engines to escape.
- **The trade-off:** every ship gets its listed shield recharge, weapon energy and thrust all at once. In the game they compete. The Gladius data lists 16 power segments generated against 24.1 used in its shields setup, which suggests it can't run everything at full.

**Why it matters**

- **Fights could swing more:** a ship breaking off could put everything into shields and engines, then come back fresh.
- **Light fighters could gain or lose:** more engine power helps them dodge, but they'd give up damage or shields for it.
- **It touches the Master Modes result:** escaping to recharge works very differently with and without the speed cap.

I'd use each ship's real power output and let the AI pilots shift power as they fight: weapons when attacking, shields when hurt, engines when escaping. A fixed-balance setting in the lab would show how much good power management is worth. First I'd need to look up how much each power step changes recharge and thrust in 5.0. Anything I can't find would be a labelled slider.

This belongs in the same physics pass as the hitzones, shield delays, turret speed and thrust per direction, because each of them changes the win rates. Until that's done, treat the current win rates as a first draft.

Shall I build the full pass with power balancing included, then rerun everything?

**Jurgen:** yes

## 4. The physics rebuild and coupled flight

**Claude:** Starting the full pass. First, the real numbers: shield delays, power allocation, turret speeds, thrust per direction and missing dimensions.

*Work: rewrote the physics with real shield delays, power, thrust, sizes and hit boxes. A new tactics search and a full rerun were running when the next three messages came in.*

**Jurgen:** It is so weird that the Vanguard always wins against the Arrow. The Vanguard cannot turn around fast enough to hit the Arrow accurately, and the Arrow is also a very small ship, so to compensate the Vanguard has to get close, but he cannot turn fast enough to compensate for the faster acceleration of the Arrow.

**Jurgen:** Typical you shoot in the direction you are flying, you know that?

**Jurgen:** There is off course decoupled flying

**Claude:** You're right on both points, and the second one exposes a real flaw. My pilots fly fully decoupled all the time: nose on the target while drifting any way they like. That hands a slow-turning Vanguard a skill it shouldn't get for free. The Arrow also never tries to stay out of the Vanguard's nose, which is its whole advantage.

I'm stopping the rerun and changing the pilots first: coupled flying as the norm with decoupled moments, agile ships working their way behind slower ones, and worse aim when a ship has to track near its turn limit.

*Work: stopped the rerun, added coupled flight, tail chasing, tracking error and delayed anticipation of thrust, measured the Vanguard's accuracy, repeated the tactics search and reran about 44,000 fights.*

**Claude:** The physics are rebuilt, and I reran everything, about 44,000 fights. The lab page and `FleetBalanceLab.zip` are updated, so replace your old `.scr`.

**You were right about the Arrow**

My pilots always flew decoupled, and the Arrow was even drifting backwards in the Vanguard's sights. Now they fly coupled most of the time, and agile ships try to get behind slower ones. Aim also gets worse when a ship has to track near its turn limit.

**The Arrow still loses every duel, but now you can see why.** It needs about 100 seconds of fire to kill a solo Vanguard, while the Vanguard needs about 30. It comes down to dodging:

| Vanguard shots that hit | Light fighters win |
|---|---|
| 9.4% (what the simulation gives) | 0% |
| 5.6% | 29% |
| 4.5% | 60% |
| 3% | 77% |

A good Arrow pilot could plausibly halve those hits. My AI can't, so don't read the 0% as proof.

**A correction on Master Modes**

I told you the speed cap clearly helped light ships before 5.0. **That doesn't hold up with realistic pilots.** The cap now gives them only about 2 to 6 points under any rules: 23% wins with it and 18% without in 5.0. With guns only in 5.0, there's no clear difference.

**What's now modelled**

- **Power:** ships split their real power output between shields, weapons and engines, and pilots shift it as they fight. Doing that well wins the Vanguard 64% of duels against an identical ship that doesn't. For most other ships the gain is too small to be sure of.
- **Shields:** recharge delays now come from each stock shield, about 5 to 10 seconds after a hit. The Polaris borrows the Hammerhead's.
- **Movement:** braking, pitch, yaw, roll and boost time use real values. Turrets now have to turn.
- **Hitzones:** each ship has a separate body and wings at its real size. The Buccaneer was far too wide before.

**Other changes in the results**

- Light fighters are now even with the Sabre (49%).
- The F7A beats every other fighter at least 90% of the time.

Some values are still my guesses: sideways thrust, crewed turret speed, how strongly power affects weapons and boost, and how much aim suffers. The lab lists them, and sliders cover several. I still haven't been able to run the `.scr` on Windows.

You know how these fights feel, so what share of shots does a good Vanguard pilot really land on an Arrow? That number would settle this matchup better than anything I can look up.

## 5. The tier list

**Jurgen:** Here are the top ships that hold up:

**Claude:** Your message stops at the colon, so the list didn't come through. Could you paste it again? If it was a screenshot, attach that.

Here's what holds up best in the simulation, so you can compare. It's the average win rate against the other ships when both sides bring about the same number of people:

| Ship | Crew | Average win rate |
|---|---|---|
| Polaris | 3 of 12 | 93% |
| Polaris | 12 of 12 | 87% |
| Perseus | 6 of 6 | 83% |
| F7A Mk II | 1 | 82% |
| Vanguard Warden | 1 of 2 | 82% |
| Redeemer | 1 of 4 | 68% |

Among the light fighters, the Gladius does best at 50%, ahead of the Buccaneer (35%) and the Arrow (30%).

When you send your list, tell me two things:

- **Where it's from:** your own fights, your org, or a video or tier list.
- **What "hold up" means:** winning duels, surviving longest, or being worth it in a group.

Where your list and mine disagree is the useful part, because that shows where my pilots or assumptions are probably off. If it includes ships I don't have yet, I can add them from the same 5.0 data.

**Jurgen:** M80, Scorpius, 325a, Wolf, Gladius = S Top tier

*[Screenshot attached: a fighter tier list]*

**Claude:** That gives me something solid to test against. The Gladius is already in the lab, so I'll add the other four from the same 5.0 data and see whether the simulation agrees with this tier list.

*Work: added the L-21 Wolf, 325a, M80 and Scorpius and started their fights.*

**Jurgen:** Blade, Pitbull, SkyLark, Meteor, Buccaneer, Basher, Arrow, 85X, Fury, F7A Hornet mk2= A tier

**Jurgen:** M60, F8C Lightning, Hurricane, Sabre Comet, Hawk, Banu Defender, Guardian, Avenger, Sabre = B tier

**Claude:** Got the A and B tiers too, thanks. With three tiers I can do a proper check of the whole simulation, so I'm pulling those ships as well.

*Work: added 15 more fighters, ran every fighter against every other one on one, and compared the ranking with the tiers.*

**Claude:** I added 19 new ships from your S, A and B tiers and ran every fighter against every other, one on one. **The simulation puts your tiers in the same order, but it disagrees on many individual ships.**

| Tier | Average duel wins (full crews) |
|---|---|
| S | 62% |
| A | 50% |
| B | 41% |

The match is fair among light fighters (correlation about 0.6) and weak across all of them (about 0.3).

**Where we agree**

- **M80 (S):** first of all the fighters, winning 88%.
- **L-21 Wolf (S):** the best S-tier light fighter at 79%, and the only ship that reliably beats the M80.
- **Blade and Skylark (A):** both strong, at 85% and 78%.
- **M60, Avenger and Hawk (B):** at the bottom.

**Where we disagree**

| Ship | Your tier | Simulation | Likely reason |
|---|---|---|---|
| 325a | S | 31% | Fast but fragile, and my pilots don't use speed to pick their fights |
| Gladius | S | 44% | Relies on dodging |
| Arrow, Buccaneer | A | 20%, 22% | Same |
| F8C, Guardian, Hurricane with gunner | B | 76 to 78% | Tough and hard-hitting, which suits simple pilots |

So my AI still overrates armor and firepower, and underrates speed and evasion. Your Vanguard and Arrow example pointed at the same problem.

**Before you rely on it**

- **M80:** the ship data gives a length of 11.5 m, which looks wrong, so I used 31.9 m from a to-scale comparison.
- **85X:** its armor, thrust and power are my estimates, because I couldn't find them.
- **Avenger:** I used the Titan. Tell me if you meant another version.
- **B tier:** your picture shows ten ships but you named nine, so one is missing.

The ladder is in the lab, all the new ships can fight in the screensaver, and both the page and `FleetBalanceLab.zip` are updated. I still can't run the `.scr` on Windows.

The next step would be teaching the pilots to use speed: fast ships make a pass, get out of range, recharge and come back. If that lifts the 325a and Gladius without me touching their stats, it's a good sign the model is right. Want me to build that? You can send the C and D tiers too, and I'll test them in the same run.

## 6. The unkillable Redeemer

**Jurgen:** Is the Redeemer correct balanced in shields?

**Claude:** Good one to question: the Redeemer has the same shield strength as the Vanguard in my model, but only a third of its recharge. I'm checking that against the live data again.

**Jurgen:** It was unkillable

*[Screenshot attached: the fight, with the Redeemer's shield empty and its armor barely touched]*

*Work: checked the shield data again, looked up the deflection rule in the patch notes and in an Alpha 5.0 armor calculator, then reran the fight with deflection off and with other shield setups.*

**Claude:** **Yes, the Redeemer's shields match the 5.0 data, but they aren't why it was unkillable. Its armor is.** In your screenshot the shield is already empty, while the armor is barely touched.

**What happened in your fight**

The Wolf does about 150 damage per shot, and the Redeemer's armor ignores ballistic hits below 190. In 30 reruns, practically every Wolf hit bounced off. The Redeemer won 29, took about 190 seconds on average and kept 92% of its armor. With deflection switched off, the Wolves won all 30 in about 17 seconds.

**Is that realistic?**

- **The rule is real:** an Alpha 5.0 armor calculator says weaker shots are deflected and do no damage while the armor is intact. It also warns that the rule comes from patch notes and hasn't been measured in game.
- **What isn't known:** how fast that protection fades as armor wears down, or whether deflected shots still wear it down. I assume they don't, which makes the Redeemer as tough as possible against small guns.

**It's only unkillable for small guns.** No gun on the Wolf, Gladius, Arrow, Buccaneer, Sabre or Scorpius gets through intact Redeemer armor, so they need missiles. Four F7As beat it every time in about 18 seconds, and two Vanguards in about 30.

**The shield numbers**

- **In the lab:** 20,276 strength and 1,738 recharge per second, the same as the 5.0 data.
- **The odd part:** a wiki page from the previous patch lists six shield generators, but the strength only adds up to two. That fits a rule players reported in 4.5: only two can be active at once. The recharge is a third of what two should give, and I can't explain that.
- **Does it matter?** Tripling the recharge changed nothing. Counting all six made it much tougher only against four Sabres, where it went from winning 5 of 24 fights to 13.

I'd make two changes: show "shots bouncing off" on screen, and have pilots break off when their guns can't get through. I'd also add a slider for how much deflected shots wear down armor. Want me to add those?

If you've fought a Redeemer in a light fighter in 5.0, did its armor bar move at all? That would settle the biggest unknown here.

## 7. Reading the matrix, and one against one

**Jurgen:** How can you explain that vanguard with 2 persons on board wins 100% times against 2 gladius fighters while a single person vanguard very little chance against a single gladius?

**Claude:** That's the reverse of what I'd expect the lab to show, so I'm checking the stored results and rerunning both fights before explaining anything.

The lab shows the opposite, so I think the table got read the wrong way round. That's easy to do: **the matrix shows how often the ship on the left wins.** On the Gladius row, 0 under "Vanguard Warden 1/2" means the *Gladius* never wins, and 83 under "2/2" means *two Gladius* win 83% of the time.

I reran the fights, 100 each, to be sure:

| Fight | Vanguard wins |
|---|---|
| 1 person against 1 Gladius | 98% |
| 2 people against 1 Gladius | 100% |
| 2 people against 2 Gladius | 15% |
| 1 person against 2 Gladius | 2% |

**Why the result flips with a second Gladius**

- **One Gladius loses the race.** The Vanguard has far more shield, armor and hull. It lands only about 11% of its shots, but it hits hard enough to win in about 33 seconds.
- **Two double the damage, but the Vanguard can only point its nose at one.** While it chases the first, the other shoots freely. It has to win two fights in a row on one set of shields.
- **The gunner helps, but not enough.** The second seat adds two small guns, which lifts the Vanguard from 2% to 15%. A whole second ship brings its own guns, shields and hull.

That's why the matrix makes the two-person Vanguard look weaker: it compares equal numbers of people. One person faces one Gladius, but two people face two.

If you saw 100% somewhere other than the matrix, tell me where. The score table on the main screen, for example, only counts the few fights you've watched, so two wins out of two already looks like "always".

I could make the matrix harder to misread by writing the full sentence in each cell's hint, such as "2 Gladius beat 1 Vanguard with 2 crew: 83%", and marking the left side as the winner. Want me to change that?

**Jurgen:** *[Screenshot of the matrix, without text]*

**Claude:** This shows the two cells you're comparing, one above the other in the Gladius column:

| Row | The fight behind it | Vanguard wins |
|---|---|---|
| Vanguard Warden 1/2 | 1 Vanguard against **1** Gladius | 100% |
| Vanguard Warden 2/2 (your highlighted cell) | 1 Vanguard against **2** Gladius | 20% |

So it's the solo Vanguard that wins every time, and the two-person one that struggles. **The gunner doesn't make the Vanguard worse. The second person brings a second enemy.** The matrix puts equal numbers of people on both sides, so two people in one Vanguard face two Gladius.

Against the same opponents, the gunner always helps:

| Opponent | Solo Vanguard | With gunner |
|---|---|---|
| 1 Gladius | 98% | 100% |
| 2 Gladius | 2% | 15% |

The 15% here and the 20% in your screenshot are the same fight. The gap is normal variation between runs.

The same thing happens in your Redeemer rows: its average falls from 61% with one person to 33% with four, because each extra person adds another enemy. What the matrix really says is that **a second person is usually worth more in their own ship than in a turret seat.**

It answers a fair question, but it hides the enemy count until you point at a cell. I'd add a switch at the top:

- **Same number of people:** what you see now.
- **Same number of ships:** always one against one, where a full crew should look as strong as it is.

I'd also show the line-up in small text in each cell, such as "1v2". The one-on-one view needs a new run for the pairings I haven't simulated yet. Shall I add it?

**Jurgen:** Can you add one versus one statistics?

**Claude:** Yes. I'll run every ship against every other, one on one, including the newer fighters that aren't in the matrix yet, and record how long each fight takes too.

**Jurgen:** Make it separate

**Claude:** Understood: the one-on-one statistics get their own screen, with their own key and button, instead of a tab inside the equal-crew matrix.

*Work: ran 30 duels for each of the 1,035 pairings and built the separate screen.*

One-against-one now has its own screen: **press 1**, or use the "One against one" button. **M** still opens the equal-crew matrix. The page and `FleetBalanceLab.zip` are updated, so replace your old `.scr`.

**The new screen**

- It covers all 46 ships and crew versions, including the new fighters, with one ship on each side and 30 fights per pairing.
- Pointing at a cell now gives a full sentence with the winner first, such as "1 Vanguard Warden (2 crew, full) always beats 1 Gladius (30 fought, 24 s on average)."
- The lab also has a ranking with win rate, how many ships each one beats, and average fight length.

In the equal-crew matrix, cells now show the line-up, such as "1v2". That small text only appears on large screens like yours.

**What one-against-one shows**

| Ship | Fewest crew | Full crew |
|---|---|---|
| Vanguard Warden | 56% | 64% |
| Redeemer | 43% | 76% |
| Scorpius | 32% | 50% |
| Hurricane | 26% | 54% |
| Cutlass Black | 5% | 16% |

- **Gunners do help.** With the enemy count fixed, a full crew does better on every one of these ships, which is what the other matrix was hiding.
- **Best small ships:** the fully crewed Redeemer (76%), then the M80 (71%) and the Blade (65%).
- **Size wins:** the Polaris, Perseus and Hammerhead lead the ranking at 81 to 99%. Most small ships can't get through their armor alone.
- **Hammerhead crew barely matters here:** 81% with three people and 83% with eight.

With 30 fights per pairing, a single cell can be off by 15 points or more, while the averages are much steadier. The limits from before still apply: the AI pilots underrate dodging, so light fighters probably score too low.

## 8. Six-part shields and strafing

**Jurgen:** Can you make that the shields have a front, back, left, right, bottom, top shield part? The shields (especially the bigger ships) gradually changes color on depletion from blue to purple to red until disappearing.

**Claude:** Good idea, and it matters for balance as well as looks: on big ships, one side can fail while the others hold. First I'm checking how the game divides shields on each size of ship.

**Jurgen:** The ships can strafe too, right?

**Claude:** Yes, they strafe. More on that below, with exact numbers. The shields look right, so I'm waiting for the refreshed big-ship results and measuring strafing in the meantime.

*Work: gave big ships six shield parts, drew the color change, reran all 660 results involving a big ship, and measured strafing.*

The big ships now have six separate shield parts: front, back, left, right, top and bottom. Each part fades from blue to purple to red, then breaks with a short flash and disappears. The page and `FleetBalanceLab.zip` are updated, so replace your old `.scr`.

**How it works**

- **Perseus, Hammerhead and Polaris:** each part takes its own damage and recharges by itself, with a sixth of the total strength. If the left side fails, shots from the left reach the armor while the rest still holds.
- **Smaller ships:** they keep one all-round shield, because that's what the 5.0 data gives them. It uses the same colors and appears once it's hit.
- **Read-outs:** the shield bars at the top left are split per part in the same colors. The ship you follow also shows each part by name.
- **S** turns the shields on or off.

**This differs from the game:** 5.0 lists four sides ("Quadrant") for the Hammerhead, and the same for the other two, with no top or bottom. Under "Change the balance" you can choose six on big ships, six on every ship, or the 5.0 layout.

I reran every fight involving a big ship. Their averages moved by 2 points at most, though a few single matchups shifted more.

**And yes, the ships strafe,** in all directions, on top of flying forward:

| Ship | Sideways thrust |
|---|---|
| L-21 Wolf | 18.3 g |
| Gladius | 7.4 g |
| Vanguard Warden | 4.8 g |
| Arrow | 4.0 g |
| Sabre | 2.3 g |
| Polaris | 1.1 g |

In test fights they moved mostly sideways 50 to 90% of the time. The total maneuvering thrust is real data, but how much goes in each direction is my guess: a third. **The Arrow looks too weak here**, at about half the Gladius, and that could be part of why it does so badly.

Does the Arrow really strafe more slowly than the Gladius in 5.0? If not, tell me roughly how they compare and I'll correct it. You can also try it yourself with the "Sideways and vertical thrust" slider, though that changes every ship at once.

## 9. Speed against toughness, and pilots that learn

**Jurgen:** What explains the divergence between the ship stats and the ranking from Avenger One? Did you find any pattern(s)?

**Claude:** I can test that properly: compare each ship's stats with its tier and with its result in the simulation, then see what the disagreements have in common.

**Yes, there's one clear pattern: the ranking rewards speed, while my simulation rewards toughness.** I compared 20 stats across the 24 ranked ships.

| Stat | Link with the tier list | Link with my simulation |
|---|---|---|
| Boost speed | **+0.52** | −0.23 |
| Main engine thrust | **+0.49** | +0.06 |
| Toughness (shield, armor and hull) | −0.16 | **+0.48** |
| Burst damage | +0.08 | **+0.47** |
| Shield strength | +0.05 | **+0.58** |

(+1 means they rise together, 0 means no link.)

**The disagreements line up with it**

- **I rate too low:** 325a, Arrow, Gladius, 85X and Buccaneer. All are quick but fragile.
- **I rate too high:** F8C, Guardian and Hurricane. All are tough, hard-hitting and slower.
- **We agree on:** M80 and Wolf. They have strong engines and heavy firepower, so they score well either way.

Boost speed and engine thrust alone predict the tiers better (0.59) than my whole simulation does (0.33).

**My explanation:** a fast ship decides when a fight starts and ends. A good pilot attacks, leaves when hurt, recharges and comes back. My pilots mostly stay and trade shots, and that always favors the tougher ship. The list may also rate how well a ship survives or picks its fights, not just who wins a duel to the death.

**Speed isn't everything, though.** The M60 and Avenger are among the fastest ships here, yet both are B-tier. The M60 is extremely fragile and the Avenger has weak engine thrust, so a ship seems to need some of everything.

**How sure is this?** The speed pattern is unlikely to be chance, but it's only 24 ships and one person's list, and it doesn't prove the cause. Also, the image you sent has an "Apprentice" watermark. Is it really Avenger One's ranking, or someone else's?

The real test is to teach the pilots hit-and-run without changing any ship stats. If the 325a, Gladius and Arrow climb by themselves, the explanation holds. If they don't, the list is measuring something my duels can't. Shall I build that?

**Jurgen:** Yes, bring the simulation closer to the speed ranking, learn the pilots hit-and-run. Actually is it possible for them to learn?

**Claude:** Yes, they can learn. I'll give each pilot a set of flying habits it can change: when to break off, how far to run, how much boost to save, when to come back, how hard to weave. Then they fight each other for many generations, and each ship keeps what wins.

One rule matters: **they only get rewarded for winning, never for matching the tier list.** That keeps the list as an honest exam afterwards. Building the training now.

*Work: trained 14 generations, added two missing skills, trained 10 more, trained squads of three, ran the exam against the tier list, tried other settings, and reran all statistics with the trained pilots.*

**Yes, they can learn, and they did. But it didn't bring the simulation closer to the speed ranking.** The match with the tier list stayed at about 0.3, the same as before.

**How they learned**

Each pilot has 14 habits it can change: how close to fight, when to leave, when to return, how much boost to save, how hard to weave. They fought each other for 24 generations and kept what won. I rewarded only winning, never matching the list, so the list stayed a fair test. They now win 57% against the old pilots.

**What they taught me**

- **Hit-and-run doesn't pay in a duel, so my theory was wrong.** When you break off, the enemy recharges too. Most fighter shields refill in about 5 seconds after a similar delay, so both come back fresh and the tougher ship keeps its advantage.
- **Squads didn't change that.** I expected fast ships to gain in three against three, but they didn't.
- **Some did improve:** one on one, the Buccaneer went from 19% to 38% and the Basher from 29% to 37%. The Gladius (35% to 24%), 325a and Arrow dropped, because their opponents learned too.

**Could my guesses be the cause?** I tried 11 other settings, such as worse aim, weaker armor and more strafing. None clearly closed the gap. To get the speed ranking I'd have to change the ship stats, and then the lab would only repeat the list back to you.

So the list probably rates something my fights don't measure: how well a skilled human dodges, choosing which fights to take, or chasing and getting away. My pilots still dodge poorly: the Vanguard keeps its nose on the Arrow about two-thirds of the time.

**The Master Modes answer changed again.** With trained pilots, the speed cap makes no difference in 5.0: light fighters win 16% either way. With rough pre-5.0 rules it now slightly *hurts* them, 30% with the cap against 34% without. Since this has flipped with each pilot upgrade, I'd say **the simulation can't settle it.**

The page and `FleetBalanceLab.zip` are updated. The lab shows what each pilot learned, and you can switch back to the untrained ones. I also fixed the Grid checkbox, which had stopped working.

The most useful next step is real data. If you can record a few of your own fights in 5.0, even just shots fired and hits against an Arrow or Gladius, I can set the aim to match real pilots instead of guessing. Could you do that?

## 10. README and speed limits

**Jurgen:** Write a Readme.md for Github including a screenshot and a link to my webpage for a demo.

**Claude:** Before I write it, I'm checking where your page lives and how you usually license your projects.

The Claude page is private to you, so it can't be the demo link. Your other projects run on jurgenkobierczynski.com, so I'm checking whether this one is there yet.

**Jurgen:** https://github.com/jkobierczynski/Fleet_Balance_Lab

**Claude:** That's the repo. I'm looking at what's already in it so the README matches, and checking for a demo under the same name on your site.

*Work: read the repository, wrote the README, took real screenshots, and tested every command in it on a fresh copy.*

The `README.md` is ready, with three real screenshots: a fleet fight with the six-part shield, the one-against-one table, and the lab with its sliders. It covers what the lab does, installing the screensaver, the controls, the findings so far and their limits, and how to build it. I tested it against a fresh copy of your repo: the `.scr` builds, and all the scripts start.

**The demo link doesn't work yet.** It points to `https://jurgenkobierczynski.com/Fleet_Balance_Lab/`, following the pattern of your Binding Board, but that address currently gives an error. I didn't link the Claude page, because only you can open it.

**To put it online**

1. Unzip `FleetBalanceLab-readme.zip` into the root of your repo, so the pictures land in `docs/`, then commit.
2. Upload `source/fleet.html` to a folder named `Fleet_Balance_Lab` on your site and rename it `index.html`. It's one file and needs nothing else.

If you'd rather use another address, change it in the two places it appears in the README: the demo heading and the first screenshot.

**Worth checking**

- **License:** I used Apache 2.0, because that's the license file in the repo. Your earlier projects used GPL-3.0, so make sure that's what you want.
- **Credit line:** it says "Made by Jurgen Kobierczynski with Claude Opus 5.6". Change or remove it if you like.
- **Screensaver:** I still haven't been able to run the `.scr` on Windows. Try it once before you point people to it.

I only have read access to the repo, so nothing has been changed there. Want me to commit the README and screenshots for you? You'd be asked to give me write access first.

**Jurgen:** What is the maximum speed while in SCM?

**Claude:** It depends on the ship, and there are two limits: the normal combat speed, and a higher one while you boost. From the 5.0 data the lab uses:

| Ship | SCM speed | SCM with boost |
|---|---|---|
| M60 | **290 m/s** (highest) | 550 m/s |
| Avenger Titan | 262 m/s | **610 m/s** (highest) |
| 325a | 260 m/s | 600 m/s |
| Buccaneer | 240 m/s | 600 m/s |
| L-21 Wolf | 230 m/s | 510 m/s |
| Arrow | 229 m/s | 515 m/s |
| Gladius | 226 m/s | 520 m/s |
| M80 | 225 m/s | 560 m/s |
| F7A Mk II | 220 m/s | 479 m/s |
| Vanguard Warden | 210 m/s | 458 m/s |
| Redeemer | 203 m/s | 400 m/s |
| Hammerhead | 160 m/s | 340 m/s |
| Polaris | 145 m/s | 250 m/s |

- **Boost speed only counts flying forward.** Backwards, the Gladius reaches just 268 m/s. In the lab, sideways boosting adds thrust but no extra top speed.
- **Boost runs out.** In the lab it lasts about 20 seconds on most ships, then refills slowly.
- **NAV mode is much faster,** with 1,193 m/s for the Gladius, but your shields and weapons are off.

Most fighters sit between about 210 and 240 m/s without boost, so nobody can really pull away. The big differences only show with boost.

In the lab, turning off "Master Modes speed cap in combat" lets ships fight at up to their NAV speed.

**Jurgen:** This has been accounted for in the lab?

**Claude:** It should be, but the pilots have changed a lot since I last measured it, so I'm checking the current version.

**Yes, both limits apply to every ship.** I just measured them in test fights with the current pilots:

| Ship | SCM limit | Top speed without boost | Boost limit | Top speed with boost |
|---|---|---|---|---|
| M80 | 225 | 207 | 560 | 559 |
| 325a | 260 | 244 | 600 | 589 |
| Gladius | 226 | 223 | 520 | 500 |
| Arrow | 229 | 182 | 515 | 487 |
| Vanguard Warden | 210 | 204 | 458 | 454 |
| Hammerhead | 160 | 169 | 340 | 326 |
| Polaris | 145 | 183 | 250 | 239 |

(All in m/s. "Without boost" leaves out the first 6 seconds after a boost.)

- **The Hammerhead and Polaris go over their SCM limit** because they're still slowing down from a boost. They brake so weakly that it takes longer than 6 seconds.
- **Some ships stay below their limit by choice.** The Arrow's pilot, for example, learned to fight at a lower speed and use boost instead.
- **Boost runs out as it should.** It holds 20 to 25 seconds and refills slowly. The longest single boost I saw was 17 seconds, because pilots stop before it's empty.

**One thing isn't included: switching to NAV mode.** In the game, a pilot can drop shields and weapons and escape at over 1,000 m/s. My pilots can only run on boost, so a fast ship can't really leave a fight it's losing. The checkbox for the speed cap doesn't cover this either: it raises the limit for everyone, with shields and weapons still working.

That could be part of why your tier list values speed more than my results do. But it would mostly help ships survive, not win, so I'd have to count escapes separately from wins and losses. Want me to add NAV escapes and show a survival rate next to the win rate?

**Jurgen:** No

**Claude:** Okay, I'll leave NAV escapes out. The lab stays as it is, and the files you have are the latest version.

**Jurgen:** Write a short introduction what this lab is about

**Claude:**

> **Fleet Balance Lab** is a 3D space combat simulator that asks a simple question: is Star Citizen's ship balance right?
>
> Fleets fight on their own, using real ship data from patch 5.0: shields, armor, weapons, speed, thrust and crew. You see every trajectory and thrust vector drawn in space, and watch shields fade from blue to purple to red before they break. Meanwhile, thousands more fights run in the background to work out which ships win, against whom, and how often.
>
> The pilots are AI and taught themselves to fight by battling each other. Think a ship is too strong, or that Master Modes ruined dogfighting? Move a slider, change the rules and see what happens.
>
> It's a model, not the game itself, so treat the results as a starting point for discussion. And when you're done testing, it makes a great screensaver.
>
> *Unofficial fan project, not affiliated with Cloud Imperium Games.*

If you need a single line, for example for the GitHub description:

> A 3D space combat simulator and screensaver that tests Star Citizen's ship balance with real 5.0 data and self-taught AI pilots.

**Jurgen:** Has different kind of weapons been accounted for?

**Claude:** Mostly, yes. I'm pulling the exact weapon list from the engine so I don't rely on my own summary.

**Yes. The lab has 34 different guns plus missiles and torpedoes, and each ship carries its stock weapons.** Every gun has its own damage per shot, rate of fire, range and shot speed.

**How the types differ**

| Type | Example | How it behaves |
|---|---|---|
| Energy repeater | Panther: 118 damage, 750 shots/min | Fast shots, easy to hit with, but runs out of energy after about 6 s |
| Energy cannon | M7A: 2,258 damage, 100 shots/min | Slow and easier to dodge, but gets through thick armor |
| Ballistic gatling | GT-220: 41 damage, 1,600 shots/min | Partly passes through shields, but bounces off heavy armor |
| Ballistic cannon | Medusa: 11,664 damage, 50 shots/min | Huge hits at long range, but slow |
| Point defense | Perseus, Polaris | Shoots down missiles |
| Missiles and torpedoes | Eclipse: 980,000 per torpedo | Home in on the target. Flares can fool them, and turrets can shoot them down |

Damage per shot matters a lot because of armor: that's why the Wolf couldn't hurt the Redeemer.

**What's missing or simplified**

- **Distortion weapons aren't included.** The Hawk loses two of its guns because of that, so its 10% win rate is unfairly low.
- **No swapping weapons.** Many players change their loadout, which could shift the results noticeably.
- **Ballistic ammo never runs out.** The guns only need to cool down, which favors ballistic ships in long fights.
- **Missiles are averaged per ship,** and all track the same way. There's no difference between infrared, electromagnetic and cross-section seekers.
- **Scatterguns fire a stream** instead of a spread, which affects the Sabre Comet.
- **A few numbers are my estimates,** such as the Redeemer's nose guns, the Vanguard's turret and the range of the Meteor's cannons.

Of these, swapping weapons probably matters most: comparing ships with their stock guns isn't how experienced pilots fly them, or how they rate them in a tier list.

## 11. Twelve more ships

**Jurgen:** Can you add the Ion, Inferno, Constellation Mk V Centaurus, Constellation Andromeda, Mercury Star Runner, Galaxy, Corsair, 600i, Paladin, Idris, 890 Jump and the Marauder to the mix and the matrix?

*Work: fetched the 5.0 data, checked that each ship's guns add up to the listed totals, confirmed that old fights replay exactly the same, trained seven new pilots, and ran the missing pairings with 20 fights each.*

**Claude:** All twelve ships now fly in the live fights and appear in both matrices. That makes 43 ships in total: 53 rows in the equal-crew table (M) and 69 in one-against-one (1). I updated the Fleet balance lab page and built a new `FleetBalanceLab.zip` with the screensaver.

They use patch 5.0.0 data, and each ship's gun damage adds up to the total listed in the game data. The seven smaller newcomers trained their own pilots like the others did. The multi-crew ships also have short-crew versions.

**How the new ships do (average win rate)**

| Ship | Equal crews, full crew | Equal crews, smallest crew | One against one, full crew |
|---|---|---|---|
| Ares Inferno | 94% | – | 68% |
| Ares Ion | 78% | – | 52% |
| Idris-P | 58% | 74% (9 of 28) | 91% |
| Centaurus Mk V | 51% | 79% (solo) | 80% |
| 890 Jump | 49% | 63% (5 of 8) | 82% |
| Corsair | 33% | 87% (solo) | 69% |
| Paladin | 32% | 56% (2 of 4) | 70% |
| Marauder | 31% | – | 31% |
| Galaxy | 31% | 86% (solo) | 77% |
| Andromeda | 29% | 74% (solo) | 67% |
| 600i Explorer | 29% | 77% (solo) | 76% |
| Mercury Star Runner | 5% | 40% (solo) | 39% |

- **The Inferno is probably flattered.** Its gun never runs out of ammunition here, and with equal crews it often fights in numbers.
- **Big ships often can't finish each other.** About 45% of one-against-one fights between large ships are still undecided after four minutes. Those count as half a win, so many cells show 50.

**Choices I made**

- **Idris:** I used the Idris-P, which comes with an empty missile rack and no railgun. It dies when its body loses 3.6 million health, the game's own threshold.
- **600i:** this is the Explorer.
- **Galaxy:** a solo pilot fires all three turrets, because one guide says they don't need gunners.
- **Paladin:** the smallest crew is two, because the pilot has no guns.
- **Estimates:** the Idris shield delay and the direction some turrets face are my guesses. So is the shield delay on the Corsair, Andromeda, Centaurus and Galaxy, which I scaled from 4.10.

New pairings start with 20 fights each, so single cells are still rough; the page keeps adding fights while it's open. I tested the page in Chrome, but the screensaver file has still never been run on Windows.

I haven't changed your GitHub repo. `FleetBalanceLab-readme.zip` has the updated README and screenshots to upload along with the new screensaver and `source` folder.

## 12. Camera keys and three more ships

**Jurgen:** Can you add key so you can set there is no switch in camera view unless the fight is largely out of sight, and another so you can see the 3rd person view of a ship fixed rotating in the direction with the ship (forward view)?

**Claude:** I'll add both keys. First I'm looking at how the camera and the keys work now.

**Jurgen:** And add Idris-K / Idris-M / Retaliator

*Work: added both keys and tested them over many fights, added the three ships, gave the Idris-P its listed turret layout and recalculated it, and fixed the two faults described below and in Part 2.*

**Claude:** Both camera keys are in, and the Idris-M, Idris-K and Retaliator now fly in the live fights and both matrices. That makes 46 ships. I updated the Fleet balance lab page and rebuilt `FleetBalanceLab.zip`.

**Camera keys**

- **H holds the camera.** It only changes when more than half of the ships have been out of view for two seconds. In 12 minutes of test fights it switched 8 times, never while the fight was in view.
- **B rides behind a ship.** The view is fixed to the ship and turns, pitches and rolls with it, looking forward. Click for the next ship and scroll for distance; press B or C to leave. Moving the mouse does nothing in this view. If the ship dies, the camera moves to another ship, from the same side if one is left.

Both settings are remembered, and both are also switches in the lab.

**The new ships (average win rate)**

| Ship | Equal crews, full crew | Equal crews, smallest crew | One against one, full crew |
|---|---|---|---|
| Idris-K | 58% | 80% (9 of 28) | 93% |
| Idris-M | 57% | 80% (8 of 28) | 92% |
| Idris-P (recalculated) | 55% | 72% (9 of 28) | 87% |
| Retaliator | 20% | 44% (3 of 7) | 41% |

None of the three Idris versions can finish a Polaris or each other within four minutes, so those cells show about 50.

- **Idris-M:** its railgun does 622,771 damage per shot. Its range and shot speed are still the 4.10 values.
- **Idris-K:** this is a kit for an existing Idris, so I built it as an Idris-P with the kit fitted. The beam is listed at 36,750 energy damage, which I read as damage per second. The kit also adds a turret with 32 missiles; I assume it replaces the front turret.
- **Retaliator:** the stock ship has empty bays, so I fitted both torpedo modules. That gives it six size 9 torpedoes, which I gave the same damage as the Eclipse's.

**A bug I fixed**

In the live view, turrets on big ships fired slightly past their target, so point defence missed torpedoes. On screen a Polaris beat an Idris-P in 15 of 16 test fights, while the matrix called them undecided. Both now agree. The matrices were never affected, but your saved score table may include some of those fights. "Clear scores" in the lab resets it.

The screensaver file still hasn't been run on Windows. For GitHub, upload the new screensaver and `source` folder, plus the README and screenshots from `FleetBalanceLab-readme.zip`.

---

# Part 2: the calibration log

Times are Brussels time and come from the file dates, so they are approximate.

| When | What changed in the model | Why | What it did |
|---|---|---|---|
| 28 Dec, 02:00 | First engine: 12 ships, 5.0 data, best speed and range searched per pilot | Starting point | Shots were first tested against the target's next position, so only about 3% hit. Fixed before any result was used |
| 02:30 | Seven variations of the speed cap test | To see if the result came from my own setup | The cap helped light ships by about 4 points in most of them. Without missiles the effect disappeared |
| 02:50 | Short crews | Jurgen asked for crew variations | Extra hulls beat extra gunners when both sides have equal crews |
| 03:40 | Physics rebuild: real shield delays, power sharing, thrust per direction, pitch, yaw and roll, turning turrets, boost time, corrected sizes, hit boxes instead of one egg shape | Jurgen's questions about hitzones, shields, acceleration and capacitors | Vanguard length 38 to 48 m, Polaris 166 to 181 m, Buccaneer width 22 to 15.25 m |
| 04:10 | Coupled flight as the norm, chasing the tail, worse aim near the turn limit, late anticipation of thrust, more frequent weaving | Jurgen: the Vanguard should not always beat the Arrow, and you shoot where you fly | The Arrow still loses, but the reason is now measurable: at 9.4% hits it wins 0%, at 3% it wins 77% |
| 05:20 | 19 fighters added and compared with a tier list | An outside check on the whole model | Same order of tiers (62, 50, 41%), correlation about 0.3 for all fighters and 0.6 for light ones |
| 10:10 | Redeemer checked, nothing changed | It looked unkillable | The deflection rule explains it: Wolf shots do about 150, the armor ignores anything under 190 |
| 11:10 | Six shield parts on big ships | Jurgen's request | Averages moved by 2 points at most |
| 13:15 | 20 stats compared with the tier list and the results, nothing changed | To explain the disagreements | The list follows speed (+0.52), the model follows toughness (+0.48) |
| 13:45 to 15:15 | Pilots learn 14 habits by fighting each other, first 14 then 10 generations, plus squads of three | To test whether hit-and-run explains the gap | 57% wins against the old pilots. Hit-and-run did not pay, and the match with the list stayed at about 0.3 |
| 16:20 | Speed limits measured again, nothing changed | Jurgen asked if SCM limits are applied | Both limits hold. The biggest ships coast above SCM after a boost |
| 29 Dec, 14:05 to 15:05 | 12 ships added, large ships defined by size as well as crew, big ships with fixed guns keep their nose on target | Jurgen's request | Old fights replay exactly the same. Gun damage matches the listed totals for all twelve |
| 17:10 to 18:00 | Idris-M, Idris-K and Retaliator added, real turret layout for the Idris-P | Jurgen's request | Two faults found and fixed: very fast shots passed through targets, and in the live view big ships' turrets fired parallel instead of at the target |

## How the Master Modes answer moved

Share of duels won by the Arrow, Gladius and Buccaneer against five larger ships, 5.0 rules, all weapons:

| Pilots | Cap on | Cap off | Conclusion at the time |
|---|---|---|---|
| First version, always decoupled | 15% | 11% | Small help for light ships |
| Coupled flight and realistic aim | 23% | 18% | Small help for light ships |
| Self-taught | 16% | 16% | No difference |

With the rough pre-5.0 rules the gap went from +11 points to a small plus to −4. The sign depends on how the pilots fly, so the lab does not settle the question.

## Statements that were corrected later

- "Before 5.0 the cap clearly helped light ships." Withdrawn after the coupled flight change.
- The theory that fast ships win by hitting and running. Tested, and it did not hold in this model.
- A shield delay of 4 seconds for every ship. Replaced by each stock shield's own delay, about 5 to 10 seconds after a hit.
- One boost store and refill rate for every ship. Replaced by each ship's own boost time.
- The first Idris-P results (58, 74 and 91%). Recalculated with the listed turret layout as 55, 72 and 87%.

---

# Part 3: the model as it stands

**Size:** 46 ships, 59 rows in the equal-crew table, 75 in one against one, 122,210 stored fights.

**From patch 5.0.0 data:** hull, armor, deflection, shields, sizes, speeds, turn rates, main and braking thrust, boost time, power, and most gun values.

**Settings that are assumptions**

| Setting | Value |
|---|---|
| Hull damage that disables a ship | 40% of all part health (the Idris uses its published 3.6 million) |
| Deflection | Fades in step with armor health; deflected shots do no damage |
| Thrust sideways or up and down | One third of the total maneuvering thrust in each direction |
| Extra thrust while boosting | 20% |
| Crewed turrets | Turn 60 degrees a second |
| Flying decoupled | About 30% of moves for untrained pilots; trained pilots chose their own share |
| Aim | Gets worse near the turn limit; shooters anticipate 40% of the target's thrust, about 0.3 seconds late |
| Power for radar and coolers | Half of their full demand |
| Flares against missiles | Fool 50% of missiles aimed at small ships, 25% at big ships, and 10% of torpedoes |
| Undecided | No winner after four minutes, counted as half a win |

**Checks that passed**

- Speed and turn limits hold in measured fights.
- Gun damage matches the listed totals for the 15 ships added on 29 December.
- Adding ships did not change old results: the same fights replay the same way.
- Live fights and stored statistics now agree for the big ships tested.

**Known gaps**

- No loadout changes, distortion weapons, component damage, sub-targeting or NAV escapes.
- Ballistic ammunition never runs out, which flatters the Ares Inferno most.
- The pilots dodge less well than people do, so light fighters probably score too low.
- Continued in `BALANCE.md`: what could make the ship matrix more balanced, the Paladin fix and the multicrew sliders.
- Newer pairings rest on 20 fights each, so single cells are rough.
- The Windows screensaver file has been built but had not been run on Windows when this was written.

**What would help most:** shots fired and hits from real 5.0 fights, especially a Vanguard against an Arrow or Gladius. That would replace the biggest guess in the model, how accurate pilots really are.
