export interface CelestialInfo {
  name: string;
  fyi: string;
  funFact: string;
}

export const celestialData: Record<string, CelestialInfo> = {
  // Scenario 1: Solar System
  sun: {
    name: "The Sun",
    fyi: "The Core & Energy: At the center of our parent star, temperatures reach 15 million degrees Celsius, creating nuclear fusion where hydrogen nuclei fuse to create helium and release tremendous energy.\n\nThe Structure: Consists of multiple atmospheric layers: the Photosphere (visible surface), Chromosphere, and the Corona (outer atmosphere which extends millions of kilometers into space).\n\nThe Composition: Primarily composed of Hydrogen (approx. 73%) and Helium (approx. 25%), with trace amounts of heavier elements like Oxygen, Carbon, Neon, and Iron.",
    funFact: "The Sun accounts for 99.86% of the entire mass of the Solar System. One million Earths could fit inside it!"
  },
  mercury: {
    name: "Mercury",
    fyi: "The Structure: Mercury has a massive iron-rich metallic core making up about 85% of its radius. This is surrounded by a relatively thin rocky mantle and a heavily cratered, ancient crust.\n\nThe Surface: A dark, desolate landscape covered in deep impact basins, showing no signs of volcanic or tectonic activity for billions of years, preserved by the lack of any significant atmosphere.\n\nThe Environment: Possesses a negligible exosphere of atoms blasted off the surface by solar wind. Because of this, it experiences extreme thermal variations ranging from blistering heat to cryogenic cold.",
    funFact: "Despite being closest to the Sun, it's not the hottest planet (Venus is). Its temperatures shift dramatically from 430°C by day to -180°C at night!"
  },
  venus: {
    name: "Venus",
    fyi: "The Structure: Similar internal setup to Earth, featuring a central metallic core, a rocky silicate mantle, and a thin crust. It lacks an internal dynamo, meaning its global magnetic field is extremely weak.\n\nThe Surface: Desolate volcanic plains covered in solidified lava flows, highly deformed mountains, and impact craters. The atmospheric pressure at ground level is 92 times that of Earth.\n\nThe Atmosphere: An ultra-heavy, toxic blanket composed of 96.5% Carbon Dioxide and 3.5% Nitrogen, filled with permanent sulfuric acid clouds that trap heat via a runaway greenhouse effect.",
    funFact: "Venus spins backward on its axis (retrograde rotation). A single day on Venus (one rotation) lasts longer than a single year on Venus!"
  },
  earth: {
    name: "Earth",
    fyi: "The Structure: Earth is the densest planet in our Solar System. It features a solid iron inner core, a liquid outer core (which generates our magnetic field), a thick mantle, and a rocky crust.\n\nThe Surface: Roughly 71% of the surface is covered in liquid water. It is the only known planet where water exists in all three states: solid (ice), liquid (oceans), and gas (clouds).\n\nThe Atmosphere: A perfect, life-sustaining blanket composed of 78% Nitrogen, 21% Oxygen, and trace amounts of other gases that shield us from solar radiation.",
    funFact: "Because Earth spins on its axis, it isn't a perfect sphere—it bulges at the equator! This means gravity is slightly weaker there, so you actually weigh a tiny bit less at the equator than you do standing at the North or South Pole."
  },
  mars: {
    name: "Mars",
    fyi: "The Structure: Mars has a dense core composed of iron, nickel, and sulfur, surrounded by a silicate mantle and a basaltic crust rich in iron oxides, which gives the planet its signature rusty red hue.\n\nThe Surface: A cold, hyper-dry desert marked by grand volcanoes, deep canyons like Valles Marineris, and vast dunes. High-altitude ice caps composed of water and dry ice persist at both poles.\n\nThe Atmosphere: Extremely thin and composed of 95% Carbon Dioxide, 2.6% Nitrogen, and 1.9% Argon. It lacks a strong global magnetic field, leaving it exposed to harsh interplanetary solar radiation.",
    funFact: "Mars is home to Olympus Mons, the largest volcano in the Solar System. It is three times taller than Mount Everest and roughly the size of Arizona!"
  },
  jupiter: {
    name: "Jupiter",
    fyi: "The Structure: An immense hydrogen-helium gas giant housing a dense core of rock, metal, and exotic liquid metallic hydrogen, which produces an incredibly powerful magnetosphere.\n\nThe Atmosphere: Composed of 89.8% Hydrogen and 10.2% Helium. It is divided into distinct, colorful cloud bands of ammonia ice crystals that rotate in opposite directions at massive wind speeds.\n\nThe Dynamics: Possesses a colossal storm system, most notably the Great Red Spot. Jupiter's rapid 10-hour rotation generates extreme centrifugal forces, causing the planet to visibly bulge.",
    funFact: "Jupiter's famous Great Red Spot is a persistent high-pressure counter-clockwise storm that is wider than Earth and has been active for at least 300 years!"
  },
  saturn: {
    name: "Saturn",
    fyi: "The Structure: Underneath its pale ammonia cloud layers sits a hot core of rock and ice, enveloped by a layer of liquid metallic hydrogen and an outer gaseous envelope of liquid-state helium and hydrogen.\n\nThe Ring System: The most expansive planetary ring system in our Solar System, spanning 282,000 kilometers yet measuring only tens of meters thick. They are composed of over 99% water ice.\n\nThe Atmosphere: Consists of roughly 96% Hydrogen and 3% Helium. Saturn displays faint, yellowish band patterns driven by super-fast jet streams reaching speeds of 1,800 kilometers per hour.",
    funFact: "Saturn is the least dense planet in the Solar System. Its average density is lower than water—if you had a bathtub big enough, Saturn would float!"
  },
  uranus: {
    name: "Uranus",
    fyi: "The Structure: An ice giant with a tiny rocky core, enveloped by a vast mantle of high-pressure 'hot' water, ammonia, and methane ices. This is wrapped in an outer envelope of hydrogen and helium.\n\nThe Atmosphere: Composed of Hydrogen, Helium, and Methane, which absorbs red light to give the planet its distinct cyan hue. It is the coldest planetary atmosphere in the Solar System, dropping to -224°C.\n\nThe Tilt: Unlike any other planet, Uranus rotates completely on its side with an axial tilt of 98 degrees, causing half of the planet to face the Sun continuously for 21-year seasons.",
    funFact: "Uranus rotates completely on its side, with its rotational axis tilted by an extreme 98 degrees. Its seasons last a massive 21 Earth years each!"
  },
  neptune: {
    name: "Neptune",
    fyi: "The Structure: A dense ice giant comprising a central core of iron and silicates, surrounded by a thick, super-hot fluid mantle of water, methane, and ammonia under extreme planetary pressures.\n\nThe Surface & Winds: While lacking a solid surface, its outer atmosphere is whipped by the fastest planetary winds in the Solar System, reaching speeds of up to 2,100 kilometers per hour.\n\nThe Atmosphere: Primarily Hydrogen, Helium, and trace amounts of Methane. The high methane concentration and deeper orbital temperature profiles produce a vibrant, deep royal blue color.",
    funFact: "Neptune was the first planet discovered using mathematical calculations rather than direct telescope observation, predicted before it was seen!"
  },

  // Scenario 2: Jupiter's Galilean Moons
  io: {
    name: "Io",
    fyi: "The Structure: Consists of a central iron core surrounded by a silicate rock mantle and a crust covered in sulfur compounds. There is virtually no water present on this super-heated satellite.\n\nThe Volcanism: The most volcanically active world in the Solar System. Extreme gravitational tidal forces from Jupiter, Europa, and Ganymede continuously squeeze Io's interior like a sponge.\n\nThe Surface: An colorful, otherworldly terrain lacking any impact craters, as active lava lakes, sulfur frost, and volcanic plumes constantly resurface the moon with vibrant yellow and orange colors.",
    funFact: "Io is the most volcanically active body in the Solar System, boasting hundreds of active volcanoes that erupt plumes of sulfur up to 500 km high!"
  },
  europa: {
    name: "Europa",
    fyi: "The Structure: Composed of silicate rock with an iron-nickel core, wrapped in a 100-kilometer-thick layer of water. The outermost layer is a highly fractured crust of pure water ice.\n\nThe Subsurface: Strong tidal heating from Jupiter's gravitational pull maintains a vast, warm liquid water ocean beneath Europa's frozen shell, shielded from harmful surface radiation.\n\nThe Surface: Incredibly smooth and young, crisscrossed by dark reddish bands and linear fractures called lineae, caused by the gravitational stress of Jupiter pulling on the icy crust.",
    funFact: "Scientists believe Europa’s subsurface liquid ocean contains more than twice as much water as all of Earth's oceans combined, making it a prime spot for astrobiology!"
  },
  ganymede: {
    name: "Ganymede",
    fyi: "The Structure: The largest moon in our Solar System. It possesses a metallic iron core, a dense silicate mantle, and an outer shell of water ice and rock. A salty liquid ocean is nested deep between ice layers.\n\nThe Magnetosphere: The only moon known to generate its own global magnetic field. This field creates beautiful auroral belts that dynamically wobble due to Jupiter's intense magnetic field.\n\nThe Surface: A dual-toned terrain of ancient, dark, heavily cratered regions alongside younger, light, grooved areas caused by tectonic fracturing and icy geyser activity.",
    funFact: "Ganymede is the only moon in the Solar System known to possess its own self-generated magnetic field, which interacts dynamically with Jupiter's magnetosphere!"
  },
  callisto: {
    name: "Callisto",
    fyi: "The Structure: An undifferentiated blend of rock and water ice, lacking a distinct metal core. A small, liquid ocean is hypothesized to reside about 100 kilometers below its rigid crust.\n\nThe Surface: The most heavily cratered object in the Solar System, with an ancient surface unchanged for over 4 billion years. It possesses no tectonic activity to erase its craters.\n\nThe Environment: Sits at the outer edge of Jupiter's intense magnetosphere, sparing it from the lethal radioactive energetic particles that bombard the inner Galilean moons.",
    funFact: "Callisto has the lowest density of the Galilean moons, and because of its distance, it escape Jupiter's crushing inner radiation belt entirely!"
  },

  // Scenario 3: Earth & Moon
  moon: {
    name: "The Moon",
    fyi: "The Structure: Possesses a small metallic core, a deep silicate mantle, and a rocky crust rich in anorthosite and basalt, formed after a colossal planetary collision with early Earth.\n\nThe Surface: Separated into dark, flat volcanic plains called Maria (ancient lava oceans) and bright, rugged, highly cratered highlands that represent the primordial lunar crust.\n\nThe Gravitational Lock: Earth and the Moon are tidally synchronized, meaning it takes the Moon exactly the same amount of time to rotate once as it does to orbit Earth, keeping one side hidden.",
    funFact: "The Moon was likely formed when a planet-sized body called Theia collided with the early Earth about 4.5 billion years ago, blasting debris into orbit!"
  },
  barycenter: {
    name: "The Earth-Moon Barycenter",
    fyi: "The Dynamics: The shared balance point of the Earth-Moon planetary system. It resides roughly 4,670 kilometers from Earth's center, well within our planet's mantle and crust.\n\nThe Wobble: Because of this off-center point of rotation, Earth does not orbit the Sun in a smooth path, but wobbles in a subtle, rhythmic ellipse as the Moon circles around it.\n\nThe Scale: This dynamic wobble has a radial radius of about 0.00073 AU (approx. 4,700 km), demonstrating that the Earth and Moon behave mathematically as a double planet partnership.",
    funFact: "The barycenter resides about 1,700 kilometers below Earth's surface! This causes Earth to follow a wobbly elliptical path as the Moon moves, mirroring a cosmic dance."
  },
  phobos: {
    name: "Phobos",
    fyi: "🔴 Phobos (The Doomed Inner Moon)\n\nCharacteristics: Phobos is the larger of the two Martian moons (about 22 kilometers in diameter) and orbits incredibly close to Mars—closer to its primary planet than any other known moon in the Solar System.\n\nExtreme Speed: Because it is so close, it whips around Mars at breakneck speed. Phobos completes an orbit in just 7 hours and 39 minutes. This means if you were standing on Mars, you would see Phobos rise in the west and set in the east three times a day!\n\nA Fatal Trajectory: Phobos is slowly spiraling inward toward Mars at a rate of 1.8 meters every 100 years. In about 50 million years, it will either crash into the Martian surface or be shredded by gravity to form an elegant ring around Mars.",
    funFact: "Because Phobos orbits so close to Mars and so quickly, it frequently passes directly between Mars and the Sun. NASA's Perseverance Rover captured high-definition video of a solar eclipse on Mars, showing the lumpy, potato-shaped Phobos crossing the Sun!"
  },
  deimos: {
    name: "Deimos",
    fyi: "🌘 Deimos (The Tiny Outer Moon)\n\nCharacteristics: Deimos is the smaller moon (only about 12 kilometers in diameter) and orbits much further away from Mars.\n\nOrbital Pace: It takes Deimos about 30 hours to complete one orbit around Mars.\n\nSurface: Its surface is much smoother than Phobos because its craters are filled with deep layers of loose dust and regolith.",
    funFact: "Deimos' orbit is slowly expanding, meaning it is drifting further away from Mars. Unlike Phobos, which is doomed to crash, Deimos will eventually escape Martian gravity completely!"
  },
  milkyway_core: {
    name: "Milky Way Core (Sagittarius A*)",
    fyi: "🌌 When Galaxies Collide: The Milky Way & Andromeda\n\nCore Concept: When we hear 'collision,' we usually think of a violent crash. However, in space, a galactic collision is more like a slow, majestic gravitational dance that takes billions of years to complete.\n\nSagittarius A*: At the heart of our Milky Way lies a supermassive black hole containing the mass of 4.3 million Suns. During the collision, its immense gravitational field will draw Andromeda closer, stretching gas clouds to trigger a starburst of new stars.\n\nGhostly Intergalactic Paths: Because stars are separated by light years, almost no individual stars will collide. They will simply pass through each other like ghosts, bound together eventually by gravitational forces.",
    funFact: "If the Sun were the size of a ping-pong ball, the nearest star would be 1,100 kilometers (700 miles) away, which is why stars will pass harmlessly through each other!"
  },
  andromeda_core: {
    name: "Andromeda Core (M31*)",
    fyi: "🌌 When Galaxies Collide: The Milky Way & Andromeda\n\nAndromeda Orbit & Speed: Andromeda resides roughly 2.5 million light-years away and is hurtling toward the Milky Way at approximately 110 kilometers per second (250,000 miles per hour).\n\nM31* Supermassive Black Hole: Andromeda's core black hole is much larger (about 100 million solar masses). Eventually, both core supermassive black holes will spiral into each other and merge, sending gravitational waves rippling through space-time.\n\nThe Milkomeda Future: Expected to initiate interaction in about 4 to 4.5 billion years, our spiral structures will melt away, forming a single colossal, highly stable elliptical galaxy.",
    funFact: "Andromeda is currently approaching us so fast that if it were brighter in the sky, you would see it growing larger night after night!"
  }
};
