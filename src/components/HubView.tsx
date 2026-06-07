import React, { useState, useEffect } from "react";
import { Scenario, ChatMessage } from "../types";
import { ChatInterface } from "./ChatInterface";
import { Compass, Star } from "lucide-react";
import { translations, Language } from "../data/translations";
import solarSystemImg from "../assets/images/solar_system_thumbnail_1780842862446.png";
import jupiterMoonsImg from "../assets/images/jupiter_galilean_moons_thumbnail_1780843085363.png";
import earthMoonImg from "../assets/images/earth_moon_barycenter_thumbnail_1780843231085.png";
import marsMoonsImg from "../assets/images/mars_moons_thumbnail_1780843418968.png";
import galaxyCollisionImg from "../assets/images/galaxy_collision_thumbnail_1780843569168.png";

interface HubViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectScenario: (scenario: Scenario) => void;
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isSendingChat: boolean;
  onClearChat: () => void;
}

export const HubView: React.FC<HubViewProps> = ({
  language,
  onChangeLanguage,
  onSelectScenario,
  chatMessages,
  onSendMessage,
  isSendingChat,
  onClearChat,
}) => {
  const [uptimeSeconds, setUptimeSeconds] = useState(0);

  // Dynamic system indicators updates representing physical telemetry in real-time
  useEffect(() => {
    const uptimeInterval = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(uptimeInterval);
    };
  }, []);

  const formatUptime = (totalSec: number) => {
    const hours = Math.floor(totalSec / 3600).toString().padStart(2, "0");
    const minutes = Math.floor((totalSec % 3600) / 60).toString().padStart(2, "0");
    const seconds = (totalSec % 60).toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const t = translations[language];

  const cards = [
    {
      id: Scenario.SOLAR_SYSTEM,
      title: t.scenarios.solar_system.title,
      tagline: t.scenarios.solar_system.tagline,
      description: t.scenarios.solar_system.description,
      physicsDetails: t.scenarios.solar_system.physicsDetails,
      badge: t.scenarios.solar_system.badge,
      image: solarSystemImg,
      borderColor: "border-amber-500/30 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.45)] bg-slate-950/50 shadow-[0_4px_15px_rgba(0,0,0,0.4)]",
      glowBg: "group-hover:bg-amber-500/10",
      planetColor: "#fbbf24",
      planetGlow: "rgba(251, 191, 36, 0.4)",
      stats: t.scenarios.solar_system.stats,
    },
    {
      id: Scenario.JUPITER_MOONS,
      title: t.scenarios.jupiter_moons.title,
      tagline: t.scenarios.jupiter_moons.tagline,
      description: t.scenarios.jupiter_moons.description,
      physicsDetails: t.scenarios.jupiter_moons.physicsDetails,
      badge: t.scenarios.jupiter_moons.badge,
      image: jupiterMoonsImg,
      borderColor: "border-cyan-500/40 hover:border-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] bg-slate-950/50 shadow-[0_4px_15px_rgba(0,0,0,0.4)]",
      glowBg: "group-hover:bg-cyan-500/10",
      planetColor: "#d1d5db",
      planetGlow: "rgba(209, 213, 219, 0.4)",
      stats: t.scenarios.jupiter_moons.stats,
    },
    {
      id: Scenario.EARTH_MOON,
      title: t.scenarios.earth_moon.title,
      tagline: t.scenarios.earth_moon.tagline,
      description: t.scenarios.earth_moon.description,
      physicsDetails: t.scenarios.earth_moon.physicsDetails,
      badge: t.scenarios.earth_moon.badge,
      image: earthMoonImg,
      borderColor: "border-indigo-500/40 hover:border-indigo-300 hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] bg-slate-950/50 shadow-[0_4px_15px_rgba(0,0,0,0.4)]",
      glowBg: "group-hover:bg-indigo-500/10",
      planetColor: "#60a5fa",
      planetGlow: "rgba(96, 165, 250, 0.4)",
      stats: t.scenarios.earth_moon.stats,
    },
    {
      id: Scenario.MARS_MOONS,
      title: t.scenarios.mars_moons.title,
      tagline: t.scenarios.mars_moons.tagline,
      description: t.scenarios.mars_moons.description,
      physicsDetails: t.scenarios.mars_moons.physicsDetails,
      badge: t.scenarios.mars_moons.badge,
      image: marsMoonsImg,
      borderColor: "border-rose-500/40 hover:border-rose-300 hover:shadow-[0_0_25px_rgba(244,63,94,0.5)] bg-slate-950/50 shadow-[0_4px_15px_rgba(0,0,0,0.4)]",
      glowBg: "group-hover:bg-rose-500/10",
      planetColor: "#f43f5e",
      planetGlow: "rgba(244, 63, 94, 0.4)",
      stats: t.scenarios.mars_moons.stats,
    },
    {
      id: Scenario.GALAXY_COLLISION,
      title: t.scenarios.galaxy_collision.title,
      tagline: t.scenarios.galaxy_collision.tagline,
      description: t.scenarios.galaxy_collision.description,
      physicsDetails: t.scenarios.galaxy_collision.physicsDetails,
      badge: t.scenarios.galaxy_collision.badge,
      image: galaxyCollisionImg,
      borderColor: "border-fuchsia-500/40 hover:border-fuchsia-300 hover:shadow-[0_0_25px_rgba(217,70,239,0.5)] bg-slate-950/50 shadow-[0_4px_15px_rgba(0,0,0,0.4)]",
      glowBg: "group-hover:bg-fuchsia-500/10",
      planetColor: "#d946ef",
      planetGlow: "rgba(217, 70, 239, 0.4)",
      stats: t.scenarios.galaxy_collision.stats,
    },
  ];

  return (
    <div className="w-full flex flex-col justify-between min-h-screen relative overflow-hidden">
      
      {/* Background glow effects resembling cosmos nebulas */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-10%] w-[650px] h-[650px] rounded-full bg-fuchsia-500/15 blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-[35%] w-[450px] h-[450px] rounded-full bg-pink-500/10 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[5%] left-[5%] w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none z-0" />

      {/* HIGH-TECH HEADER - ORBITAL OS STYLE */}
      <header className="h-16 flex items-center justify-between px-6 bg-slate-950/85 backdrop-blur-md sticky top-0 z-50 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-gradient-to-r after:from-cyan-500 after:via-fuchsia-500 after:to-pink-500 after:shadow-[0_1px_15px_rgba(6,182,212,0.6)] shadow-[0_4px_25px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3">
          {/* Logo animation representation */}
          <div className="w-8 h-8 border-2 border-cyan-400 rounded-full relative animate-pulse shadow-[0_0_12px_rgba(34,211,238,0.5)]">
            <div className="absolute w-2 h-2 bg-pink-500 rounded-full top-0.5 right-0.5 animate-ping" />
            <div className="absolute w-2 h-2 bg-pink-500 rounded-full top-0.5 right-0.5 shadow-[0_0_8px_#ec4899]" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-fuchsia-500 filter drop-shadow-[0_0_8px_rgba(6,182,212,0.3)] select-none">
              ORBITAL<span className="text-white">OS</span>
            </span>
            <span className="text-[9px] opacity-80 tracking-widest font-mono text-fuchsia-400 font-bold select-none">
              {t.systemLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 font-mono">
          {/* Futuristic Language Toggle Button */}
          <div className="flex bg-slate-900 border border-white/10 rounded-lg p-0.5 overflow-hidden">
            <button
              id="lang-selector-en"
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
              id="lang-selector-zh"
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
      </header>

      {/* CORE GRID LAYOUT */}
      <main className="w-full max-w-7xl mx-auto px-6 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* LEFT COLUMN - Simulation modules selector */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="border-b border-fuchsia-500/20 pb-2 flex items-center gap-2">
            <Compass className="w-4 h-4 text-fuchsia-400 animate-spin duration-10000" />
            <span className="text-[11px] font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 font-mono block">
              {t.simModules}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => onSelectScenario(card.id)}
                className={`group flex flex-col md:flex-row gap-5 p-5 justify-between items-start md:items-center rounded-xl border ${card.borderColor} backdrop-blur-md group relative overflow-hidden cursor-pointer shadow-black/[0.45]`}
              >
                {/* Visual Glow Layer */}
                <div className={`absolute inset-0 transition-colors duration-300 ${card.glowBg}`} />

                <div className="flex items-start gap-4 z-10 w-full">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-950 border border-white/10 group-hover:border-white/30 transition-all duration-300 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] overflow-hidden">
                    {card.image ? (
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div 
                        className="planet-orb animate-neon-pulse" 
                        style={{ 
                          "--planet-color": card.planetColor, 
                          "--planet-color-glow": card.planetGlow 
                        } as React.CSSProperties} 
                      />
                    )}
                  </div>
                  
                  <div className="space-y-1.5 flex-1 select-none">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                        {card.title}
                      </h3>
                      <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-white font-bold py-0.5 px-2 rounded tracking-widest leading-none select-none">
                        {card.badge}
                      </span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed font-sans max-w-lg">
                      {card.description}
                    </p>

                    {/* Stats metric badges mirroring Immersive design specs */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {card.stats.map((stat, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-bold font-mono tracking-wider bg-black/45 hover:bg-black/60 border border-white/5 py-1 px-2.5 rounded text-cyan-300 shadow-[inset_0_1px_4px_rgba(0,0,0,0.3)] transition-all"
                        >
                          {stat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - Chat Interface Panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="border-b border-cyan-500/20 pb-2 flex items-center gap-2">
            <Star className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 font-mono block font-bold">
              {t.chatHeader}
            </span>
          </div>
          <ChatInterface
            language={language}
            messages={chatMessages}
            onSendMessage={onSendMessage}
            isSending={isSendingChat}
            onClearHistory={onClearChat}
          />
        </div>
      </main>

      {/* SYSTEM METRIC FOOTER BAR */}
      <footer className="h-10 bg-slate-950 border-t border-fuchsia-500/20 relative z-20 flex items-center justify-between px-6 text-[10px] font-bold text-slate-400 font-mono tracking-wider">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse" />
          CONNECTION: <span className="text-emerald-400 font-bold">{t.connection}</span>
        </div>
        <div className="hidden xs:block">{t.latency}</div>
        <div className="hidden sm:block">{t.physicsEngine}</div>
        <div>{t.uptime}: {formatUptime(uptimeSeconds)}</div>
      </footer>

    </div>
  );
};

