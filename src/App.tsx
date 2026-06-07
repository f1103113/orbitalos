import React, { useState } from "react";
import { Scenario, ChatMessage } from "./types";
import { HubView } from "./components/HubView";
import { SimulationEngineView } from "./components/SimulationEngineView";
import { Language } from "./data/translations";

export default function App() {
  const [currentView, setCurrentView] = useState<"hub" | "simulation">("hub");
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(Scenario.SOLAR_SYSTEM);
  const [language, setLanguage] = useState<Language>("en");
  
  // Simulation parameters
  const [isPaused, setIsPaused] = useState(false);
  const [timeSpeed, setTimeSpeed] = useState(0.3);
  const [showOrbits, setShowOrbits] = useState(true);
  const [selectedBody, setSelectedBody] = useState("none");

  // Chat interface variables
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isSendingChat, setIsSendingChat] = useState(false);

  // Selector callback - transitions from Page 1 to Page 2
  const handleSelectScenario = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    // Reset focus body to central point for clean loads
    setSelectedBody("none");
    // Resume physics on scene swaps
    setIsPaused(false);
    setTimeSpeed(0.3);
    // Finally transition page
    setCurrentView("simulation");
  };

  // Back to Hub callback - transitions from Page 2 to Page 1
  const handleBackToHub = () => {
    setCurrentView("hub");
  };

  // Chats trigger
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: "user",
      text,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsSendingChat(true);

    try {
      // Map existing chat logs to stateless REST payload format
      const historyPayload = chatMessages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          language: language,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data = await response.json();
      
      const teacherMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: "model",
        text: data.text || "I was unable to calculate an answer. Please review parameters.",
        timestamp: new Date(),
      };

      setChatMessages((prev) => [...prev, teacherMsg]);
    } catch (error: any) {
      console.error("AI Assistant network failure:", error);
      
      // Fallback message showing helpful astronomy tips in case of network outages
      const isZh = language === "zh-TW";
      const errorMsgText = isZh 
        ? "🚨 **網路錯誤：** 我遇到了局部的通訊黑洞！請檢查您的網絡連線。（同時也請檢查您的 \`GEMINI_API_KEY\` 是否已正確加載至 AI Studio 密鑰管理 Secrets 面板中）。"
        : "🚨 **Network Error:** I encountered a localized communication blackhole! Please verify your internet connection. (Or check if your `GEMINI_API_KEY` is loaded correctly in AI Studio Secrets).";
      
      const errorMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: "model",
        text: errorMsgText,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleClearChat = () => {
    setChatMessages([]);
  };

  return (
    <div id="app-root" className="app-container-bg text-slate-100 selection:bg-sky-500/30 selection:text-white min-h-screen flex flex-col justify-between overflow-hidden">
      
      {/* PAGE 1: THE SPACE HUB (Main Menu & AI Assistant) */}
      <div 
        id="page-space-hub" 
        style={{ display: currentView === "hub" ? "block" : "none" }}
        className="animate-in fade-in duration-300"
      >
        <HubView
          language={language}
          onChangeLanguage={setLanguage}
          onSelectScenario={handleSelectScenario}
          chatMessages={chatMessages}
          onSendMessage={handleSendMessage}
          isSendingChat={isSendingChat}
          onClearChat={handleClearChat}
        />
      </div>

      {/* PAGE 2: THE 3D SIMULATION ENGINE */}
      {/* We conditionalize mounting on state, which clears the Three.js viewport context elegantly when returning to Hub! */}
      {currentView === "simulation" && (
        <div 
          id="page-simulation-engine"
          className="animate-in fade-in duration-300"
        >
          <SimulationEngineView
            language={language}
            onChangeLanguage={setLanguage}
            scenario={selectedScenario}
            onBackToHub={handleBackToHub}
            isPaused={isPaused}
            onTogglePlay={() => setIsPaused(!isPaused)}
            timeSpeed={timeSpeed}
            onChangeTimeSpeed={setTimeSpeed}
            showOrbits={showOrbits}
            onToggleOrbits={() => setShowOrbits(!showOrbits)}
            selectedBody={selectedBody}
            onSelectBody={setSelectedBody}
          />
        </div>
      )}
    </div>
  );
}
