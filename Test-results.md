# Pune City Simulator V19.3 verification

Checked the browser preview with temporary test controls. All test controls were removed before the final cache check and packaging. The V19.2 notes below describe earlier testing only.

## Passed in this release

- Triggered all 27 gateways with a positioned walking character. Checked region and stop, finite scene geometry, spawn clearance, return address within five game metres and standing clearance. Found 27 cards and 27 regional map markers. Searching khadak matched Khadakwasla.
- Used positioned objectives and normal action buttons to finish all seven circuits. Confirmed 11 shifts and nine wildlife stamps. Checked sample trail points, the fort gate opening and side wall, office doorway, desk, wall and lake boundary.
- Simulated one bus journey to Hinjewadi Phase I and two autos to Donje and Khadakwasla. All arrived within the 350-second simulation limit and restored the expected regional walking waypoint. Rendering was suspended during timing.
- At the ticket chooser a planned trip from Vanaz selected Aqua to District Court. Simulated arrival and the second counter suggested Pink to Shivaji Chowk. Alighting and exiting left a 39-game-metre last leg to the Hinjewadi Phase I gate. The full train journey was not timed again.
- Used the gallery shuttle, a favourite, Neha’s invitation and the photo action. Confirmed ₹50 credited and ₹12 for tea. Checked the persistence fields through a serialisation round trip, then saved and resumed a V19.3 test checkpoint.
- Reviewed the phone gallery in 390 × 740 and 740 × 340 browser frames. Checked desktop Free Roam controls, gallery, destinations and the regional overview.
- Installed the clean preview using Settings → Storage · Offline play. The game reported Offline ready. Stopped the preview server, reloaded, resumed the save, selected Places → Khadakwasla dam → Go now and verified the rendered scene and matching survey label.
- All JavaScript modules passed Node syntax checks. The street shaders compiled and linked with Mesa GLES2. The modular ZIP passed integrity, asset equality and resource coverage checks. The optional Python build produced a single HTML with embedded scripts and styles.

## Limits

The preview used CPU rendering. Hardware WebGL performance, iOS and Android hardware, mobile file managers and a full replay of all existing careers and historic backups were outside this run. Browser caching depends on hosting, storage permissions and available space. The trail and transit tests used scripted controls, game-time steps and positioning.

---

## Historical results from V19.2

# Pune City Simulator V19.2 checks

Tested in Chromium with emulated touch, software WebGL and a WebGL-disabled fallback. Tests combined browser taps, simulated game time, direct positioning and in-game functions. A pass describes the tested scenarios. Physical Android and iOS devices, production hosting, sustained frame rates and OS file preview apps were outside this run.

## Regions and offline use

- Optional portable export (generated separately) — opened Pune_Offline.html in an isolated folder without any supporting files and with networking off before launch. Used the Explore buttons for each of seven regions. All opened. The offline menu identified the local copy. All 27 street entrances opened the intended scene and stop when the player was positioned at the entrance.
- On localhost, used Save whole game offline, checked the completion message, disconnected and reloaded. All seven Start buttons worked and all 27 entrance checks passed. A separate worker test verified 73 cached resources and loaded apartment and railway interiors offline.
- Completed all seven activity routes using positioned objectives. Recorded 11 shifts and nine photo stamps. Checked trail clearance, gate openings, office walls and cycling. A later starting point does not earn a full circuit completion.
- Loaded a V18.3 legacy slot offline and retained the wallet and two chapters. Imported historical and version-tagged test backups for V16, V17, V18, V18.1–18.4, V19 and V19.1 into V19.2. These are test saves, not the player's own checkpoint.

## Metro and streets

- At District Court selected Pink and Hinjawadi, purchased two tickets for ₹20, scanned, boarded, used the destination skip, got off and exited onto Hinjewadi IT Park Road in Phase I.
- A second simulated trip used normal train progression from Maan through 22 legs to District Court, changed to Purple for Shivajinagar, returned to District Court and changed to Aqua for Pune Railway Station. All 23 Pink exits passed nearby walkability and route checks.
- Metro map tested at 320×568, 390×844, 568×320, 844×390 and 1280×760. The mobile Pink diagram includes 23 tappable stops. Selecting District Court opened the station details.
- Both directions of every distinct bus stop pair involving a new stop returned a route, 1,674 paths in total. These checks confirm pathfinding, not that every path was driven. The suggested express service to Hinjewadi Phase I opened the correct final walking directions on arrival.
- Sampled 8,322 car footprints along the new roads, both directions, at two-metre intervals. No overlap with solid scenery at those samples. Checked parked vehicle and building obstruction. Active traffic retained 300 slots with 56 parked vehicles in a fresh game.

## Passenger ride timings

Seven direct bus and seven auto simulations with traffic, 0.05 second steps, no skip, rendering disabled. All 14 arrived. The collision probe reported no vehicle contacts for the passenger rides. The existing traffic system relocated some blocked traffic. Numbers below are rounded game seconds, not benchmarks for a phone.

| Trip | Bus | Auto |
| --- | ---: | ---: |
| FC Road to Hinjewadi Phase I | 129 | 113 |
| Swargate to Donje base | 96 | 87 |
| Pune Station to Kharadi | 99 | 90 |
| Vanaz to Mulshi forest pass | 75 | 89 |
| FC Road to Pashan lake | 68 | 63 |
| PCMC to Bhosari works | 32 | 30 |
| Shaniwar Wada to Kasba Peth | 8 | 8 |

## Known limitations

Roads, stops and terrain are compressed for gameplay. Scenic zones remain separate scenes entered on foot. The original renderer and earlier art bundles are retained. The existing Three.js build and multiple instance warnings still appear. Offline site storage depends on browser permissions and available space. The portable HTML bypasses installation, but a file viewer that disables JavaScript cannot run the game.
