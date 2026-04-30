<div align="center">
  
  # 🪄 MagicBG
  **Professional Client-Side Background Removal Web App**
  
  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#how-it-works">How it Works</a> •
    <a href="#installation">Installation</a>
  </p>
  
  <sub>Built with ❤️ by **Ilham Rigan**</sub>
</div>

---

## 🚀 Overview

**MagicBG** is a state-of-the-art, privacy-first web application that allows users to instantly remove the background from any image. 

Unlike traditional background removal tools that upload your personal photos to a remote server, **MagicBG runs entirely in your browser**. By leveraging the power of WebAssembly (WASM) and on-device Machine Learning, your images never leave your device. 

**Zero server costs. Unlimited usage. 100% Privacy.**

## ✨ Features

- **🛡️ Privacy First**: 100% client-side processing. Your images are processed locally in your browser.
- **⚡ Blazing Fast**: Powered by WebAssembly and optimized ML models for near-instant results.
- **🎨 Premium UI/UX**: Designed with a sleek, modern, glassmorphism-inspired interface and micro-animations.
- **🎚️ Interactive Comparison**: Built-in draggable Before/After slider to easily compare results.
- **💾 HD Download**: Save your transparent PNGs in full resolution with a single click.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **ML Engine**: [@imgly/background-removal](https://img.ly/showcases/cesdk/web/background-removal/web) (Running via ONNX Runtime Web)
- **Styling**: Vanilla CSS (Custom Design System, Glassmorphism, CSS Variables)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🧠 How it Works

1. User drops an image into the browser.
2. The `@imgly/background-removal` library initializes the Machine Learning model via WebAssembly.
3. The AI segments the foreground from the background right inside the browser's memory.
4. An alpha mask is applied, rendering the background completely transparent.
5. The processed image is displayed via a Blob URL, ready to be downloaded.

## 📦 Installation & Local Setup

Want to run this project locally? Follow these simple steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/IlhamRichie/Remove-BG.git
   cd Remove-BG
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:5173` to see the magic happen!

---

<div align="center">
  <p>Created by <b>Ilham Rigan</b></p>
</div>
