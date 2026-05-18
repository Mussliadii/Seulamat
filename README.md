# 🚨 Seulamat: Offline-First Disaster Evacuation Assistant

![Seulamat Architecture](https://img.shields.io/badge/Gemma_4-Edge_AI-blue) ![Offline First](https://img.shields.io/badge/Status-Offline_First-success) ![Platform](https://img.shields.io/badge/Platform-PWA-orange)

> **Survival when the grid fails.** Seulamat is a high-fidelity disaster evacuation application engineered for the Gemma 4 Hackathon. It provides intelligent, congestion-aware routing and survival guidance using strictly on-device AI.

---

## 📖 The Problem
The 2004 Indian Ocean tsunami devastated Aceh, Sumatra, and seismologists warn that the region remains at high risk for future catastrophic events. Despite this looming threat, current disaster mitigation strategies remain heavily traditional and static, lacking dynamic response capabilities. When a disaster strikes, cellular networks and internet infrastructure are the first to collapse. Existing navigation and AI apps rely on the cloud, rendering them useless when people need them the most. Furthermore, panic often leads to crowd surges, trapping victims in deadly bottlenecks.

## 💡 Our Solution
**Seulamat** operates entirely offline. It uses a distilled **Gemma 4 Inference Engine** running directly on your device to reason through complex evacuation logic, guiding you away from danger and congestion without needing a single byte of internet data.

## 🔑 Key Features
* 🧠 **Pure Offline Gemma 4 Logic:** Zero cloud dependency. The AI reasons, translates, and plans routes on-device.
* 🗺️ **Congestion-Aware Routing:** Avoids high-density "Busy Zones" dynamically by analyzing simulated P2P Mesh-networked data.
* 🗣️ **Multilingual Survival Guidance:** Provides critical instructions in local languages like **Bahasa Aceh**, Indonesian, and English to ensure inclusivity for the elderly.
* 🔋 **Extreme Battery Saver:** A specialized mode that minimizes CPU/GPU load to keep the phone alive during extended survival scenarios.
* 📸 **Hazard Recognition:** Camera integration allows the AI to process environmental obstacles and recalculate paths instantly.

## 🛠️ Technical Stack
* **AI Core**: Gemma 4 (Distilled Edge-Inference Layer via `src/lib/gemma-engine.ts`)
* **Frontend**: React 19 + Vite + Tailwind CSS (Starbucks-inspired "Calm" UX)
* **Mapping**: Leaflet + OSRM (Offline Map Data enabled)
* **App Architecture**: Fully installable Progressive Web App (PWA)

## 📁 Repository Structure
```text
├── src/
│   ├── lib/
│   │   └── gemma-engine.ts       # Core local inference logic (Gemma 4)
│   ├── components/
│   │   ├── AIPanel.tsx           # UI for AI interaction and emergency SOS
│   │   ├── Map.tsx               # Interactive map with dynamic safety routes
│   │   └── StatusBar.tsx         # Critical system monitoring (Battery/Mesh)
│   └── ...
├── scratch/                      # Data preparation and simulation scripts
├── index.html
└── package.json
```

## 🌍 Social Impact
By prioritizing **offline capabilities** and **local dialects** (Bahasa Aceh), Seulamat ensures that the most vulnerable populations—especially those who are not digitally native or fluent in international languages—can receive lifesaving guidance with dignity and speed.

---
*Built with ❤️ and Gemma 4 for the 2026 Gemma 4 Hackathon.*
