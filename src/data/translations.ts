export interface TranslationSet {
  // Navigation / Frame
  systemLabel: string;
  simEngine: string;
  webglReady: string;
  localTime: string;
  connection: string;
  latency: string;
  physicsEngine: string;
  uptime: string;
  
  // Scenarios Module
  simModules: string;
  
  // Scenario Cards
  scenarios: {
    solar_system: {
      title: string;
      tagline: string;
      description: string;
      physicsDetails: string;
      badge: string;
      stats: string[];
    };
    jupiter_moons: {
      title: string;
      tagline: string;
      description: string;
      physicsDetails: string;
      badge: string;
      stats: string[];
    };
    earth_moon: {
      title: string;
      tagline: string;
      description: string;
      physicsDetails: string;
      badge: string;
      stats: string[];
    };
    mars_moons: {
      title: string;
      tagline: string;
      description: string;
      physicsDetails: string;
      badge: string;
      stats: string[];
    };
    galaxy_collision: {
      title: string;
      tagline: string;
      description: string;
      physicsDetails: string;
      badge: string;
      stats: string[];
    };
  };

  // Simulator Views
  back: string;
  arenaSimulation: string;
  freecam: string;
  cameraFollow: string;
  runPhysics: string;
  pausePhysics: string;
  orbitsActive: string;
  orbitsHidden: string;
  simSpeed: string;
  scaleLabel: string;
  controlTips: string;
  composition: string;
  funFact: string;
  lockOn: string;
  trackActive: string;
  focusPrefix: string;
  
  // Chat Interface
  chatHeader: string;
  chatWelcomeTitle: string;
  chatWelcomeSubtitle: string;
  chatInputPlaceholder: string;
  chatSendBtn: string;
  chatReset: string;
  chatSuggestions: string[];

  // Celestial Specs
  celestial: Record<string, {
    name: string;
    fyi: string;
    funFact: string;
  }>;
}

export type Language = "en" | "zh-TW";

export const translations: Record<Language, TranslationSet> = {
  en: {
    systemLabel: "SYSTEM_v4.8.2_STABLE",
    simEngine: "SIM_ENGINE",
    webglReady: "WEBGL_READY",
    localTime: "LOCAL_TIME",
    connection: "VIBRANT_NEON",
    latency: "LATENCY: 12ms",
    physicsEngine: "PHYSICS_ENGINE: KEPLER_V2",
    uptime: "UPTIME",
    
    simModules: "Simulation Modules",
    
    scenarios: {
      solar_system: {
        title: "Full Solar System",
        tagline: "Primary Solar System",
        description: "Heliocentric visualization of the 8 major planetary bodies utilizing semi-major axis data and Kepler's Third Law for orbital scaling.",
        physicsDetails: "Keplerian Mechanics ($T = a^{1.5}$). Saturn ring display ($THREE.RingGeometry$). Exaggerated scale factor for visibility.",
        badge: "Kepler's Laws",
        stats: ["BODIES: 9", "MODE: ELLIPTICAL", "ACCURACY: 99.8%"],
      },
      jupiter_moons: {
        title: "Jupiter's Galilean Moons",
        tagline: "Orbital Resonances",
        description: "Observe the 1:2:4 Laplace resonance of Io, Europa, and Ganymede. A high-precision simulation of orbital synchronization.",
        physicsDetails: "1:2:4 Laplace orbital resonance. Orbits scaled precisely to Kepler's Third Law. Custom procedural marbled atmosphere.",
        badge: "Laplace Resonance",
        stats: ["RESONANCE: 1:2:4", "PRIMARY: JUPITER"],
      },
      earth_moon: {
        title: "Earth-Moon Barycenter",
        tagline: "Barycentric Wobble",
        description: "Visualizing the dual orbital motion around the common center of mass. Dynamic representation of lunar interaction.",
        physicsDetails: "Barycentric coordinate derivation (1:81 mass ratio). Shows Earth orbital wobble. Moon orbital inclination at 5.1°.",
        badge: "Center of Mass",
        stats: ["FOCUS: BARYCENTRIC", "ZOOM: 1:1,000,000"],
      },
      mars_moons: {
        title: "Mars and Its Moons",
        tagline: "Martian Satellites",
        description: "Observe Phobos and Deimos, the irregular potato-shaped moons orbiting Mars. A detailed simulation of rapid orbital speed and close-proximity gravity.",
        physicsDetails: "Irregular body geometric scaling (Potato-shape factor). Semi-major axis scaling (6k km vs 23k km). Relative periods: 7.6h & 30h.",
        badge: "Captured Asteroids",
        stats: ["BODIES: 3", "SHAPE: POTATOES", "PHOBOS PER: 7.6h"],
      },
      galaxy_collision: {
        title: "When Galaxies Collide",
        tagline: "Milky Way & Andromeda",
        description: "Watch the majestic gravitational merger of the Milky Way and Andromeda galaxies (Milkomeda) unfold, triggering massive waves of dynamic starbursts.",
        physicsDetails: "Lagrangian particle perturbation fields (1,600 bodies). Dual-center gravitational trajectories. Adaptive tidal tail dissipation.",
        badge: "Galactic Merger",
        stats: ["STARS: 1,600", "COLLISION: t + 4.5B Yrs", "CORES: DUAL BH"],
      },
    },

    back: "Back",
    arenaSimulation: "Arena Simulation",
    freecam: "Center of System (Freecam)",
    cameraFollow: "Camera Follow",
    runPhysics: "Resume Physics",
    pausePhysics: "Pause Motion",
    orbitsActive: "Orbits Active",
    orbitsHidden: "Orbits Hidden",
    simSpeed: "Simulation Speed",
    scaleLabel: "scale",
    controlTips: "Tip: Left-Click & Drag to rotate • Right-Click to pan • Scroll to zoom • Click a planet for detailed info",
    composition: "Composition",
    funFact: "Fun Cosmic Fact",
    lockOn: "LOCK_ON",
    trackActive: "ORBIT_TRACK_ACTIVE",
    focusPrefix: "Focus",

    chatHeader: "ASTRO-AI COMMAND",
    chatWelcomeTitle: "ASTRONOMY INTERFACE OPEN",
    chatWelcomeSubtitle: "Ask about orbital resonance scales, Keplerian polar coordinates ($r = a(1-e^2)/(1+e \\cos \\theta)$), or barycentric system mass offsets.",
    chatInputPlaceholder: "Ask question...",
    chatSendBtn: "SEND",
    chatReset: "RESET",
    chatSuggestions: [
      "Explain 1:2:4 resonance",
      "Explain Kepler's 3rd Law",
      "What is a barycenter?",
      "Why is Phobos doomed?"
    ],

    celestial: {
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
        fyi: "🔴 Phobos (The Doomed Inner Moon)\n\nCharacteristics: Phobos is the larger of the two Martian moons (about 22 kilometers in diameter) and orbits incredibly close to Mars—closer to its primary planet than any other known moon in the Solar System.\n\nExtreme Speed: Phobos completes an orbit in just 7 hours and 39 minutes. This means if you were standing on Mars, you would see Phobos rise in the west and set in the east three times a day!\n\nA Fatal Trajectory: Phobos is slowly spiraling inward toward Mars. In about 50 million years, it will either crash into the Martian surface or be shredded by gravity to form an elegant ring around Mars.",
        funFact: "Because Phobos orbits so close to Mars and so quickly, it frequently passes directly between Mars and the Sun. NASA's Perseverance Rover captured high-definition video of a solar eclipse on Mars!"
      },
      deimos: {
        name: "Deimos",
        fyi: "🌘 Deimos (The Tiny Outer Moon)\n\nCharacteristics: Deimos is the smaller moon (only about 12 kilometers in diameter) and orbits much further away from Mars.\n\nOrbital Pace: It takes Deimos about 30 hours to complete one orbit around Mars.\n\nSurface: Its surface is much smoother than Phobos because its craters are filled with deep layers of loose dust and regolith.",
        funFact: "Deimos' orbit is slowly expanding, meaning it is drifting further away from Mars. Unlike Phobos, Deimos will eventually escape Martian gravity completely!"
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
    }
  },
  "zh-TW": {
    systemLabel: "系統_v4.8.2_穩定版",
    simEngine: "模擬引擎",
    webglReady: "WEBGL已就緒",
    localTime: "本地時間",
    connection: "動態霓虹",
    latency: "延遲: 12ms",
    physicsEngine: "物理引擎: 克卜勒二代",
    uptime: "運行時間",
    
    simModules: "模擬任務模組",
    
    scenarios: {
      solar_system: {
        title: "完整太陽系模型",
        tagline: "基礎太陽星系",
        description: "以日心說為基準的三維可視化星系。基於半長軸數據與克卜勒第三定律，精確計算出八大行星的軌道比例與運行速度。",
        physicsDetails: "克卜勒天體力學（$T = a^{1.5}$）。土星環採用三維環狀幾何體（$THREE.RingGeometry$）渲染。為提升可視性，星體大小進行了人工等比放大。",
        badge: "克卜勒三大定律",
        stats: ["天體數量: 9", "運行模式: 橢圓形軌道", "解析精度: 99.8%"],
      },
      jupiter_moons: {
        title: "木星與伽利略衛星",
        tagline: "天體軌道共振",
        description: "實時演示伊奧（Io）、歐羅巴（Europa）和甘尼美德（Ganymede）之間著名的 1:2:4 拉普拉斯軌道共振現象，呈現極高精度的軌道同步軌跡。",
        physicsDetails: "1:2:4 拉普拉斯軌道共振機制。運行軌道完全基於克卜勒第三定律進行縮放。各星體表面採用定制的程序化大理石紋理大氣層渲染。",
        badge: "拉普拉斯共振",
        stats: ["共振比例: 1:2:4", "主星焦點: 木星"],
      },
      earth_moon: {
        title: "地月系統共同質心",
        tagline: "雙星質心擺動",
        description: "動態還原地球與月球圍繞其共同宇宙質量中心（質心）運行的雙星運動，直觀展示重力引力交織的物理過程。",
        physicsDetails: "質心坐標推導（質量比 1:81）。精確呈現地球在繞軌時的質心自我繞轉擺動。月球軌道傾角設定為真實的 5.1°。",
        badge: "質量共同中心",
        stats: ["焦點坐標: 質心點", "空間比例尺: 1:1,000,000"],
      },
      mars_moons: {
        title: "火星及其不規則衛星",
        tagline: "火星衛星系統",
        description: "觀察火衛一（Phobos）與火衛二（Deimos）這兩顆形似馬鈴薯的不規則捕獲小行星。深度模擬近距離強引力作用下的超高軌道運行速度。",
        physicsDetails: "不規則星體幾何模型（馬鈴薯形狀因子偏離度）。軌道半長軸按真實比例配置（約 6千公里對比 2.3萬公里）。相對公轉週期為：7.6小時與30小時。",
        badge: "捕獲小行星組",
        stats: ["天體數量: 3", "星體外觀: 不規則土豆狀", "火衛一週期: 7.6h"],
      },
      galaxy_collision: {
        title: "當銀河與仙女座碰撞",
        tagline: "銀河和仙女座星系合併",
        description: "模擬未來銀河系與仙女座星系（Milkomeda）宏偉的引力合併過程。巨量的引力擾動會激發大量壯麗恆星誕生，展現潮汐尾等天文景觀。",
        physicsDetails: "拉格朗日粒子微擾力場（高達 1,600 個引力質點）。雙引力中心交織軌跡。採用自適應潮汐尾能量消散與瀰散粒子演化演算法。",
        badge: "星系大碰撞",
        stats: ["質點恆星: 1,600", "碰撞時間軸: T + 45億年", "核心機制: 雙超大質量黑洞"],
      },
    },

    back: "返回主艙",
    arenaSimulation: "模擬運作區",
    freecam: "系統中心（自由視角）",
    cameraFollow: "鏡頭追蹤鎖定",
    runPhysics: "恢復物理運作",
    pausePhysics: "暫停運動",
    orbitsActive: "軌道線已開啟",
    orbitsHidden: "軌道線已隱藏",
    simSpeed: "公轉時間尺度（速度）",
    scaleLabel: "倍速縮放",
    controlTips: "提示：按住滑鼠左鍵並拖曳可旋轉視角 • 按住右鍵可平移 • 滾動滑鼠輪可進行縮放 • 點擊星體可查看詳細資訊",
    composition: "天體成分與結構",
    funFact: "宇宙趣聞",
    lockOn: "鎖定目標",
    trackActive: "追蹤軌道信號中",
    focusPrefix: "聚焦",

    chatHeader: "太空 AI 指揮中心",
    chatWelcomeTitle: "天文物理交互介面已開機",
    chatWelcomeSubtitle: "您可以隨時向我提問，例如拉普拉斯共振尺度、克卜勒極坐標方程式 ($r = a(1-e^2)/(1+e \\cos \\theta)$) 或地月雙星系統的質心偏移量等。",
    chatInputPlaceholder: "輸入問題向 AI 諮詢...",
    chatSendBtn: "傳送",
    chatReset: "重置歷史",
    chatSuggestions: [
      "解釋 1:2:4 共振現象",
      "解釋克卜勒第三定律",
      "什麼是雙星系統的質心？",
      "為什麼火衛一正在走向毀滅？"
    ],

    celestial: {
      sun: {
        name: "太陽",
        fyi: "核心與能源：在我們母恆星的核心，溫度高達 1500 萬攝氏度，巨大的高溫與壓力引發核融合反應，使氫原子核融合為氦，釋放出極其龐大的熱能與輻射。\n\n物理結構：由多個大氣層層疊組成——光球層（我們肉眼所見的表面）、色球層、以及向宇宙空間延伸數百萬公里的日冕層。\n\n元素組成：主要由氫（約 73%）和氦（約 25%）所組成，其餘則是極微量的氧、碳、氖和鐵等重元素。",
        funFact: "太陽佔據了整個太陽系總質量的 99.86%！其巨大體積足以裝下高達 100 萬個地球。"
      },
      mercury: {
        name: "水星",
        fyi: "內部構造：水星擁有一個極為龐大且富含鐵質的金屬核心，約佔其總半徑的 85%。核心之外是由細小的硅酸鹽構成的薄岩石地函與古老的多坑地殼。\n\n地表特徵：佈滿了深邃撞擊盆地與隕石坑的荒涼漆黑世界。由於數十億年來缺乏任何火山與地殼構造活動，這裡的地貌被完美地定格了。\n\n大氣環境：幾乎沒有大氣層，僅有一層極薄且不穩定的外氣層（由太陽風轟擊出的原子組成）。這導致水星白天酷熱無比，夜晚直逼超低溫，晝夜溫差居行星之冠。",
        funFact: "儘管它是距離太陽最近的行星，但它並不是太陽系裡最熱的行星（金星才是）。其溫度跨度極為誇張，白天可達 430°C，夜晚卻會驟降到 -180°C！"
      },
      venus: {
        name: "金星",
        fyi: "內部構造：其內部物理圈層與地球十分相似，同樣具備金屬核心、硅酸鹽地函和一層薄地殼。不過，金星缺乏內部發電機效應，因此全球磁場極其微弱。\n\n地表特徵：充滿了由凝固熔岩構成的火山平原、劇烈擠壓變形的山脈與劇烈撞擊坑。金星地表的氣壓高達地球的 92 倍。\n\n厚重大氣：被一層極其厚重、有毒的大氣深深籠罩。成分主要為 96.5% 的二氧化碳和 3.5% 的氮氣，加上永久瀰漫的硫酸雲，在失控的溫室效應下如同一座高壓熔爐。",
        funFact: "金星自轉的方向是相反的（逆向自轉）。這意味著在金星上，太陽是東落西升，且金星上的一「天」（自轉一圈）比它的一「年」（繞太陽公轉一圈）還要漫長！"
      },
      earth: {
        name: "地球",
        fyi: "內部構造：地球是整個太陽系中平均密度最高的行星。由固態鐵鎳組成的內地核、流態的外地核（產生地球地磁）、厚重的地函以及最外層的岩石地殼組成。\n\n表面特徵：地表約 71% 被液態海洋覆蓋。它是目前已知唯一水能以固態（冰）、液態（海洋）和氣態（雲）三相同時穩定存在的天體。\n\n大氣環境：擁有完美的生命防護層，由 78% 氮氣、21% 氧氣和微量稀有氣體組成，能夠阻擋有害的太陽紫外線與宇宙高能射線。",
        funFact: "由於地球自身的旋轉心力，它並不是一個正圓球體，而是一個赤道略為鼓起的扁球體！這意味著赤道上的重力加速度會稍弱一些，所以在赤道秤重的話，你會比在南北極點站立時稍微輕那麼一點點。"
      },
      mars: {
        name: "火星",
        fyi: "內部構造：具有一個富含鐵、鎳與硫的緻密金屬核心，外部覆蓋硅酸鹽地函，而玄武岩質的地殼富含氧化鐵粒子，給予了這顆紅色星球標誌性的鏽紅色彩。\n\n物理地貌：一片極寒、荒蕪的橘紅色沙漠，擁有全太陽系最宏偉的火山以及像水手號峽谷般深不見底的裂谷。兩極存在由水冰及乾冰（二氧化碳冰）構成的高反照率極冠。\n\n大氣環境：大氣層極為稀薄，九成以上為二氧化碳，還有少量的氮氣和氬氣。缺乏全球性偶極磁場，使其常年飽受強烈宇宙輻射的侵蝕。",
        funFact: "火星上擁有整個太陽系中最巨大的火山——奧林帕斯山（Olympus Mons），它比地球上的聖母峰還要高兩倍多，而大體基甚至相當於一整座美國亞利桑那州！"
      },
      jupiter: {
        name: "木星",
        fyi: "內部構造：體積極其龐大的氣態巨行星，內部含有一顆岩石和金屬構成的固態核心，其上包覆著極高壓下的液態金屬氫，這層金屬氫產生了太陽系最強大的行星磁場。\n\n大氣特徵：主要成分為 89.8% 的氫氣與 10.2% 的氦氣。大氣層表面呈現色彩斑斕且對流方向相反的氨冰晶雲帶，風速十分駭人。\n\n旋轉動力：擁有巨大的風暴系統，其中最廣為人知的就是大紅斑。木星極快（約10小時）的自轉周期產生極強的離心力，導致其赤道方向明顯扁化膨脹。",
        funFact: "木星這顆巨大無比、沿逆時針方向自轉的著名高壓風暴「大紅斑」，其寬度比一個完整的地球還要大，且科學家證實它已至少猛烈燃燒了將近 300 年！"
      },
      saturn: {
        name: "土星",
        fyi: "內部構造：在暗淡的氨雲深處，包裹著由岩石與冰構成的高溫核心，核心外圍分布著液態金屬氫層以及最外圍的氦氫氣態混合大氣。\n\n宏偉星環：全太陽系最發達壯觀的行星環系統，橫跨 28 萬公里，厚度卻僅有不足百米。星環成分高度純淨，高達 99% 以上是由細碎的水冰碎屑組成。\n\n大氣特徵：包含約 96% 的氫與 3% 的氦，地表風暴被時速高達 1800 公里的高速噴流所驅動，呈現柔和的黃色調帶狀條紋。",
        funFact: "土星是全太陽系中平均密度最小的行星。它的平均密度甚至比水還要低——如果有一座足夠巨大的浴缸，這顆套著泳圈的巨行星真的可以輕輕地漂浮在水面上！"
      },
      uranus: {
        name: "天王星",
        fyi: "內部構造：是一顆典型的冰巨行星，擁有一顆小型岩石核心，外側包覆著由高壓高溫水、氨和甲烷冰組成的巨大地函，最外層則是氫和氦構成的大氣層。\n\n大氣光譜：甲烷氣體大量吸收紅光，使天王星反射出如翡翠般迷人的青藍色。它是太陽系中溫度最低的行星大氣，在某些高度可跌至攝氏 -224 度。\n\n奇特自轉：與眾不同的是，天王星是徹底「躺著」公轉的，其赤道面與軌道面夾角呈誇張的 98 度。這導致它公轉一圈（84 地球年）時，南北半球交替面對太陽、各自迎來 21 年之久的極晝和極夜季節。",
        funFact: "天王星極其怪異地側躺在它的軌道上，自轉軸傾角高達 98 度。這使得在它的兩極，一個單一的季節（晝或夜）居然長達不間斷的 21 個地球年！"
      },
      neptune: {
        name: "海王星",
        fyi: "內部構造：緻密的藍色冰巨行星，內部包含一個鐵與硅酸鹽構成的核心，外皮包覆著在高溫高壓下形成的水-氨-甲烷超臨界流體地函。\n\n大氣風暴：雖然沒有實體表面，但其大氣頂部的風速是太陽系中最強悍的，狂風速度可達每小時 2100 公里。\n\n大氣色譜：由氫、氦與極微量甲烷組成。由於大氣成分結構與光線反射路徑之差異，大氣層深部呈現出比天王星更為深邃神祕的皇家深藍色調。",
        funFact: "海王星是歷史上第一個純粹先以數學軌道力學推導預測出位置、隨後才在預言的夜空中用望遠鏡實質觀測捕捉到的行星！"
      },
      io: {
        name: "埃歐 (木衛一)",
        fyi: "內部構造：主要由硅酸鹽岩石與一個富含鐵（或硫化鐵）的核心組成。由於火山活動劇烈，其表面和內部幾乎不存在任何水分。\n\n火山機制：太陽系中火山活動最猖獗的天體。當它在其公轉軌道上公轉時，由於被木星、木衛二和木衛三的三重引力反覆往復拉扯，內部在劇烈潮汐力下被反覆揉捏生熱。\n\n地表特徵：佈滿了活躍的硫磺熔岩湖、橙黃色的二氧化硫霜雪與直衝數百公里高空的噴發煙塵羽流，使得整顆衛星表面毫無任何隕石坑，呈現極其鮮豔耀眼的黃、橘、黑相間斑駁色彩。",
        funFact: "木衛一埃歐是太陽系中火山活動最猛烈的星球！表面擁有數百座高度活躍的火山，噴射出的硫黃與熔岩雨可飛越到離地 500 公里的太空中。"
      },
      europa: {
        name: "歐羅巴 (木衛二)",
        fyi: "內部構造：主要由硅酸鹽岩石構成，帶有鐵鎳地核，外部包覆著約 100 公里厚的龐大水層。其頂部表面則是一層極其寒冷且在強大應力下龜裂破碎的純水冰殼。\n\n冰下海洋：木星產生的強烈潮汐摩擦熱，使這層厚重冰殼下方維持著一個巨大的溫暖液態水海洋。它是目前天文學家探尋外星微生物生命跡象的頭號研究目標。\n\n地表特徵：地表極其光滑，幾乎沒有隕石坑。地殼表面縱橫交錯著大片深紅色的冰層裂縫與線性構造（稱為 Lineae），是木星引力的拉扯留下的深深吻痕。",
        funFact: "科學家強烈懷疑木衛二厚重冰殼下深藏的全球性液態海洋，其蘊含的水資源總量甚至超過了地球所有大洋水和地下水的總和！"
      },
      ganymede: {
        name: "甘尼美德 (木衛三)",
        fyi: "內部構造：全太陽系體積最龐大的衛星（甚至大於水星！）。由鐵質核心、緻密的硅酸鹽地函以及由水冰、岩石構成的厚重外殼組成。其多層厚冰結構中同樣隱含夾層鹹水海。\n\n獨立磁場：它是迄今為止唯一已知能夠自主產生全球 性偶極磁場的衛星。這個磁場與木星超級磁場相互扭曲，在甘尼美德南北極頂端生成了會隨木星公轉不斷顫動的極光冕。\n\n地表特徵：地貌主要分成暗區與亮區兩類：暗區極其古老、布滿密集的坑洞；亮區則較為年輕，充滿冰晶斷裂後形成的深谷槽溝，顯示其曾有劇烈構造運動。",
        funFact: "甘尼美德是全宇宙唯一一顆擁有自身獨立磁場圈的衛星！當它與木星極端強大的磁場產生搏鬥與碰撞時，會在其兩極跳躍出迷人的動態極光。"
      },
      callisto: {
        name: "卡利斯多 (木衛四)",
        fyi: "內部構造：內部結構極低分化，是岩石與水冰混合的均勻球體。水冰與硅酸鹽無明顯分層，但在地磁偏擾數據中，其地表 100 公里以下仍被預估藏有一層隱蔽液態水層。\n\n地表特徵：全太陽系隕石坑密集度最高的星體，地表年齡高達驚人的 40 億年以上（自太陽系早期撞擊時期至今幾乎不曾更新）。因幾乎無地殼活動，地表千瘡百孔。\n\n軌道環境：位於較遙遠的外側軌道，幸運地逃脫了木星致命、致命的內層強輻射帶，使其成為未來人類載人登陸探索木星系統時最安全的星際中繼站。",
        funFact: "卡利斯多擁有全太陽系最古老的地表。因為遠離木星的重力風暴中心，它完美避開了木星核心對其餘伽利略衛星產生的毀滅性超強核輻射。"
      },
      moon: {
        name: "月球",
        fyi: "內部構造：包含一個小型的金屬核心、深硅酸鹽地幔以及富含斜長岩與玄武岩的地殼。科學界公認其是在地球誕生初期經受行星級大撞擊後濺射出並重新凝聚而成的。\n\n地表特徵：景觀主要分為兩類：大片平坦、陰暗的「月海」盆地（古代大量玄武岩火山熔岩噴發和冷卻後的遺跡），以及色澤明亮、高低起伏且撞擊殘骸疊加的「月陸」高地。\n\n潮汐鎖定：月球已被地球的引力梯度完全鎖定（自轉週期與環繞地球公轉週期精確相等），導致它永遠在天空中將它的同胞一面朝向地球上的夜空。",
        funFact: "科學界最主流的主張認為，在約 45 億年前，一顆火星大小、名為「特伊亞 (Theia)」的原生行星與剛出生的地球發生了災難性擦撞，飛入軌道的廢墟演化出了月球！"
      },
      barycenter: {
        name: "地月系統質心平衡點",
        fyi: "雙星公轉力學：地月行星系統的引力共同平衡點。地月質心並不在地心，而是位於距離地心大約 4,670 公里的岩石地函與地殼邊界內（亦即在地球內部表面）。\n\n地球軌道擺動：由於兩者均圍繞此質心公轉，所以當公轉地球繞日行進時，它並非像個單一圓球走單軌，而是會隨著月球公轉規律地跳起左右往復偏移、呈細微波浪形軌跡的宇宙舞步。\n\n尺度推導：此動態軌道擺動的位移徑約為 0.00073 天文單位（約 4,700 公里），有力證明地球與月球本質上可看作一組獨特的雙行星系統。",
        funFact: "這個地月質心平衡點其實深藏在地球地底 1,700 公里深處！這使得地球也必須以此偏心點自我繞轉，這場地月雙人舞展現出軌道之美。"
      },
      phobos: {
        name: "火衛一 (Phobos)",
        fyi: "🔴 火衛一（逐步走向自我解體的內層衛星）\n\n物理特徵：是兩顆火星衛星中體積較大的一顆（直徑約 22 公里）。其公轉軌道極低，距離火星地表的距離為全太陽系所有已知衛星中之最。\n\n驚人轉速：正因為它離主星極近，因此受引力牽引飛速掠行。火衛一僅需短短 7 小時與 39 分鐘即可繞行火星一週。若是站在火星地表觀看，你會看到它每天「西升東落」多達三次！\n\n毁灭軌跡：在強烈的重力潮汐效應下，火衛一正以每百年前進 1.8 米的速度極為緩慢地向火星盤旋墜落。預計大約在 5000 萬年後，它將超越洛希極限並破碎解體，在火星周圍化為一條璀璨優美的手鍊（行星環）。",
        funFact: "由於火衛一公轉速度快且極為貼近火星，因此天文學家經常捕捉到它掠過火星天際並完美橫切在太陽前方的「火星日偏食」奇特景觀！"
      },
      deimos: {
        name: "火衛二 (Deimos)",
        fyi: "🌘 火衛二（懸浮在遠方的迷你不規則衛星）\n\n物理特徵：兩顆火星衛星中體積更小（直徑僅約 12 公里）且公轉軌道更遙遠的一顆軌道天體。\n\n公轉步調：因為軌道較高，它需要花費約 30 個小時才能平緩地繞行火星一週。\n\n地貌特徵：它的表面比起布滿傷痕的火衛一要平滑得多。這是因為厚厚的細微小行星微塵與表岩屑在極微弱重力下長年均勻飄落並填補了隕石坑孔洞。",
        funFact: "與火衛一逐漸跌落不同，火衛二受慣性影響其軌道正以極微小的偏角緩慢外擴。這意味著在極其遙遠的未來，火衛二最終會擺脫火星引力地圈、自由飛向宇宙！"
      },
      milkyway_core: {
        name: "銀河系核心 (Sagittarius A*)",
        fyi: "🌌 星系大對決：銀河系與仙女座星系合併\n\n核心理念：當我們提及星系「碰撞」，腦海中浮現的通常是劇烈的爆炸與火光。然而在天體物理學中，一個星系的合併實質是一場極其漫長、溫和而宏偉的重力華麗舞蹈，需要持續十億年之久能力定大局。\n\n人馬座 A*：銀河系的心臟藏匿著一個重達 430 萬倍太陽質量的超大質量黑洞。它的重力在碰撞伊始會首先將仙女座星系捲入。在此期間，氣體雲在重力擠壓下會像巨型氣團拉扯般爆發出大量恆星新生期。\n\n幽靈巨網與恆星命運：由於恆星之間的平均空隙是以「光年」或更長的距離來計，在百億顆恆星交錯而過的整個歷程中，幾乎不會有任何物理碰撞。它們像幽靈般相互穿透，最終僅被重力慢慢編織在一起。",
        funFact: "如果將我們的太陽縮小到乒乓球大小，那麼距離最近的下一個恆星也有足足 1,100 公里（約 700 英里）之遙！這就是星系合併時恆星能夠完美互相交錯不碰撞的原因。"
      },
      andromeda_core: {
        name: "仙女座星系核心 (M31*)",
        fyi: "🌌 星系大對決：銀河系與仙女座星系合併\n\n星系間軌道速度：仙女座大星系與銀河系目前相隔約 250 萬光年，它目前正以每秒約 110 公里的驚人時速筆直向我們的銀河系衝刺前進。\n\nM31* 超巨黑洞：相較於銀核，仙女座星系的核心黑洞要龐大得多（約 1 億倍太陽質量）。在未來的歲月中，這兩顆高質黑洞會相互捕獲、盤旋接近並最終發生震撼時空的黑洞合併事件，向宇宙深空產生漣漪般的重力波。\n\n合併後的仙女合一：約 40 至 45 億年後，這兩大星系的旋臂結構將不復存在，最終重力耗竭均衡並退火成一個超級平穩且巨大的單一「橢圓星系（仙女銀河星系）」。",
        funFact: "仙女座星系目前正以驚人的速度向我們狂奔！假使它在夜空中擁有的光照與星輝更加耀眼，你甚至能看見仙女座的面幅每個世紀都在悄然變大！"
      }
    }
  }
};
