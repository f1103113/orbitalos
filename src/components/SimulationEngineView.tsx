import React, { useState } from "react";
import { Scenario } from "../types";
import { ThreeScene } from "./ThreeScene";
import { ArrowLeft, Play, Pause, Eye, EyeOff, Calendar, Compass, Target, X, Sparkles, Orbit } from "lucide-react";
import { translations, Language } from "../data/translations";

interface SimulationEngineViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  scenario: Scenario;
  onBackToHub: () => void;
  isPaused: boolean;
  onTogglePlay: () => void;
  timeSpeed: number;
  onChangeTimeSpeed: (speed: number) => void;
  showOrbits: boolean;
  onToggleOrbits: () => void;
  selectedBody: string;
  onSelectBody: (body: string) => void;
}

export const SimulationEngineView: React.FC<SimulationEngineViewProps> = ({
  language,
  onChangeLanguage,
  scenario,
  onBackToHub,
  isPaused,
  onTogglePlay,
  timeSpeed,
  onChangeTimeSpeed,
  showOrbits,
  onToggleOrbits,
  selectedBody,
  onSelectBody,
}) => {
  const [activeOverlayBody, setActiveOverlayBody] = useState<string | null>(null);

  const handleBodySelect = (body: string) => {
    onSelectBody(body);
    if (body && body !== "none") {
      setActiveOverlayBody(body);
    } else {
      setActiveOverlayBody(null);
    }
  };

  const t = translations[language];

  const getScenarioTitle = () => {
    switch (scenario) {
      case Scenario.SOLAR_SYSTEM:
        return t.scenarios.solar_system.title;
      case Scenario.JUPITER_MOONS:
        return t.scenarios.jupiter_moons.title;
      case Scenario.EARTH_MOON:
        return t.scenarios.earth_moon.title;
      case Scenario.MARS_MOONS:
        return t.scenarios.mars_moons.title;
      case Scenario.GALAXY_COLLISION:
        return t.scenarios.galaxy_collision.title;
      default:
        return t.arenaSimulation;
    }
  };

  const getBodiesForCurrentScenario = () => {
    switch (scenario) {
      case Scenario.SOLAR_SYSTEM:
        return [
          { id: "sun", name: `${t.celestial.sun.name} (${language === "zh-TW" ? "系統焦點" : "System Focus"})` },
          { id: "mercury", name: t.celestial.mercury.name },
          { id: "venus", name: t.celestial.venus.name },
          { id: "earth", name: `${t.celestial.earth.name} (${language === "zh-TW" ? "含月球" : "with Moon"})` },
          { id: "mars", name: t.celestial.mars.name },
          { id: "jupiter", name: t.celestial.jupiter.name },
          { id: "saturn", name: t.celestial.saturn.name },
          { id: "uranus", name: t.celestial.uranus.name },
          { id: "neptune", name: t.celestial.neptune.name },
        ];
      case Scenario.JUPITER_MOONS:
        return [
          { id: "jupiter", name: `${t.celestial.jupiter.name} (${language === "zh-TW" ? "系統焦點" : "System Focus"})` },
          { id: "io", name: `${t.celestial.io.name} (${language === "zh-TW" ? "共振 4x" : "Resonance 4x"})` },
          { id: "europa", name: `${t.celestial.europa.name} (${language === "zh-TW" ? "共振 2x" : "Resonance 2x"})` },
          { id: "ganymede", name: `${t.celestial.ganymede.name} (${language === "zh-TW" ? "共振 1x" : "Resonance 1x"})` },
          { id: "callisto", name: `${t.celestial.callisto.name} (${language === "zh-TW" ? "基準軌道" : "Baseline"})` },
        ];
      case Scenario.EARTH_MOON:
        return [
          { id: "barycenter", name: `${t.celestial.barycenter.name} (${language === "zh-TW" ? "原點焦點" : "Origin"})` },
          { id: "earth", name: `${t.celestial.earth.name} (${language === "zh-TW" ? "質心晃動軌道" : "Wobbling orbit"})` },
          { id: "moon", name: `${t.celestial.moon.name} (${language === "zh-TW" ? "橢圓軌跡" : "Elliptical path"})` },
        ];
      case Scenario.MARS_MOONS:
        return [
          { id: "mars", name: `${t.celestial.mars.name} (${language === "zh-TW" ? "系統焦點" : "System Focus"})` },
          { id: "phobos", name: `${t.celestial.phobos.name} (${language === "zh-TW" ? "內層衛星" : "Inner Moon"})` },
          { id: "deimos", name: `${t.celestial.deimos.name} (${language === "zh-TW" ? "外層衛星" : "Outer Moon"})` },
        ];
      case Scenario.GALAXY_COLLISION:
        return [
          { id: "milkyway_core", name: t.celestial.milkyway_core.name },
          { id: "andromeda_core", name: t.celestial.andromeda_core.name },
        ];
      default:
        return [];
    }
  };

  return (
    <div id="simulation-engine" className="w-full h-screen relative bg-[#020617] flex flex-col overflow-hidden text-white font-sans">
      
      {/* FULLSCREEN RE-RENDER CANVAS */}
      <div className="absolute inset-0 w-full h-full z-0">
        <ThreeScene
          scenario={scenario}
          isPaused={isPaused}
          timeSpeed={timeSpeed}
          showOrbits={showOrbits}
          selectedBody={selectedBody}
          onSelectBody={handleBodySelect}
        />
      </div>

      {/* TOP FLOATING RETREAT TRIGGER */}
      <div className="absolute top-5 left-5 z-10 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <button
          onClick={onBackToHub}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-[#0f172a]/80 hover:bg-[#0f172a] backdrop-blur-md hover:border-cyan-400/40 shadow-lg text-xs font-semibold cursor-pointer transition-all duration-300 text-slate-200"
        >
          <ArrowLeft size={14} className="text-cyan-400" />
          <span>{t.back}</span>
        </button>

        {/* Current title info plaque */}
        <div className="px-4 py-2 bg-[#0f172a]/80 backdrop-blur-md border border-white/5 rounded-xl flex items-center gap-2 shadow-lg sm:hidden select-none">
          <Compass size={13} className="text-cyan-400 animate-spin [animation-duration:8s]" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">{t.arenaSimulation}</span>
            <span className="text-[11px] font-bold text-white">{getScenarioTitle()}</span>
          </div>
        </div>
      </div>

      {/* TOP MIDDLE SIMULATION TITLE */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center pointer-events-none select-none">
        <div className="px-5 py-2.5 bg-[#0f172a]/95 backdrop-blur-lg border border-cyan-500/20 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center gap-2.5 whitespace-nowrap">
          <Orbit className="text-cyan-400 animate-spin [animation-duration:16s]" size={14} />
          <span className="text-xs font-bold tracking-wider text-cyan-100 uppercase font-sans">
            {getScenarioTitle()}
          </span>
        </div>
      </div>

      {/* TOP RIGHT LANGUAGE SELECTOR */}
      <div className="absolute top-5 right-5 z-10">
        <div className="flex bg-[#0f172a]/80 backdrop-blur-md border border-white/10 rounded-lg p-0.5 overflow-hidden shadow-lg">
          <button
            id="lang-selector-en-sim"
            onClick={() => onChangeLanguage("en")}
            className={`px-2.5 py-1 text-[10px] font-black tracking-wider transition-all duration-300 rounded cursor-pointer ${
              language === "en"
                ? "bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            EN
          </button>
          <button
            id="lang-selector-zh-sim"
            onClick={() => onChangeLanguage("zh-TW")}
            className={`px-2.5 py-1 text-[10px] font-black tracking-wider transition-all duration-300 rounded cursor-pointer ${
              language === "zh-TW"
                ? "bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 text-white shadow-[0_0_10px_rgba(217,70,239,0.4)]"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            繁中
          </button>
        </div>
      </div>

      {/* CONTROLLERS DASHBOARD BAR (FLOATING BOTTOM PANEL) */}
      <div className="absolute bottom-5 inset-x-5 z-10 max-w-4xl mx-auto">
        <div className="bg-[#0f172a]/90 backdrop-blur-md border border-white/10 p-5 rounded-2xl md:rounded-3xl shadow-xl flex flex-col md:flex-row gap-5 items-stretch md:items-center justify-between">
          
          {/* PLAY / ORBIT LINES TOGGLES */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onTogglePlay}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer ${
                isPaused
                  ? "bg-[#22d3ee] text-[#000] border-none hover:bg-cyan-300"
                  : "bg-white/5 text-white border border-white/10 hover:border-white/25 hover:bg-white/10"
              }`}
            >
              {isPaused ? (
                <>
                  <Play size={13} fill="currentColor" />
                  <span>{t.runPhysics}</span>
                </>
              ) : (
                <>
                  <Pause size={13} fill="currentColor" />
                  <span>{t.pausePhysics}</span>
                </>
              )}
            </button>

            <button
              onClick={onToggleOrbits}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all shadow-md cursor-pointer ${
                showOrbits
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-400/30 hover:bg-cyan-500/20"
                  : "bg-white/5 text-slate-400 border border-white/5 hover:border-white/15"
              }`}
            >
              {showOrbits ? <Eye size={13} /> : <EyeOff size={13} />}
              <span>{showOrbits ? t.orbitsActive : t.orbitsHidden}</span>
            </button>
          </div>

          {/* TIME MULTIPLIER SLIDER */}
          <div className="flex-1 max-w-xs flex flex-col gap-1.5 px-1 md:px-4">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1 select-none">
                <Calendar size={11} className="text-slate-500" /> {t.simSpeed}
              </span>
              <span className="text-cyan-400 font-semibold">{timeSpeed}x {t.scaleLabel}</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="5.0"
              step="0.1"
              value={timeSpeed}
              onChange={(e) => onChangeTimeSpeed(parseFloat(e.target.value))}
              className="w-full h-1 bg-[#020617] border border-white/5 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* CAMERA ORBIT TRACK FOCUS DROP-DOWN (VERY PRO FEATURE) */}
          <div className="flex items-center gap-2.5 shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-5">
            <div className="flex flex-col items-start min-w-[120px]">
              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1 select-none">
                <Target size={9} className="text-cyan-400" /> {t.cameraFollow}
              </span>
              <select
                value={selectedBody}
                onChange={(e) => handleBodySelect(e.target.value)}
                className="bg-[#020617] border border-white/10 hover:border-white/20 focus:outline-[#22d3ee]/30 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 mt-1 cursor-pointer font-sans transition-all max-w-[210px] font-medium"
              >
                <option value="none">{t.freecam}</option>
                {getBodiesForCurrentScenario().map((b) => (
                  <option key={b.id} value={b.id}>
                    {t.focusPrefix}: {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* QUICK FLOATING ROTATION SUGGESTION CAPTION */}
      <p className="absolute bottom-28 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-wide text-center text-slate-500 bg-slate-950/50 px-3 py-1 rounded-full border border-white/5 select-none whitespace-nowrap">
        {t.controlTips}
      </p>

      {/* CELLULAR BODY SPEC Overlay Card */}
      {activeOverlayBody && t.celestial[activeOverlayBody] && (
        <div 
          id="celestial-overlay"
          className="absolute top-24 right-5 z-20 max-w-sm w-[calc(100%-40px)] rounded-2xl border border-white/10 bg-[#0b0f19]/95 backdrop-blur-lg p-5 shadow-2xl transition-all duration-300"
        >
          {/* Header with Title and Close button */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 shadow-sm">
                <Orbit className="animate-spin" style={{ animationDuration: "12s" }} size={15} />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">
                  {t.celestial[activeOverlayBody].name}
                </h2>
              </div>
            </div>
            
            <button
              onClick={() => setActiveOverlayBody(null)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              title="Close panel"
              id="close-cell-overlay"
            >
              <X size={14} />
            </button>
          </div>

          {/* Composition Section */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider font-mono block mb-1.5 select-none">
                {t.composition}
              </span>
              <div className="max-h-60 overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-line">
                  {t.celestial[activeOverlayBody].fyi}
                </p>
              </div>
            </div>

            {/* Fun Fact Section */}
            <div className="pt-2">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider font-mono block mb-1.5 select-none">
                {t.funFact}
              </span>
              <div className="flex gap-2.5 bg-cyan-950/20 border-l-2 border-cyan-400 p-3 rounded-r-xl">
                <Sparkles size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-cyan-100/90 font-medium leading-relaxed font-sans">
                  {t.celestial[activeOverlayBody].funFact}
                </p>
              </div>
            </div>
          </div>

          {/* Quick telemetry tracking active footer */}
          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-500 select-none">
            <span>{t.trackActive}</span>
            <span className="text-emerald-400 flex items-center gap-1 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              {t.lockOn}
            </span>
          </div>
        </div>
      )}

    </div>
  );
};
