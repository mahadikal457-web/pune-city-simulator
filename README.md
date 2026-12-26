# Pune City Simulator V6

## Play

Open the hosted page on a phone or laptop, or open `index.html` on a desktop. Choose a role to start. Each new run starts with ₹500. Use Resume in the role menu to keep your current run. Refreshing or selecting a role starts over. There is no cloud save.

- **Citizen**. Start in front of Shaniwar Wada with a parked auto. To start at the first delivery instead, select FC Road in the location menu. Press F on FC Road to pick up a delivery. Follow the gold arrows to the customer. Complete five different jobs on a repeating circuit, buy snacks, shop, visit the temple or fort, and spend money on the Metro.
- **Traffic Police**. At Deccan Junction, press F and release each approach in turn. Check the stopped rider, match the evidence to the offence or let the rider go. Press F at the junction to file the report. The city collects the fines. Your shift pays ₹180.
- **Municipal Officer**. Record the inspection and serve notice with F. Once the vendor moves, press E to use the yellow loader and F near the vacant stall to clear it. Each of the three sites pays ₹210. The loader moves to the next work site.

## Quick start on a phone

Rotate to landscape for more space. Drag the left stick to walk and turn. Push it all the way to run. Swipe the scene to look around. Tap Jump to jump, Use to interact or Ride to stop a car, scooter or auto. When it stops, walk up and tap Drive. Use the stick to steer and the pedals to accelerate, brake or reverse. Open the menu for controls, the Metro map, time of day and graphics. Try Low if movement feels jerky.

- Choose Camp Burger as your starting point, then Citizen. Tap Use, buy a burger and choose Eat now. To save a snack, choose Keep in bag. Your bag holds eight items. Use a green bin for wrappers and sit on a nearby bench to rest.
- Choose Kalyani Nagar · Nightlife to start near the club. Tap Use to go in, Dance to join the crowd and Menu for a drink. Use the options menu to mute the music. Both venues are fictional.
- Choose Ramwadi Metro entrance. Tap Use, then Choose train and buy a ticket to Vanaz. Once the train leaves Kalyani Nagar, tap Get off next to leave at Yerawada. Alternatively, tap Stand and walk through a door on the right when fully open, or tap Get off here. Tap Exit to street to leave any station. After leaving a train, you need a new ticket for another ride.

## Keyboard and mouse

- Space jumps, I opens the bag and X uses the nearby action, including sitting, using a bin and dancing. At a club, F opens the menu and E leaves.

- W/S or up/down to move, A/D or left/right to turn. Hold Shift to run or accelerate. Q/R orbit the street camera. Press B on foot to switch to a front close-up. Press B again or walk to return.
- H toggles the interface and guidance markers for a clear view. Escape restores them.
- On foot, click a passing scooter, car or auto or press T to flag one within 32 game metres. Keys 1, 2 and 3 select a scooter, car and auto respectively. A turquoise marker tracks it. Walk within 7 m and press E once it stops. T releases it, and the driver will also leave if you wait 35 seconds or walk too far away. Buses and duty vehicles are excluded.
- Player vehicles stop at contact. NPC traffic brakes and queues at junctions. Reversing and steering around an obstruction can get you moving again. Traffic is simulated, with no crash damage. Long queues can form, and distant vehicles recycle.
- E enters or leaves a parked vehicle. F or the action prompt interacts. Escape dismisses dialogs.
- M opens the street map. Search, drag, zoom and click a destination. Choose Follow current job to return to a mission. N opens the Metro diagram. Distances are game units shown in metres.
- To try a ride immediately, select Civil Court interchange as the start location and choose a role. Press F to enter and F again to choose a train. Choose a line and destination, then buy a ₹10 game ticket.
- C switches between seated and standing. V switches between the door and aisle cameras. Press F between stops to request or cancel an early exit. Press F with doors fully open to alight. At Civil Court you can choose the other line. E exits a station to the street.
- The last stop of your chosen ride holds the doors open until you exit.

## Host the ZIP

For an existing Vercel deployment linked to GitHub, extract the ZIP and upload the contents to the repository root. Replace matching files and commit to the connected production branch, normally main. Check the new deployment in Vercel. Keep index.html, its styles, scripts, horizon.jpg, pulse.mp3 and pune.png together. No build step, API key, package installation, map service or backend is required.

- For GitHub Pages, publish from the main branch and root folder.
- For Vercel, import the repository as a static project with the Other preset, leave build and install commands empty and use the repository root as the output.
- Hosting provider usage limits may apply. Rendering uses WebGL when available and a lower resolution software fallback. This build was checked at phone browser sizes. It has not been benchmarked on a physical phone or Dell Latitude 7310.

## Geography and credits

This is a compressed, hand-built 3D interpretation of Pune. The launch art is an illustration. The playable scene uses original generated texture art, simple geometry, simulated shadows and camera-facing trees. Characters use articulated limbs, role-specific clothing and a shared set of four AI-generated face textures. Distant traffic and pedestrians use simpler models. Some overlaps and transitions between levels of detail can still be visible. Real names and selected geographic reference points anchor the street layout. Roads, distances, buildings, station interiors, timing and traffic are approximate. The game does not import Google Maps imagery or provide street directions for travel. All assignments, cases, vendors, prices and fares are fictional. No real business or individual is accused of wrongdoing.

Aqua connects Vanaz and Ramwadi. Purple connects PCMC and Swargate, with an underground section from Shivajinagar through Swargate. Both lines share Civil Court (District Court). Kasba Peth lies between Civil Court and Mandai in the game. The diagram includes Range Hill as a simulated stop. It does not track live service.

- OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
- Fergusson College geographic point: https://mapcarta.com/W208180365
- Shaniwar Wada geographic point: https://mapcarta.com/W1145089204
- Garden Vada Pav geographic reference: https://indiarestros.com/r/garden-vadapav-center-pune-tavc6rzj17
- Mandai geographic point: https://mapcarta.com/W65486228
- Official Pune Metro project profile/station list: https://punemetrorail.org/project-profile?lang=en-US
- Official route map reference: https://www.punemetrorail.org/route-map.aspx
- FC Road street-design and shaded pedestrian/cycling reference: https://prana.cpcb.gov.in/assets/pdf/importantDocuments/Minutes_of_5th.pdf#page=150
- District Court station coordinates: https://en.wikipedia.org/wiki/District_Court_metro_station_(Pune)
- Vanaz and Ramwadi coordinate references: https://en.wikipedia.org/wiki/Vanaz_metro_station and https://en.wikipedia.org/wiki/Ramwadi_metro_station

## Project files

- pad.js and phone.css handle mobile controls and layout.
- life.js and city.js handle street activities, meals, pedestrian movement and obstacles.
- nightlife.js and pulse.mp3 provide the club scenes and original generated instrumental loop.

- geography.js and streets.js contain map data, street geometry and traffic routes.
- traffic.js handles braking, collision detection and vehicle handoffs.
- people.js and faces.js supply the animated bodies and bundled portrait textures.
- navigation.js handles map drawing, route search and guidance.
- work.js defines jobs and the economy.
- metro.js contains station and carriage scenes, controls, fares and motion.
- game.js and renderer.js handle simulation, WebGL and the software fallback.
- art.js, paint.js and horizon.jpg supply the city models, bundled texture sheet and sky.
- index.html, menu.js, style.css and pune.png provide the interface and launch art.
