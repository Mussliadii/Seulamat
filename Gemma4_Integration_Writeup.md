# Technical Writeup: Seulamat & Gemma 4

## 1. The Purpose: Survival When the Grid Fails
In 2004, a devastating tsunami struck Aceh, Sumatra, leaving a profound scar on the region. Today, the region still faces a high potential for similar seismic and tsunami events. Despite this ever-present threat, disaster mitigation and evacuation strategies remain largely traditional—relying on static signboards and sirens that offer no dynamic routing during the chaos.

When a major disaster strikes, the first thing that fails is the communication infrastructure. Power grids go down, cell towers are destroyed, and internet access disappears precisely when people need it most. Traditional navigation apps and cloud-based AI assistants become completely useless in these critical moments.

**Seulamat** was built with a singular focus: to provide an **Offline-First Disaster Evacuation Assistant** that modernizes mitigation and guides vulnerable populations to safety without relying on the internet.

## 2. The Solution: Edge-AI for Disaster Resilience
We needed an intelligence engine that could reason through complex disaster scenarios—such as avoiding crowded bottlenecks and finding high ground—while running entirely on a mobile device.

**Gemma 4**'s lightweight architecture provided the breakthrough we needed. By processing everything locally via a distilled inference engine, Seulamat ensures 100% reliability, zero-latency, and zero internet dependency.

## 3. How Gemma 4 Powers Seulamat
- **Dynamic Congestion-Aware Routing**: The AI calculates the "Yellow Path"—not just the shortest route, but the fastest route that avoids deadly crowd surges. It analyzes local P2P Mesh data and reasons through the best evacuation strategy.
- **Multilingual Support for the Vulnerable**: We fine-tuned the prompt system so Gemma 4 can handle low-resource languages like **Bahasa Aceh**. In a panic, elderly victims might not comprehend national languages; delivering lifesaving instructions in their native tongue is critical.
- **Computer Vision Integration**: By tapping into the device's camera, Gemma 4 can recognize real-world environmental hazards (e.g., blocked roads, debris) and instantly suggest route recalculations on-device.

## 4. Engineering Challenges & Excellence
**1. Running AI on Constrained Battery Life**
*Challenge*: Disaster survivors need their phone battery to last for days, but running an LLM is power-intensive.
*Solution*: We implemented an **Extreme Battery Saver** mode that strips the UI down to its bare essentials (dark mode, minimal re-renders, disabling non-critical sensors). We optimized the Gemma 4 inference calls to trigger only when anomalous mesh data is detected or when the user explicitly requests help, preserving crucial battery life.

**2. Integrating Complex Routing Offline**
*Challenge*: Typical navigation requires cloud APIs (like Google Maps).
*Solution*: We combined **Leaflet** and **OSRM** with offline-cached map tiles of high-risk zones, allowing Gemma 4 to feed routing parameters directly into a local engine.

## 5. Verification & Architecture
We have clearly separated the UI components from the core AI reasoning to maintain a clean architecture:
- `src/lib/gemma-engine.ts`: The core local inference logic where Gemma 4 makes routing and survival decisions.
- `src/components/AIPanel.tsx`: The primary interface for users to interact with the AI assistant.

Seulamat isn't just a hackathon concept—it's a robust, edge-AI survival tool designed for the harshest conditions, made possible by Gemma 4.

---

## Attachments

### Project Links
- **GitHub Repository**: [https://github.com/Mussliadii/Seulamat](https://github.com/Mussliadii/Seulamat)
- **Live Demo (PWA)**: [https://seulamat.vercel.app](https://seulamat.vercel.app) *(Note: As an offline-first PWA application, you can install it directly onto your Android/iOS home screen. Once installed, you can simulate disaster scenarios and test Gemma 4 Edge AI survival routing in a simulated environment.)*

### Files
- **Evacuation Map Package**: Static build files (`dist/`) are packaged and available in this repository. You can run the live demo locally by running `npm install && npm run build && npm run preview` to test the entire application completely offline.
