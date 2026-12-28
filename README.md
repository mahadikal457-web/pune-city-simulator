# Pune City Simulator V15

See GRAPHICS-INTEGRATION.md for current graphics settings and model details. The gameplay guide below describes the inherited V14 controls.

## Play

Open the hosted page on a phone or laptop, or open `index.html` on a desktop. Choose Male or Female, select a start location and then choose a role. Each new run starts with ₹500. Use Resume in the role menu to keep your current run. Refreshing or selecting a role starts over. There is no cloud save.

## Two heritage walks in V14

Choose Shaniwar Wada or Dagdusheth Ganpati under Start location, then select any role. Both sites also work during free roam. Approach the gate on foot and press F or tap Use. The 3D spaces load locally, with no streaming or external map service.

- **Shaniwar Wada** costs ₹20 in game currency per visit. Walk through Dilli Darwaza, turn back from the gardens and climb either side staircase. Walk around the ramparts, use the gallery viewpoint or descend to explore the basalt foundations and 16-petal Hazari Karanje. Use the prompt near the basin for an overhead look. Walk back out through the gate or use Leave.
- **Dagdusheth Ganpati** has free entry. Ring the bell, follow the red carpet through the sabhamandap and use the prompt near the brass rail to offer flowers and take darshan. The bell follows the effects volume.
- Use WASD, the arrow keys or the joystick. Drag to turn. B or the camera button switches between first and third person. Press F or move to leave a close-up. E or Leave takes you back to the street.
- Both visits use compressed, illustrative layouts and fixed lighting. The ticket price and visit sequence are game choices. The temple idol is an original textured relief. The distant streets from the gallery are scenery. These spaces are artistic interpretations and should not be used for real-world navigation or admission information.

## Graphics in V13

Start as a Citizen at the default location to see Dilli Darwaza at Shaniwar Wada. Select Options → Weather & light → Night to see the facade lit up. Press H on desktop for a clear view. Press H again to restore the controls. Open Map for full landmark names. On phones, Menu contains the graphics and lighting controls.

- The fort has a layered entrance, projecting teak gallery, basalt bastions, tile eaves and an animated flag. The gallery and entry combine geometry and decorative texture art.
- Buildings combine plaster, railings, shop windows, awnings and upper flats. Shops share a few display textures. The doors lead to the same business types and services as V12.
- The renderer uses the bundled Three.js r160 library for curved tree meshes and visibility tests with the game's WebGL drawing pipeline. Instanced trees share branching meshes and intersecting cutout leaf surfaces. Secondary detail varies with graphics mode and distance.
- Car glass uses an approximation of reflections. The lamp pools and fort floodlights are stylised. Expect occasional clipping, especially in tight spaces. These effects require WebGL. The 2D fallback uses simpler materials and foliage.
- This build includes the Three.js MIT licence in THREE-LICENSE.txt. The single-file version includes that notice in the document.

## Try the activities

Choose a start location before choosing a role. Menu on phones and Options on desktop both include Shops & services. Use that menu to find nearby shops, fuel and vehicle washes. On the city map you can also search for Books, Misal, salon, petrol or wash.

- **Running jump** — Hold W and Shift and tap Space. On phones keep the stick pushed forward and tap Jump with your other thumb. You keep forward speed after takeoff.
- **Moraya Misal** — Use or F to enter, then Use or F again to open the food menu. Select misal pav, pay at the counter and choose Eat now.
- **Tara Books** — Enter, choose Browse shelf and walk to the bookcase or use Walk to shelf. Pick up a book, then press F or Use to buy it or return it. Your purchased titles appear under Bag → Purchases. The mall bookshop also has a shelf and returns you to the mall.
- **Jade Salon** — Choose a haircut, head massage or face massage. The service takes six seconds and payment uses your game wallet. Haircuts last for the current run. Uniform headgear can cover the trim. Massages restore up to 24 energy.
- **Petrol pump · Car** — Start in a car at the fuel bay. Tap Use or F and choose an amount. Watch the attendant connect the hose, fill the tank and put the nozzle back. When arriving in your own vehicle, stop in the marked bay first. At zero fuel you can crawl to a pump.
- **Wash bay · Scooter** — Choose a wash, wait for the foam, brushes and rinse, then drive out. Each vehicle tracks its own dirt and fuel. Both the Camp and Deccan yards serve cars, autos and scooters. The service camera automatically aligns the vehicle. Charges and litres are simulated.
- **Street encounters** — Look for roaming dogs and cats around the pavements. Walk near a moving pedestrian for Punch (P) and Kick (K). Opponents can counterattack. Move away to stop. Fighting costs reputation and taking hits uses energy.
- **Graphics** — Use Graphics → Ultra for the highest detail, up to 1920 pixels on the long edge with WebGL, finer geometry and up to 2048-pixel shadows. Auto is the default for lower-powered hardware. Low disables live shadows. Physical frame rates depend on the device.

There are 496 signed storefronts using 24 shop types, plus market counters and street carts. Interiors and product displays are shared by shop type. Shops load as separate rooms. Repeated signs on the same building refer to one business. Utilities, service stations, signs, inventories and prices are fictional. No real purchase occurs.

## First five minutes in V13

1. Choose Citizen at the default starting point. The amber marker at Wada Chai offers a ₹95 delivery to Dagdusheth. Press F or tap Use for a delivery or a snack. The bell repeats when you stay nearby without an active job.
2. For a street comparison start in Rasta Peth or Kasba Peth. Swipe left to look left. On foot your character turns with the view. In a vehicle you can look around without steering. Try Menu on mobile or Options on desktop, then Weather & light for golden hour, night, rain and seasonal colours. The clock also changes lighting as you play.
3. For the bus choose Shaniwar Wada · Bus as your start. On foot press F or tap Use. Choose one of the other 17 stops for ₹15. Try Outside or V to switch views, drag to look around and use F or Skip to stop to complete the trip early. At other locations press U or select Bus routes in Menu or Options. Follow the marker to the closest shelter or flag a passing green bus, approach when stopped and press E or Board. Traffic officers can board at shelters and inspect vehicles on the street.
4. Try Neighbourhood to see the fictional local indicators. Complete work to improve the condition of nearby shopfronts. Visit the utility yard or take a bus to River tram for the experimental tram promenade. Only buses and metro trains carry the player.
5. Auto adjusts drawing resolution and can drop live shadows during slow frames. Use Low for maximum headroom or Medium or High for live shadows on WebGL. The software renderer has reduced detail.

The new street renderer uses the existing WebGL engine with 3 × 3 filtered shadow sampling at 512, 896, 1536 or up to 2048 pixels. The rain effect approximates reflected light on asphalt. The transport map is compressed. Bus routes are direct scripted connections with simplified interactions with traffic. Stops, fares, the tram, utility locations, district indicators, jobs and daily routines are game inventions. This is a stylised prototype. The numbers for noise, education, land value and crime do not describe real neighbourhoods.

## Sound and characters

Choose a role to enable game audio. On a phone use Menu → Sound. On desktop use Options → Sound. Effects and Music can each be set from Off to 100%. The browser stores these preferences when local storage is available. Switching tabs suspends playback.

- Walk and run to hear alternating steps. Space or Jump adds a takeoff and landing. A gentle instrumental fades in on city walks and continues on both mall floors.
- In a vehicle, listen for changes with speed, throttle and camera position. The impact sound follows collision strength.
- The five clubs share two instrumental tracks. Dance movement and the floor lights follow the playback clock.
- Use B on foot in the street to inspect the character. Nearby characters have detailed faces and hair, joint movement, fabric trim and shoes. Distant characters use simpler geometry.

## Places and controls

- At the entrance or inside any of the 29 simulated stations, use Nearby to choose a local destination or another station. On foot, press X when Nearby is shown. Choosing a route inside a concourse takes you outside. Follow the markers. Ramwadi offers Phoenix Marketcity and the airport. Mandai offers Dagdusheth Ganpati and the market. Kasarwadi has a playground. Landmarks use simplified models. Most local reference buildings are exterior visits.
- Select Phoenix Marketcity on the start screen, then press F or Use to enter. Open the directory with F or Menu between shops. Select a shop and walk to its turquoise marker. Use the lift at the far end for food, cinema and arcade. Walk back through the main doors or press E or Leave.
- Select Pune Airport for the Lohegaon terminal. Walk to Check-in, Security and Departure gate in order. The boarding sequence ends in a short aircraft scene. Visit baggage claim or take the taxi back to Ramwadi. This is a fictional terminal and boarding activity. Neither the airport nor the two mall floors reproduce real floor plans.
- Buy from a counter or street vendor. Confirm Cash or UPI using fictional wallet funds. After the handover, eat or drink now or keep the item in your bag. There is no connection to any payment service.
- While driving, use V or the view button to switch between driver and chase views. Drag horizontally or use Q and R to look around independently of steering. C or Options → Face forward recentres the view. On phones the upper pedal accelerates and the lower pedal brakes or reverses. City buses are green.

## Roles

Every role begins in free roam. Use Jobs (J on desktop, tap the location panel on mobile) to accept an assignment or clear the route.

- **Citizen**. Enter marked shops or restaurants, purchase items, eat, drink, use your bag, or accept delivery jobs. Choose a pickup, collect the parcel and follow the small arrows to the customer. Complete the handoff for payment. The backpack is optional and is hidden indoors.
- **Traffic Police**. Flag any simulated moving car, scooter, auto or bus using T, a screen tap or Stop. Approach the stopped vehicle within 7 m and press E or Check. Request documents, review each result, issue a fictional challan for missing papers or clear the driver. Fines go to the city and duty pay goes to your wallet. Jobs also offers the original Deccan traffic shift.
- **Municipal Officer**. Walk near any of the 68 carts, then Use or F. Record a compliant permit or serve a notice for a fictional obstruction, wait for the vendor to move, then use the loader to clear the empty stall. Request a loader nearby when needed. A compliant stall cannot be bulldozed.

## Quick start on a phone

Rotate to landscape for more space. Drag the larger left stick to walk and turn. Auto graphics dynamically adjusts resolution to help maintain responsiveness. Push it all the way to run. Swipe the scene to look around. Tap Jump to jump, Use to interact or Ride to stop a car, scooter or auto. When it stops, walk up and tap Drive. Use the stick to steer and the pedals to accelerate, brake or reverse. Open the menu for controls, the Metro map, time of day and graphics. Try Low if movement feels jerky.

- Choose Camp Burger as your starting point, then Citizen. Tap Use to enter, open the food menu, buy a burger and choose Eat now. To save a snack, choose Keep in bag. Your bag holds eight items. Use a green bin for wrappers and sit on a nearby bench to rest.
- Choose Kalyani Nagar · Publiq, L-7 Club, Ballr, Gilt or Her Highness as a starting location or find them on the map. Tap Use to enter, Dance to join the crowd, and Menu to order wine, vodka, beer or a soft drink. Use the options menu to mute the music. Club names are included at the user’s request. Layouts, menus and prices are fictional game interpretations.
- Choose Ramwadi Metro entrance. Tap Use, then Choose train and buy a ticket to Vanaz. Once the train leaves Kalyani Nagar, tap Get off next to leave at Yerawada. Alternatively, tap Stand and walk through a door on the right when fully open, or tap Get off here. Tap Exit to street to leave any station. After leaving a train, you need a new ticket for another ride.

## Keyboard and mouse

- Space jumps, I opens the bag and X uses the nearby action, including sitting, using a bin and dancing. At a club, F opens the menu and E leaves.

- W/S or up/down to move, A/D or left/right to turn. Hold Shift to run or accelerate. Q/R orbit the street camera. Press B on foot to switch to a front close-up. Press B again or walk to return.
- H toggles the interface and guidance markers for a clear view. Escape restores them.
- On foot, click a passing scooter, car or auto or press T to flag one within 32 game metres. Keys 1, 2 and 3 select a scooter, car and auto respectively. A turquoise marker tracks it. Walk within 7 m and press E once it stops. T releases it, and the driver will also leave if you wait 35 seconds or walk too far away. Officers can inspect passing buses. Citizens can ride as passengers.
- NPC vehicles brake before contact, queue at junctions and attempt a safe short reverse when blocked. Player impacts cause recoil, camera shake, bumper scuffs and damage that reduces top speed; stronger impacts temporarily stop the other driver. Vehicle condition appears next to speed or vehicle type after damage. Damage is simplified, with no injury or full-body deformation simulation. Reversing and steering around an obstruction can get you moving again. A moving player-controlled car, auto or scooter can knock a pedestrian aside. They fall and recover. Pedestrians attempt to give way, slide past each other and clear traffic lanes. Long queues can still form. Distant vehicles recycle.
- E enters or leaves a parked vehicle. F or the action prompt interacts. Escape dismisses dialogs.
- M opens the street map. Search, drag, zoom and click a destination. Choose Clear route / follow job to clear a manual waypoint or resume an accepted mission. N opens the Metro diagram. Distances are game units shown in metres.
- To try a ride immediately, select Civil Court interchange as the start location and choose a role. Press F to enter and F again to choose a train. Choose a line and destination, then buy a ₹10 game ticket.
- C switches between seated and standing. V switches between the door and aisle cameras. Press F between stops to request or cancel an early exit. Press F with doors fully open to alight. At Civil Court you can choose the other line. E exits a station to the street.
- The last stop of your chosen ride holds the doors open until you exit.

## Host the ZIP

For an existing Vercel deployment linked to GitHub, extract the ZIP and upload the contents to the repository root. Replace matching files and commit to the connected production branch, normally main. Check the new deployment in Vercel. Keep index.html, its styles, scripts, heritage.jpg, materials.jpg, horizon.jpg, THREE-LICENSE.txt and pune.png together. No build step, API key, package installation, map service or backend is required.

- For GitHub Pages, publish from the main branch and root folder.
- For Vercel, import the repository as a static project with the Other preset, leave build and install commands empty and use the repository root as the output.
- Hosting provider usage limits may apply. Rendering uses WebGL when available and a lower resolution software fallback. V14 was tested using automated simulation and scene geometry checks at phone-sized viewport dimensions. It has not been benchmarked on a physical phone or Dell Latitude 7310.

## Visual references for V14

The new artwork and 3D models use the following as visual and architectural references. No visitor footage is embedded.

- The Indian Express, Shaniwar Wada gardens and palace architecture — https://indianexpress.com/article/cities/pune/hidden-stories-wada-architecture-united-art-science-community-conquest-pune-10151732/
- Shaniwar Wada gates and fountain — https://en.wikipedia.org/wiki/Shaniwar_Wada
- Temple trust, live darshan — https://www.dagdushethganpati.com/live-darshan/
- Condé Nast Traveller, Dagdusheth temple — https://www.cntraveller.in/story/guide-punes-dagdusheth-halwai-ganpati/

## Geography and credits

This is a compressed, hand-built 3D interpretation of Pune. The launch art is an illustration. The playable scene uses original generated texture art, simple geometry, real-time filtered shadows on supported devices and layered tree canopies. Characters use articulated limbs, role-specific clothing and a shared set of nine AI-generated face textures. Distant traffic and pedestrians use simpler models. Some overlaps and transitions between levels of detail can still be visible. Real names and selected geographic reference points anchor the street layout. Roads, distances, buildings, station interiors, timing and traffic are approximate. The game does not import Google Maps imagery or provide street directions for travel. All assignments, document statuses, inspections, business interiors, menus, prices and fares are fictional. The named nightlife venues are game interpretations, not exact real premises or live business listings. No real business or individual is accused of wrongdoing.

Aqua connects Vanaz and Ramwadi. Purple connects PCMC and Swargate, with an underground section from Shivajinagar through Swargate. Both lines share Civil Court (District Court). Kasba Peth lies between Civil Court and Mandai in the game. The diagram includes Range Hill as a simulated stop. It does not track live service.

- OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
- Fergusson College geographic point: https://mapcarta.com/W208180365
- Shaniwar Wada geographic point: https://mapcarta.com/W1145089204
- Garden Vada Pav geographic reference: https://indiarestros.com/r/garden-vadapav-center-pune-tavc6rzj17
- Mandai geographic point: https://mapcarta.com/W65486228
- Station surroundings and local landmarks from the Pune Metro commuter guide https://www.punemetrorail.org/download/commuters_guide/Pune-Metro-Commuter-Guide.pdf
- Pune Metro station reference https://punemetrorail.org/know-your-metro-stations?lang=en-US
- Ramwadi and Phoenix Marketcity https://mymetro.in/pune-metro/near/phoenix-avenue-of-stars/
- Viman Nagar and airport connection https://www.hindustantimes.com/cities/pune-news/pmpml-to-review-feeder-service-from-ramwadi-metro-station-to-pune-airport-101711909218750.html
- Official Pune Metro project profile/station list: https://punemetrorail.org/project-profile?lang=en-US
- Official route map reference: https://www.punemetrorail.org/route-map.aspx
- FC Road street-design and shaded pedestrian/cycling reference: https://prana.cpcb.gov.in/assets/pdf/importantDocuments/Minutes_of_5th.pdf#page=150
- District Court station coordinates: https://en.wikipedia.org/wiki/District_Court_metro_station_(Pune)
- Vanaz and Ramwadi coordinate references: https://en.wikipedia.org/wiki/Vanaz_metro_station and https://en.wikipedia.org/wiki/Ramwadi_metro_station

## Project files

- heritage.js and heritage.jpg provide both visits, the Dagdusheth exterior, the entrance logic, and original texture art.

- cinema.js supplies V13 geometry, contact shadows, material uploads and light selection.
- cinema.css styles desktop and touch views. materials.jpg contains the original generated architecture and road atlas.
- three.min.js is the self-hosted Three.js dependency.

- retail.js connects shop signs to doors, menus, bookcases, purchases and salon services.
- garage.js builds fuel and wash bays and runs the service animations.
- encounters.js draws street animals and handles close-range fighting.
- sidewalk.js checks pavement clearance, vehicle lanes and junction exits.

- transit.js handles bus shelters, fares, route interpolation and the seat camera.
- urban.js builds the new street frontages and utilities. streetlife.js supplies time-sensitive traffic, signals, service vehicles, crowd goals and the fictional tram.
- light.js contains the WebGL lighting shaders, shadows and instanced street props. motion.js handles camera smoothing, the delivery offer, street labels and pedestrian reactions.
- Street ambience includes a bundled original Sound recording, wind, sirens and a pickup bell.

- pad.js and phone.css handle mobile controls and layout.
- life.js and city.js handle street activities, meals, pedestrian movement and obstacles.
- nightlife.js controls the club scenes. sound.js supplies the Web Audio mixer, timing, engine harmonics and jump effects. soundbank.js contains MP3 audio for local and hosted play, including the earlier club loop, a new dance track, lounge music, shoe steps, impact and engine recordings generated with Sound.

- geography.js and streets.js contain map data, street geometry and traffic routes.
- traffic.js handles braking, collision detection and vehicle handoffs.
- people.js and faces.js supply the animated bodies and bundled portrait textures.
- navigation.js handles map drawing, route search and guidance.
- work.js defines jobs and the economy.
- metro.js contains station and carriage scenes, controls, fares and motion.
- game.js and renderer.js handle simulation, WebGL and the software fallback.
- art.js, paint.js and horizon.jpg supply the city models, bundled texture sheet and sky.
- index.html, menu.js, style.css and pune.png provide the interface and launch art.
