# Agrim Kasaju — Engineering Portfolio

Personal engineering portfolio showcasing applied projects in LLM fine-tuning and quantization, voice-activated AI orchestration, access control security, embedded edge ML, and Linux systems concurrency.

Built with **React**, **Vite**, **Tailwind CSS**, and dynamic project-driven CSS variables.

**Live Deployment:** [agrimkasaju.vercel.app](https://agrimkasaju.vercel.app)

## Featured Projects

1. **[Orion-Abliterated (LLM Fine-Tuning & Quantization)](https://github.com/agrimkasaju/orion-abliterated)** — 4-bit QLoRA cybersecurity alignment on Qwen3.5-9B and llama.cpp Q4_K_M quantization (7.1 GB to 5.4 GB) achieving 100% GPU offload at 32 tok/s decode and 8K context on an 8 GB Vulkan GPU.
2. **[Voice-Activated AI Desktop Assistant (Anubis)](https://github.com/agrimkasaju/Anubis)** — Asynchronous Python (asyncio) assistant integrating Gemini Live WebSocket, Groq LLM APIs, Playwright browser automation, custom 16 kHz ONNX wake-word detection, and a React/TypeScript/Vite companion PWA.
3. **[Secure User Account and Access Control System](https://github.com/agrimkasaju/bcrypt_password_hashing)** — Python authentication service with 12-round bcrypt hashing, 5-role RBAC across 2 isolated departments, Day/Night Admin windows, append-only JSON Lines audit logging, and STRIDE threat mitigations.
4. **[Smart Inventory System (Embedded/ML)](https://github.com/agrimkasaju/Smart-Inventory-System)** — EfficientDet-Lite0 TensorFlow Lite INT8 pipeline on Raspberry Pi with OpenCV (75% smaller footprint, 15-20 FPS), 50-pixel deduplication, and 5-node IoT integration with Firebase sync.
5. **[CPU Scheduling Simulator (C/C++)](https://github.com/agrimkasaju/Scheduler-Algorithm)** — FCFS, External Priority, and Round Robin schedulers in C on Linux over a 100-process PCB table, plus POSIX shared-memory/semaphore IPC and C++ condition-variable producer-consumer synchronization.

## Local Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

Configured for automated build and single-page application routing on Netlify via `netlify.toml` and `public/_redirects`.

---
© 2026 Agrim Kasaju. All rights reserved.
