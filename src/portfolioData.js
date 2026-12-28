/**
 * Structured Portfolio Documents, Projects & VS Code Workspace Metadata
 * Zero emojis - pure technical and design integrity.
 */

export const PROJECTS_DATA = [
  {
    id: 'orionAbliterated',
    slug: 'orion-abliterated',
    tag: 'LLM Alignment & Quantization',
    title: 'Orion-Abliterated (LLM Fine-Tuning & Quantization)',
    period: 'Nov 2026 - Present',
    thesis:
      'Fine-tunes an abliterated Qwen3.5-9B model with 4-bit QLoRA and domain-calibrated Q4_K_M quantization to run 8K context at 100% GPU offload on an 8 GB Vulkan GPU.',
    description:
      'Defensive cybersecurity fine-tuning and quantization pipeline for an abliterated Qwen3.5-9B model. Uses QLoRA with periodic validation on unseen data and llama.cpp calibration-aware quantization to preserve alignment weights within an 8 GB VRAM budget, backed by automated serving scripts and Pytest hygiene checks.',
    metrics: [
      'Fine-tuned an abliterated Qwen3.5-9B model via 4-bit Quantized Low-Rank Adaptation (QLoRA) for cybersecurity alignment, checking validation loss every 25 steps on 5% unseen data to verify generalization over memorization plus 5 refusal/JSON checks.',
      'Quantized merged weights from 7.1 GB to 5.4 GB (Q4_K_M) in llama.cpp using domain calibration data to preserve critical weights, achieving 100% GPU offload at 32 tok/s decode and 8K context on an 8 GB Vulkan GPU.',
      'Created Bash serving/benchmark scripts and 6 automated Pytest checks enforcing notebook integrity and secret hygiene while curating a defensive cybersecurity dataset to evaluate security-alignment behavior.'
    ],
    tech: ['Python', 'QLoRA', 'llama.cpp', 'Vulkan', 'Bash', 'Pytest'],
    githubUrl: 'https://github.com/agrimkasaju/orion-abliterated',
    media: {
      poster: '/demos/orion-abliterated.webp',
      webm: '/demos/orion-abliterated.webm',
      mp4: '/demos/orion-abliterated.mp4',
      width: 960,
      height: 540,
      alt: 'Orion-Abliterated LLM fine-tuning and Vulkan quantization benchmark demo'
    }
  },
  {
    id: 'anubis',
    slug: 'anubis',
    tag: 'AI & Agentic Systems',
    title: 'Voice-Activated AI Desktop Assistant (Anubis)',
    period: 'Jun 2026 - Present',
    thesis:
      'Streams 16 kHz audio through a custom ONNX wake-word model with a 2-second RMS ring buffer to trigger an asyncio orchestrator managing 20+ local tools and a React/Vite PWA.',
    description:
      'Asynchronous Python desktop assistant integrating Gemini Live WebSocket, Groq LLM APIs, and Playwright browser automation. Pairs low-overhead edge wake-word detection with a token-authenticated companion PWA and lock-protected JSON IPC for approval and upload workflows.',
    metrics: [
      'Architected an asynchronous Python (asyncio) desktop assistant integrating Gemini Live WebSocket, Groq LLM APIs, and Playwright browser automation to autonomously orchestrate 20+ modular local system tools and background processes.',
      'Trained and deployed a custom ONNX wake-word model on 16 kHz streaming audio, tracking room background Root Mean Square (RMS) amplitude with a 2-second audio buffer to skip idle inference without cutting off speech.',
      'Built a React, TypeScript, and Vite companion Progressive Web App (PWA) backed by a multithreaded Python HTTP server using token authentication and lock-protected JSON inter-process communication (IPC) files to coordinate approval and upload workflows.'
    ],
    tech: ['Python', 'asyncio', 'ONNX Runtime', 'openWakeWord', 'WebSockets', 'Playwright', 'React', 'TypeScript', 'Vite'],
    githubUrl: 'https://github.com/agrimkasaju/Anubis',
    media: {
      poster: '/demos/anubis.webp',
      webm: '/demos/anubis.webm',
      mp4: '/demos/anubis.mp4',
      width: 960,
      height: 540,
      alt: 'Anubis voice-activated AI desktop assistant and companion PWA demo'
    }
  },
  {
    id: 'secureRbac',
    slug: 'secure-rbac',
    tag: 'Cybersecurity & Auth',
    title: 'Secure User Account and Access Control System',
    period: 'Jan 2025 - Apr 2025',
    thesis:
      'Enforces 5-role RBAC across 2 isolated departments with 12-round bcrypt hashing, Day/Night Admin access windows, and append-only JSON Lines audit logging.',
    description:
      'Python authentication and authorization service built around STRIDE threat modeling. Combines salted bcrypt credential protection, time-bounded administrative privileges, and immutable JSONL event trails verified by automated acceptance tests.',
    metrics: [
      'Designed a Python authentication service with bcrypt (12 salt rounds) and 5 role-based access control (RBAC) roles across 2 isolated departments, enforcing password complexity rules and Day/Night Admin access windows.',
      'Implemented append-only JSON Lines audit logging recording ISO timestamps, user IDs, target files, and granted/denied outcomes across logins, failed auth, file views, and edits.',
      'Mitigated 4 STRIDE threat categories (Spoofing, Repudiation, Information Disclosure, and Elevation of Privilege) and verified registration, authentication, permissions, time windows, and audit logging with 6 automated acceptance tests.'
    ],
    tech: ['Python', 'Bcrypt', 'RBAC', 'JSON Lines', 'STRIDE', 'Pytest'],
    githubUrl: 'https://github.com/agrimkasaju/bcrypt_password_hashing',
    media: {
      poster: '/demos/secure-rbac.webp',
      webm: '/demos/secure-rbac.webm',
      mp4: '/demos/secure-rbac.mp4',
      width: 960,
      height: 540,
      alt: 'Secure User Account and RBAC authentication audit system demo'
    }
  },
  {
    id: 'smartInventory',
    slug: 'smart-inventory',
    tag: 'Embedded & Edge AI',
    title: 'Smart Inventory System (Embedded/ML)',
    period: 'Jan 2025 - Apr 2025',
    thesis:
      'Runs INT8-quantized EfficientDet-Lite0 on Raspberry Pi with 50-pixel spatial deduplication to sync edge object counts to Firebase only on state changes.',
    description:
      'Distributed 5-node Raspberry Pi IoT inventory system combining computer vision, load-cell sensing, ultrasonic distance measurement, and I2C hardware alerts. Post-training INT8 quantization cuts model memory footprint by 75% for edge deployment.',
    metrics: [
      'Integrated an INT8-quantized EfficientDet-Lite0 TensorFlow Lite pipeline on Raspberry Pi with OpenCV, cutting model memory footprint by 75% for real-time edge object detection.',
      'Filtered duplicate object detections within 50 pixels and updated Firebase Realtime Database only when item counts changed, preventing double-counting and redundant cloud writes.',
      'Coordinated integration across a 5-node distributed Raspberry Pi IoT architecture (AI vision, web GUI, load-cell scale, ultrasonic sensor, I2C LCD/buzzer alerts) within a 4-member Agile team with per-module hardware verification tests.'
    ],
    tech: ['Raspberry Pi', 'TensorFlow Lite', 'EfficientDet-Lite0', 'OpenCV', 'INT8 Quantization', 'Firebase'],
    githubUrl: 'https://github.com/agrimkasaju/Smart-Inventory-System',
    media: {
      poster: '/demos/smart-inventory.webp',
      webm: '/demos/smart-inventory.webm',
      mp4: '/demos/smart-inventory.mp4',
      width: 960,
      height: 540,
      alt: 'Smart Inventory System edge vision and Raspberry Pi IoT demo',
      badge: 'Early Prototype Demo',
      note: 'Early prototype demo from an initial unoptimized build — does not reflect final production performance.'
    }
  },
  {
    id: 'cpuScheduler',
    slug: 'cpu-scheduler',
    tag: 'Systems & Concurrency',
    title: 'CPU Scheduling Simulator (C/C++)',
    period: 'Sep 2024 - Dec 2024',
    thesis:
      'Simulates FCFS, External Priority, and Round Robin scheduling over a 100-process PCB table alongside lock-safe POSIX shared-memory IPC and condition-variable worker handoffs.',
    description:
      'Linux systems concurrency and scheduling benchmark suite written in C and C++. Models kernel-level dispatch across 6 memory partitions, synchronizes 5 worker processes via POSIX semaphores without deadlock, and coordinates 20 producer-consumer handoffs using mutexes and condition variables.',
    metrics: [
      'Implemented First-Come, First-Served (FCFS), External Priority, and Round Robin CPU schedulers in C on Linux with a 100-process Process Control Block (PCB) table and 6 partitions, benchmarking 10+ traces in Bash.',
      'Built 5 concurrent worker processes in C synchronized over POSIX shared memory and semaphores across 20 shared records x 3 rounds, releasing adjacent lock pairs before work execution to prevent race conditions, deadlock, and livelock.',
      'Designed a thread-safe C++ producer-consumer buffer using mutexes and condition variables so worker threads sleep until notified rather than spinning, coordinating 20 handoff cycles cleanly.'
    ],
    tech: ['C', 'C++', 'Linux (POSIX APIs)', 'POSIX Threads', 'Semaphores', 'Shared Memory', 'Bash'],
    githubUrl: 'https://github.com/agrimkasaju/Scheduler-Algorithm',
    media: {
      poster: '/demos/cpu-scheduler.webp',
      webm: '/demos/cpu-scheduler.webm',
      mp4: '/demos/cpu-scheduler.mp4',
      width: 960,
      height: 540,
      alt: 'CPU Scheduling Simulator and POSIX concurrency benchmark demo'
    }
  }
]

export const WORKSPACE_DOCS = {
  about: {
    id: 'about',
    filename: 'ABOUT_ME.md',
    relativePath: '~/kasaju/ABOUT_ME.md',
    breadcrumbs: ['portfolio', 'docs', 'ABOUT_ME.md'],
    iconType: 'markdown',
    iconColor: '#38bdf8', // Blue
    language: 'Markdown',
    encoding: 'UTF-8',
    title: 'Agrim Kasaju',
    subtitle: "B.Eng Computer Systems Engineering @ Carleton University (Sep 2022 - Apr 2028) · GPA 3.33/4.0 · Dean's Honour List (2024-2025)",
    summary: 'Fourth-year co-op student returning to studies after internship, with production experience in ZTP/BootZ provisioning, mTLS X.509 verification, C#/.NET/Go systems software, and edge AI deployment.',
    philosophy: {
      tag: '// Architectural Philosophy',
      text: 'High-throughput, low-latency execution that survives hostile edge environments, high thread contention, and deterministic timing constraints.'
    },
    coreStack: [
      'C/C++',
      'Go',
      'Python',
      'C# / .NET',
      'QLoRA / llama.cpp',
      'ONNX / TFLite INT8',
      'mTLS / ZTP / gRPC'
    ],
    sections: [
      {
        heading: '## Engineering Background & Systems Philosophy',
        paragraphs: [
          'At Lumentum, I work as a Software Developer (Co-op) building ZTP/BootZ firmware provisioning APIs (cutting unit image setup time by 20-30%), C#/Go/SQLite Prototext config watchers (cutting storage overhead by 88%), Python mTLS X.509 verification workflows across 1-2 DUTs, 40+ Pytest GitHub Actions CI/CD suites, and 50+ C#/.NET and Python gRPC test suites (reducing manual regression duration by 35%).',
          'My technical approach prioritizes systems-level determinism, minimal memory footprint, lock-safe IPC, and rigorous verification under real hardware and security constraints.'
        ]
      },
      {
        heading: '### Academic Highlights & Systems Coursework',
        coursework: [
          {
            title: 'Introduction to Network and Software Security (Jan 2025 - Apr 2025)',
            desc: 'Bash iptables stateful packet filtering across Docker Linux bridge networks (TCP/UDP/SSH) and syslog brute-force intrusion analysis.'
          },
          {
            title: 'Computer Systems Design (Jan 2025 - Apr 2025)',
            desc: 'Bare-metal C ISRs on Xilinx Zynq-7000 (ARM Cortex-A9) for UART 115200, I2C 400 kHz, SPI, 32.768 kHz clock; custom Verilog RTL peripherals in AMD Vivado with AXI memory-mapped registers.'
          },
          {
            title: 'Real-Time Systems (Sep 2024 - Dec 2024)',
            desc: 'Bare-metal C fixed-priority preemptive scheduling (Rate-Monotonic & EDF) on TI MSP432 with mutex priority inheritance protocols.'
          }
        ]
      }
    ]
  },
  experience: {
    id: 'experience',
    filename: 'EXPERIENCE.md',
    relativePath: '~/kasaju/EXPERIENCE.md',
    breadcrumbs: ['portfolio', 'docs', 'EXPERIENCE.md'],
    iconType: 'markdown',
    iconColor: '#34d399', // Emerald
    language: 'Markdown',
    encoding: 'UTF-8',
    title: 'Professional Experience',
    subtitle: 'Production software engineering, verification infrastructure & systems deployment',
    roles: [
      {
        company: 'Lumentum',
        logo: '/logos/lumentum.svg',
        role: 'Software Developer (Co-op)',
        period: 'May 2026 - Present',
        location: 'Ottawa, ON',
        bullets: [
          {
            prefix: 'Zero-Touch Provisioning (ZTP/BootZ): ',
            text: 'Created a ZTP/BootZ API to fetch firmware images, compute SHA-256 hashes, and generate strict Prototext configurations, preventing malformed parameter failures and ',
            highlight: 'cutting unit image setup time by 20-30%.'
          },
          {
            prefix: 'Prototext Schema & Snapshot Watcher: ',
            text: 'Diagnosed a firmware-image and cryptographic-hash Prototext schema defect and built a C# filesystem watcher to capture edits and validate config updates with Go/SQLite snapshot isolation, ',
            highlight: 'cutting storage overhead by 88%.'
          },
          {
            prefix: 'Mutual TLS (mTLS) Verification: ',
            text: 'Architected Python mTLS verification workflows across a host PC and 1-2 devices under test (DUTs) to validate CA, intermediate, and leaf X.509 certificates, ',
            highlight: 'catching a chained vs. unchained leaf-certificate mismatch before production.'
          },
          {
            prefix: 'CI/CD Security Validation: ',
            text: 'Automated 40+ Pytest security validation suites integrated with GitHub Actions CI/CD for device enrollment, ',
            highlight: 'verifying certificate provisioning chains and isolating gRPC endpoint failures.'
          },
          {
            prefix: 'OO C#/.NET OCS Test Abstractions: ',
            text: 'Engineered object-oriented C#/.NET test abstractions for logging, Optical Circuit Switch (OCS) cross-connection, and firmware update validation, ',
            highlight: 'reducing manual regression test duration by 35%.'
          },
          {
            prefix: 'Automated gRPC Test Suites: ',
            text: 'Developed 50+ C# and Python test suites with automated gRPC command execution to streamline proprietary OCS feature and firmware upgrade validation, ',
            highlight: 'isolating regressions prior to release.'
          }
        ]
      }
    ]
  }
}
