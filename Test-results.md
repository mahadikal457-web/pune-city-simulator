# V22 release checks

The table records what was exercised. The requested ratings remain design targets. Player satisfaction, story appeal and sustained frame rates require independent testing on actual devices.

## How these checks ran

A temporary Chrome test panel called the game's own movement, dialogue, economy, saving and travel code under an isolated storage key. Indoor paths used the normal movement update and collision checks. Other scenarios placed the character at selected locations, advanced the clock or skipped intermediate rendering. Regional and story tests sometimes set the current stop directly. The travel runs below advanced traffic simulation. The test panel and test key were removed before packaging.

| Area | Result |
| --- | --- |
| Interior access | Reached 7 canteen stations, 4 in Mandai, 4 in the office and 4 in the residential lobby. |
| Counter shift | Took a table order, prepared vada pav, served the customer and cashed out. After leaving ₹35 the wallet held ₹630. Ordering and eating misal reduced it to ₹565. |
| Three other shifts | In a separate run, delivery, produce and accounts work paid ₹695 in total. Two pantry portions appeared. The ₹480 partnership credited ₹48 to savings on the next day. |
| Couriers | Completed handoffs at Kalyani Nagar, Ruby Hall and Swargate. Road routes were generated for all three. Only the Kalyani Nagar delivery was ridden from pickup in the auto simulation. |
| Error handling | Wrong seal and wrong flat kept the parcel with the player. Reloading a checkpoint inside the society restored the parcel, the bell stage, two corrections and ₹412. The office rejected a wrong payable and paid out in the corrected run. |
| Household story | Checked both dinner choices and the keepsake. For the longer-term effects, simulated qualifying job completions. Two market shifts yielded four meals. The count and letter survived a save round trip. Three courier shifts credited ₹60. |
| Earlier stories and work | All three outcomes in each of the two earlier stories, 14 practice exercises, four payroll shifts, a promotion, a job change, a breakfast handoff and a parking challenge completed in scripted checks. |
| Mobility | Bus to Hinjewadi Phase I and autos to Donje and Khadakwasla finished. Checked the Aqua to Pink interchange selection and the Hinjewadi destination on exit. Checked commuter pass fare, braking in dry and wet conditions, a ₹17 partial fill, full tank and wash. |
| Terrain and routes | All 27 gate checks and seven regional task chains completed. Selected campus walls, a fort opening and the lakeshore returned the expected passable or blocked state. |
| Layout and graphics | Inspected canteen and market views using Chrome's software fallback. Measured the guide, action, stick and menu positions in 390 × 740 and 740 × 340 browser frames. The actual handset GPU, thermal behaviour, multi-touch and speech voices remain unverified. |
| Save upgrade | A synthetic V21 checkpoint retained ₹734 and career progress 2 after moving to version 22. Older formats retain their loading paths. They were not each replayed in this release. |
| Distribution | The clean preview confirmed saving the city and all seven regions offline. A cold network-disconnected restart remains untested. The 82-file ZIP includes a builder for a portable HTML file. No second copy of the game is bundled. |

## Scope

This release uses the existing geography. The new jobs have written variations, repeatable mechanics and a shared story. Other occupations retain their existing interactions. Character routines and conversations are scripted. One residential interior layout is reused with different colours and locations. Street scale, fares, job pay and travel times are fictional. A generated market crowd loop and synthesized work effects supplement the existing audio. Dialogue and stop announcements depend on installed browser voices.

---


# V21 release checks

The targets below are design goals. These checks cover functionality and visible layout. Subjective ratings need player feedback.

## Method

Chrome preview with software rendering. Temporary browser tests used isolated storage and the game’s own actions and dialogs. Long scenarios used direct placement at objectives, simulated time and some skipped rendering. This tests logic separately from walking an entire route. The story bus ride used the arrival action. Separate transport checks advanced the traffic simulation. The ZIP and hosted build exclude the test controls.

| Department | Target | V21 evidence and scope |
| --- | ---: | --- |
| Storyline | 9 | All three outcomes in each of Tiffin No. 18 and The Last Bus Home reached their final story states. Reopened the ticket after closing the puzzle and rebuilt the drawing. |
| Character progression | 9 | Four skill tracks, shift records, XP and friendship values. A V20-format test checkpoint retained career value 2 and ₹734 as V21. |
| Career system | 9 | Cleared all 14 practice exercises. Two paid home shifts recorded separately. IT checks covered four shifts, promotion, transfer and resignation. The other trades use shared contract structures. |
| Gameplay interactivity | 9 | Cooked on manual heat, chose a side and delivered to Kabir. Wallet went from ₹500 to ₹665. Bus conductor contract reached passenger boarding. Full driver shift still needs playtesting. |
| Pune authenticity | 9 | Tested encounters around Ruby Hall, FC Road, Mandai and the station. Checked 27 map markers and entry points. Geography, schedules and fares are compressed for play. |
| Vehicle ownership | 9 | Bought and financed vehicles and checked repayments. Hatchback balance fell to ₹308 after seven days and cleared by day 13 of the simulation. |
| Driving | 8.5 | A 57° heading error returned Align. While moving, the game requested braking. A straight stop paid once. Braking from 16 m/s for 0.25 s left 11.50 m/s dry and 12.58 m/s wet. |
| NPC intelligence | 8 | Checked five residents across three day periods and Asha’s discounted pass. Other pedestrians use rules for movement, weather and reactions. |
| Main city graphics | 8.5 | Added neighbourhood shop and facade details. Checked city rendering and workshop controls in the browser. No measured device frame rate. |
| Regional graphics | 8.5 | Added shore, basalt, vegetation and work district details. All seven sequences reached completion in scripted checks. Terrain stays stylised. |
| Public transport | 9 | Simulated bus to Hinjewadi Phase I and autos to Sinhagad and the dam. Checked Aqua to Pink via District Court. A commuter pass covered ₹15 on a bus and one of two metro passengers. |
| Home and property | 9 | Exercised two workstations at home and signed a housing loan. Outstanding principal reached ₹900 on day 7 and ₹600 on day 13. |
| Economy | 9 | Tested ₹500 fixed savings, maturity, loan charges and ₹49 of utilities over seven days. Long-run balance needs playtesting. |
| Character customization | 8.5 | Checked an evening outfit, silver hair, glasses and cap. |
| Mobile accessibility | 9 | Tested 390 × 740 and 740 × 340 browser layouts. Menu ends at y=103 and dashboard starts at 110 in portrait. Landscape values are 57 and 62. No physical Android or iOS test. |
| Sound and atmosphere | 9 | Added ambient and transit cues. Browser speech depends on available voices. No listening test on phone speakers. |
| Replayability | 9 | Reached and saved three night-service outcomes. Replay keeps finances and relationships and replaces the route benefit. Long-term engagement remains unmeasured. |

## Packaging

Chrome confirmed offline installation of the city and seven regions in the clean preview. A cold restart with the network disconnected remains unverified. The modular ZIP has 82 entries. Its 75 runtime files match the deployment archive byte for byte. The offline builder produces a self-contained page on demand. It is excluded from the ZIP to avoid carrying the same assets twice.

## Historical checks from earlier releases

# Pune City Simulator V20 verification

## Browser checks

Tested in a managed Chrome preview using software graphics. The functional tests used an isolated save key, temporarily positioned the player at objectives and skipped rendering during repeated runs. The apartment walk was tested separately through simulated movement. Test controls and the isolated save key were removed for the release.

| Check | Observed result |
| --- | --- |
| Life Mode | Walked from spawn to the bed and on to the stove. After a correction the bed menu stayed closed on the second leg. |
| Cooking | Completed the recipe and both catches. A separate pointer test dragged both catches and reached the two-tap instruction. |
| Mystery | Completed guest, Hinjewadi and Magarpatta paths, with a different final decision in each. All reached memory 10, completed a daily handoff and preserved the ending on serialisation. |
| Career | Four paid shifts, four payslips and ₹755 in regular shift earnings in a fresh run. Promoted once, switched employers and resigned. |
| Garage | Bought a hatchback, recorded travel, parked, purchased cover and sold it. Tested rental return, motorcycle delivery and plate recovery on reload. |
| Saves | V20 checkpoint recovered the correct investigation step, employer, work stage, vehicle plate and wallet after reload. A simulated V19.3 checkpoint upgraded to V20 and restored ₹734 and five combined career shifts. |
| Region gates | All 27 entrance and exit checks passed. Seven full regional activity sequences completed. All generated regional mesh coordinates were finite. |
| Transport | Bus to Hinjewadi I and autos to Donje and Khadakwasla completed in simulation. Checked Aqua to Pink selection at District Court and a Hinjewadi exit with a 39 game-metre walk remaining. |
| Collision samples | Lobby entrance open, wall and desk blocked, fort gate open, tower blocked, lake bank blocked. |
| Phone layout | Checked the intro in a 390 × 740 browser frame and measured a 44 px primary action in a 740 × 340 frame. Small screens can scroll. |
| Offline | Clean preview reported that the city and all seven regions were saved through Settings. The release script also checks the cache list, modular archive and portable HTML build. |

## Limits

These checks do not measure performance on a physical phone or laptop GPU. Network-disconnected restarts, every possible old save, every assignment, every route through traffic and all combinations of decisions were not exhaustively tested. The city is a compressed, stylised interpretation. Travel to the regional entrances is connected by street. Entering the destinations loads individual scenes.

## Earlier release history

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
