Fleet Balance Lab screensaver (Windows 10/11, uses Microsoft Edge or Chrome, works offline)

Install:  put FleetBalanceLab.scr in a folder it can stay in, right-click it, choose Install.
Lab:      "Settings" in the Screen Saver dialog opens the lab. Slider and fight choices carry over to the screensaver.
Controls: move the mouse to look around, scroll to zoom, click to follow the next ship. Escape exits.
Keys:     M matrix with equal crews, 1 matrix one against one, V vectors, T trails, P predicted path, G grid, S shields, H hold the camera while the fight is in sight, B ride behind a ship (click for the next one), C next camera, N next fight.
Scores:   saved per set of balance settings, in the same folder as the browser profile below.
Remove:   pick another screensaver, delete the .scr and the folder %LOCALAPPDATA%\FleetBalanceLab.

The file is not code-signed, so SmartScreen will warn. To build it yourself, see the first lines of source\fleetlab.c.
To rerun the tests (needs Node.js), in the source folder:
  node learn.js 1 10          pilots train by fighting each other, writes learned_cap.json (about 30 minutes)
  node ladder.js              fighter ladder in duels and squads of three, writes lad3.json (about 6 minutes)
  node experiment.js          every statistic in the lab, updates base.json (about 2 hours)
  node diagnose.js arw war1   why one ship beats another: aim, range, hits
  node crew-value.js          how much a crew seat must add before full crews hold their own (about 15 minutes)
