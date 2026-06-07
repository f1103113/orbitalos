export enum Scenario {
  SOLAR_SYSTEM = "solar_system",
  JUPITER_MOONS = "jupiter_moons",
  EARTH_MOON = "earth_moon",
  MARS_MOONS = "mars_moons",
  GALAXY_COLLISION = "galaxy_collision",
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface CelestialBody {
  id: string;
  name: string;
  radius: number;
  color: string;
  // Keplerian semi-major axis (orbital radius scale)
  semiMajorAxis: number;
  // Elliptical eccentricity: 0 is circle, >0 and <1 is ellipse
  eccentricity: number;
  // Inclination in radians relative to reference plane (makes orbits 3D)
  inclination: number;
  // Orbital period (years or days relative to scenario baseline)
  orbitalPeriod: number;
  // Initial starting angle
  startAngle: number;
  // Type of body
  type: "star" | "planet" | "moon" | "barycenter" | "point";
  // Sub-moons (e.g. Earth's moon list or Jupiter moons)
  moons?: CelestialBody[];
}

export interface SimulationSettings {
  isPaused: boolean;
  timeSpeed: number; // multiplier
  showOrbits: boolean;
  focusBodyId: string; // which body the camera is tracking
}
