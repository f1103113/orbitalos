import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Retrieve Gemini API key from environment
const apiKey = process.env.GEMINI_API_KEY || "YOUR_API_KEY_HERE";

// Initialize Gemini API client on server-side only to protect credentials
const ai = new GoogleGenAI({
  apiKey: apiKey === "YOUR_API_KEY_HERE" ? "" : apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Primary endpoint for the AI Space Guide chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, language } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Gracefully handle missing API API key with robust astrophysics-enriched educational fallback
    if (apiKey === "YOUR_API_KEY_HERE" || !process.env.GEMINI_API_KEY) {
      if (language === "zh-TW") {
        return res.json({
          text: `### 歡迎來到您的太空指揮中心 AI 導師！ 🌌
          
我是您的**天文物理學教授機器人**。目前在 Google AI Studio 的 **Settings > Secrets** 面板中尚未設定 API 金鑰（即 \`GEMINI_API_KEY\`），因此我目前正運行在基本教學示範模式！

一旦您在 Secrets 設定好 API 金鑰，我將能完全啟用 **gemini-3.5-flash** 的超強能力，回答您提出的一切極其複雜的天文、太空探索、以及宇宙力學問題。

同時，這裡為您準備了我們模擬系統中各場景的簡要導覽：

1.  **完整太陽系模型：** 演示**克卜勒天體軌道力學**。內側行星公轉軌道極近且公轉時速呈指數型飛速前進（符合 $T = a^{1.5}$ 定律），星體在美麗的橢圓軌道上運行。快瞧瞧最內側的水星速度，以及土星那標緻的金屬傾斜光環！
2.  **木星與伽利略衛星：** 演示著名的 **1:2:4 拉普拉斯軌道共振**。在**甘尼美德**公轉 1 圈的時間內，**歐羅巴**剛好完成 2 圈，而最內側的**埃歐**則精確地完成了 4 圈。在真實模擬中，您可以見證這場美妙的萬有引力同步之舞！
3.  **地月系統：** 動態呈現雙天體**共同質心**概念。月球並不只是繞著地球正中心旋轉；相反，兩顆星體一同圍繞著彼此共同的宇宙質量平衡點（質心）運行。由於地球質量極大（約為月球的 $81$ 倍），此質心點位於地球地殼與地函深處（約地表之下 $1,700$ 公里）。
4.  **火星及其不規則衛星：** 揭秘火星身邊那兩顆不規則的奇特小行星：**火衛一**與**火衛二**。火衛一的超低公轉軌道軌跡傲視全太陽系，繞火星一圈僅需短短 7 小時 39 分鐘！而外圍的火衛二則是以平穩慢速的 30 小時安靜守護。
5.  **當星系碰撞之時：** 以多粒子動態展現未來 45 億年後**銀河系**與**仙女座星系**合併（仙女銀河星系）的宏偉歷程。在強大引力引導下拉扯下，1600 個模擬恆星質點會激盪成潮汐尾演化與星暴熱浪，同時也透過漫長星際真空距離告訴我們，為什麼個別恆星在星系相撞時幾乎完全不會發生實體碰撞！

若您想要提問更多或啟用完整功能，歡迎添加您的 API 金鑰並在下方與我暢聊！ 🌠`
        });
      }

      return res.json({
        text: `### Welcome to your Space Hub AI Guide! 🌌
 
I am your **Astronomy Teacher chatbot**. Currently, there is no Gemini API key configured in the **Settings > Secrets** panel of Google AI Studio (under \`GEMINI_API_KEY\`), so I am running in educational fallback mode!
 
Once you add your API key, I will be fully powered by **gemini-3.5-flash** to answer any complex astronomy, celestial coordinates, or astrophysics question you can think of.
 
In the meantime, here is a quick guide to our simulator's scenarios:
 
1.  **Full Solar System:** Demonstrates **Keplerian Orbital Mechanics**. Inner planets orbit much closer and exponentially faster ($T = a^{1.5}$) in beautiful Keplerian elliptical paths around the Sun. Look at Mercury's higher speed and Saturn's signature tilted rings!
2.  **Jupiter's Galilean Moons:** Showcases the fascinating **1:2:4 Laplace Orbital Resonance**. In the time **Ganymede** makes 1 complete orbit, **Europa** makes exactly 2, and **Io** completes exactly 4 orbits. Observe this rhythmic dance of gravity in real-time!
3.  **Earth-Moon System:** Illustrates the **Barycenter** concept. The Moon doesn't center-orbit Earth; instead, both bodies orbit their common center of mass (the barycenter), which rests approximately $1,700$ kilometers below Earth's surface due to Earth's superior mass ($~81$ times greater).
4.  **Mars and Its Moons:** Details **Phobos** and **Deimos**, Martian potato-shaped moons. Phobos orbits closer to Mars than any other known satellite configuration, whipping around the planet in just 7 hours and 39 minutes, while outer Deimos has a 30-hour stable pace.
5.  **When Galaxies Collide:** Visualizes the future merger of the **Milky Way** and **Andromeda** galaxies in 4.5 billion years. Showcases gravity pulling 1,600 stars into spectacular tidal waves and dynamic starburst formations, while demonstrating why stars never physically collide owing to immense stellar gaps!
 
Would you like to explore one of these simulations or configure your API key to ask more? 🌠`
      });
    }

    // Structure conversation history for Gemini multi-turn format
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.text }]
        });
      });
    }

    // Append the user's latest query
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    let systemInstruction = "You are an enthusiastic, friendly, and highly knowledgeable astrophysics professor and space exploration teacher. Your mission is to tutor the user on astronomy topics and teach them about the orbital mechanics demonstrated in this Simulator. The simulator offers five scenes: 1) The Full Solar System (8 planets orbiting the Sun in elliptical paths where speed depends on Kepler's Third Law $T = a^{1.5}$, Saturn has rings), 2) Jupiter's Galilean Moons (Io, Europa, Ganymede sharing an elegant 1:2:4 Laplace orbital resonance), 3) The Earth-Moon System (orbiting a common Barycenter located slightly within the Earth's crust), 4) Mars and its potato moons Phobos and Deimos (rapid orbital speeds, potato shapes scale, capture origins), and 5) When Galaxies Collide (Milky Way and Andromeda merging over 4.5B years, tidal tails distortion, 1,600 gravity-pulled particles, virtual absence of individual star collisions). Use rich markdown, clean bullet points, bold key terms, and occasional fun equations or celestial analogies to explain space-science concepts. Keep answers inspiring and highly informative!";
    if (language === "zh-TW") {
      systemInstruction += " CRITICAL REQUIREMENT: Speak and write your entire response strictly in Traditional Chinese as used in Taiwan (using local Taiwanese phraseology like 克卜勒, 質心, 埃歐, 歐羅巴, 甘尼美德, 星暴, 仙女座星系, formatting with clear bullet points and mathematical markdown equations, keeping terms consistent with typical scientific textbooks in Taiwan).";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API server routing error:", error);
    res.status(500).json({ error: error.message || "Failed to process question via Gemini API" });
  }
});

// Serve static assets in production, hook Vite dev middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully initialized. Direct all ingress to Port ${PORT}`);
  });
}

startServer();
