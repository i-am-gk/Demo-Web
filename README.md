<div align="center">

# 👁️‍🗨️ Aural Sight — *Let Your Ears Guide Your Eyes*

### Offline AI-Powered Mobile Assistant & Interactive Web Showcase

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Flutter](https://img.shields.io/badge/Mobile_App-Flutter_%26_Dart-02569B?style=for-the-badge&logo=flutter&logoColor=white)](https://flutter.dev/)
[![TensorFlow Lite](https://img.shields.io/badge/AI-TensorFlow_Lite-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/lite)
[![MediaPipe](https://img.shields.io/badge/Gestures-MediaPipe-0097A7?style=for-the-badge)](https://developers.google.com/mediapipe)
[![100% Offline](https://img.shields.io/badge/Processing-100%25_On--Device-14B8A6?style=for-the-badge)](#)
[![FYP Award](https://img.shields.io/badge/FYP_Competition-4th_Position-F59E0B?style=for-the-badge&logo=trophy&logoColor=white)](https://fyp-evaluation.vercel.app/)

<p align="center">
  <strong>Empowering visually impaired individuals with 100% offline object detection, optical character recognition (OCR), touch-free hand gesture recognition, and intelligent voice interaction.</strong>
</p>

[🏆 Competition Results](https://fyp-evaluation.vercel.app/) · [✨ Core Features](#-core-features) · [⚙️ AI Pipeline](#️-ai-processing-pipeline) · [👨‍💻 Team & Contributions](#-team--contributions) · [🚀 Local Setup](#-getting-started)

</div>

---

## 🏆 Competition Recognition

> **Secured 4th Position in the Final Year Project (FYP) Competition**  
> Evaluated by **industry-level judges** at **COMSATS University Islamabad, Abbottabad Campus** (Department of Computer Science · Software Engineering, 2026).  
> 🔗 **Official University Published Results:** [fyp-evaluation.vercel.app](https://fyp-evaluation.vercel.app/)

---

## 🌟 About the Project

**Aural Sight** addresses the everyday independence challenges faced by millions of visually impaired individuals—navigating unfamiliar spaces, reading printed medicine labels/signs, and recognizing everyday objects—without requiring cloud connectivity, paid subscriptions, or compromising user privacy.

This repository hosts the **official interactive landing page & showcase web application** for Aural Sight, featuring:
- 📱 **Interactive App Screen Tour** showcasing real mobile UI screenshots (Home, Object Detection, OCR, Gestures, Settings)
- 🎬 **Live Interactive Demo Simulation** demonstrating real-time Object Detection, OCR scanning, and Gesture Control with timeline seeking & fullscreen support
- 🧠 **Animated AI Pipeline Visualization** illustrating the end-to-end voice-to-speech workflow
- ⚔️ **Competitive Comparison** contrasting Aural Sight against existing assistive tools (*TapTapSee* & *Seeing AI*)
- 🎨 **GPU-Optimized Particle & Aurora Canvas** paired with Lenis smooth scrolling and Framer Motion animations

---

## ✨ Core Features

| Icon | Module | Technology | Key Capabilities |
| :---: | :--- | :--- | :--- |
| 🎙️ | **Voice Assistant** | Custom Wake Word & On-Device NLP | Hands-free activation (*"Hey Alexa"*) and intent routing with zero internet required |
| 📷 | **Object Detection** | TensorFlow Lite & SSD MobileNet | Real-time detection across **80+ COCO object classes** with distance estimation |
| 📄 | **OCR Text Reader** | Google ML Kit OCR | Instant extraction and read-aloud of signs, menus, documents, and labels |
| ✋ | **Gesture Recognition** | MediaPipe Hands | Touch-free app control via **8 hand gesture commands** with confidence filtering |
| 🔊 | **Audio Feedback** | Text-to-Speech (TTS) | Instant, clear spoken announcements for every detection and state transition |
| 📳 | **Haptic Feedback** | Tactile Vibration Patterns | Reliable physical confirmation alerts so critical cues are never missed |

---

## ⚔️ Why Aural Sight?

| Feature | TapTapSee | Seeing AI | **Aural Sight** |
| :--- | :---: | :---: | :---: |
| **100% Offline Capability** | ❌ Cloud Only | ⚠️ Hybrid / Partial | ✅ **Fully On-Device** |
| **Real-Time Object Detection** | ⚠️ Delayed (Cloud) | ✅ Supported | ✅ **Millisecond Speeds** |
| **Offline OCR (Text Reading)** | ⚠️ Basic (Cloud) | ✅ Supported | ✅ **Instant & Accurate** |
| **Custom Gesture Recognition** | ❌ Not Available | ❌ Not Available | ✅ **Tailored for Blind** |
| **Intelligent Voice Assistant** | ❌ Basic VoiceOver | ⚠️ Basic Prompts | ✅ **Advanced AI Dialog** |

---

## ⚙️ AI Processing Pipeline

```mermaid
flowchart TD
    A["🎙️ Wake Word Detected<br/>(Hey Alexa)"] --> B["🗣️ Voice Recognition<br/>Command Understood"]
    B --> C["🧠 AI Decision Engine<br/>Processing Intent"]
    C --> D["🔀 Module Selection<br/>Routing to Service"]
    D --> E1["📷 Object Detection<br/>TFLite · SSD MobileNet"]
    D --> E2["📄 OCR Reader<br/>Google ML Kit"]
    D --> E3["✋ Gesture Recognition<br/>MediaPipe Hands"]
    E1 --> F["🔊 Text-to-Speech & Haptic Feedback<br/>Audio Response Delivered"]
    E2 --> F
    E3 --> F
```

---

## 🛠️ Technology Stack

### 📱 Aural Sight Mobile Application
- **Framework & Language:** Flutter, Dart
- **On-Device Machine Learning:** TensorFlow Lite (SSD MobileNet), Google ML Kit (OCR & Vision), MediaPipe (Hand Landmarks)
- **Model Training & Preprocessing:** Python, Google Colab
- **Local Persistence & Design:** Hive Database, Shared Preferences, Figma

### 🌐 Showcase Web Application (This Repo)
- **Frontend:** React `19.2`, Vite `8.1`, Tailwind CSS `4.3` (`@tailwindcss/vite`)
- **Animations & Smooth Scrolling:** Framer Motion `12.42`, Lenis `1.3`, GSAP `3.15` (`ScrollTrigger`), `react-type-animation`
- **Icons & Tooling:** Lucide React `1.25`, Oxlint `1.71`

---

## 🗺️ Future Scope

| Phase | Target | Milestone | Description |
| :---: | :---: | :--- | :--- |
| **Phase 1** | `2026 Q3` | 🌍 **Multi-Language Support** | Expand voice commands and OCR to support Urdu, Arabic, and regional languages |
| **Phase 2** | `2026 Q4` | 🧠 **Advanced AI Models** | Integrate custom-trained YOLO models for improved low-light detection accuracy |
| **Phase 3** | `2027 Q1` | 🛡️ **Cloud Sync (Optional)** | Optional zero-knowledge encrypted backup for preferences and accessibility profiles |
| **Phase 4** | `2027 Q2` | ⚡ **Real-time Navigation** | Offline GPS-based navigation with voice-guided turn-by-turn outdoor directions |
| **Phase 5** | `2027 Q3` | 👥 **Community Platform** | Open-source core AI models and build a developer community to extend capabilities |
| **Phase 6** | `2027 Q4` | 🕶️ **Wearable Integration** | Extend Aural Sight to smart glasses and earbuds for always-on hands-free assistance |

---

## 👨‍💻 Team & Contributions

> Built by **Software Engineering** students at **COMSATS University Islamabad, Abbottabad Campus** · Final Year Project 2026.

### 🎓 Student Development Team

<table>
  <tr>
    <td valign="top" width="33.3%">
      <h4>🔵 Ghani Abdul Rehman Khan</h4>
      <sub><strong>Lead Developer</strong> · Object Detection & Core AI Pipeline</sub>
      <ul>
        <li><strong>Object Detection Module:</strong> Engineered and integrated the real-time object detection module using TensorFlow Lite and SSD MobileNet.</li>
        <li><strong>Dataset Collection & Curation:</strong> Collected, organized, and annotated domain-specific datasets for model training and validation.</li>
        <li><strong>Model Training & Optimization:</strong> Trained and fine-tuned deep learning models for reliable on-device inference.</li>
        <li><strong>Core Pipeline Implementation:</strong> Architected and implemented the end-to-end execution pipeline connecting camera streams, inference engines, and audio feedback.</li>
      </ul>
      📧 <a href="mailto:ghanikhan1014@gmail.com">ghanikhan1014@gmail.com</a>
    </td>
    <td valign="top" width="33.3%">
      <h4>🔷 Sardar Hasnain Hamid</h4>
      <sub><strong>Mobile Developer</strong> · Gesture Recognition & Post-Processing</sub>
      <ul>
        <li><strong>Gesture Recognition Module:</strong> Designed and implemented the touch-free hand gesture recognition module powered by MediaPipe.</li>
        <li><strong>Dataset Collection:</strong> Collected and prepared hand-landmark and gesture sample data for interaction mapping.</li>
        <li><strong>Post-Processing Pipeline:</strong> Engineered the output post-processing pipeline to filter predictions, map confidence thresholds, and trigger responsive voice/UI actions.</li>
      </ul>
      📧 <a href="mailto:hasnainsardar869@gmail.com">hasnainsardar869@gmail.com</a>
    </td>
    <td valign="top" width="33.3%">
      <h4>🟢 Mahnoor Kalsoom</h4>
      <sub><strong>ML Engineer</strong> · OCR Module & Data Preprocessing</sub>
      <ul>
        <li><strong>Optical Character Recognition (OCR) Module:</strong> Developed and integrated the text recognition system using Google ML Kit OCR for real-time printed text-to-speech conversion.</li>
        <li><strong>Dataset Collection & Preparation:</strong> Gathered and structured datasets to support multi-modal feature development and evaluation.</li>
        <li><strong>Data Preprocessing Pipeline:</strong> Built the input preprocessing pipeline, handling image normalization, resizing, and frame formatting prior to model inference.</li>
      </ul>
      📧 <a href="mailto:mahnoorkalsoom512@gmail.com">mahnoorkalsoom512@gmail.com</a>
    </td>
  </tr>
</table>

### 🏛️ Project Supervision
- **Dr. Rabnawaz Jadoon** — *Primary Supervisor*, Department of Computer Science, COMSATS University Islamabad, Abbottabad Campus
- **Dr. Ahmed Saeed Khattak** — *Co-Supervisor*, Department of Computer Science, COMSATS University Islamabad, Abbottabad Campus

---

## 📁 Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                        # App screenshots, logo & visual media
│   ├── components/
│   │   ├── AnimatedBackground.jsx     # Offscreen-cached particle & aurora canvas
│   │   ├── Navbar.jsx                 # Sticky glass navigation bar & mobile menu
│   │   ├── HeroSection.jsx            # Hero banner, phone carousel & voice card
│   │   ├── ProblemSection.jsx         # Global blindness stats & daily challenges
│   │   ├── SolutionSection.jsx        # Interactive 6-module mobile showcase
│   │   ├── FeaturesSection.jsx        # 6 core AI accessibility modules
│   │   ├── ComparisonSection.jsx      # Aural Sight vs TapTapSee & Seeing AI
│   │   ├── PipelineSection.jsx        # Animated voice-to-speech AI pipeline
│   │   ├── WhySection.jsx             # Existing apps vs on-device innovation
│   │   ├── TechnologiesSection.jsx    # Mobile & ML technology stack grid
│   │   ├── DemoSection.jsx            # Interactive video simulation player
│   │   ├── TeamSection.jsx            # Students, detailed contributions & faculty
│   │   ├── FutureScopeSection.jsx     # 6-phase product roadmap timeline
│   │   ├── DownloadSection.jsx        # APK download CTA & requirements
│   │   ├── AchievementSection.jsx     # 4th position FYP recognition & results link
│   │   ├── DownloadModal.jsx          # Private APK repository access dialog
│   │   └── Footer.jsx                 # Links, 3-member Contact Us & campus info
│   ├── App.jsx                        # Lenis smooth scroll & root modal state
│   ├── index.css                      # Tailwind v4 theme, glassmorphism & keyframes
│   └── main.jsx                       # React entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` (tested on `v24.12.0`)
- **npm** `v9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd DEMO_WEB

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite development server with HMR |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run lint` | Runs `oxlint` across all source files |
| `npm run preview` | Previews the production build locally |

---

## 📦 APK Access

> 🔒 The Android APK (`Android 7.0+`, `~45 MB`, `Version 1.0`) is hosted in a **private GitHub repository**.  
> To request authorized download access, please reach out to any team member below.

---

## 📬 Contact Us

| Team Member | Role | Email |
| :--- | :--- | :--- |
| **Ghani Abdul Rehman Khan** | Lead Developer | [ghanikhan1014@gmail.com](mailto:ghanikhan1014@gmail.com) |
| **Mahnoor Kalsoom** | ML Engineer | [mahnoorkalsoom512@gmail.com](mailto:mahnoorkalsoom512@gmail.com) |
| **Sardar Hasnain Hamid** | Mobile Developer | [hasnainsardar869@gmail.com](mailto:hasnainsardar869@gmail.com) |

<div align="center">
  <br />
  <sub>Built with ❤️ by Software Engineering Students at <a href="https://comsats.edu.pk">COMSATS University Islamabad, Abbottabad Campus</a> · Final Year Project 2026</sub>
</div>
