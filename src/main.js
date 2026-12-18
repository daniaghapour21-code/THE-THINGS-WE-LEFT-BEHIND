import { SceneEngine } from "./scene-engine.js";
import { AudioEngine } from "./audio-engine.js";
import { initTransitions } from "./transitions.js";
import { Archive } from "./archive.js";
import { chapters } from "../chapters/index.js";

const audio = new AudioEngine();
const archive = new Archive();
const engine = new SceneEngine({
  chapters,
  audio,
  archive,
  elements: {
    scene: document.querySelector("#scene"),
    eyebrow: document.querySelector("#eyebrow"),
    title: document.querySelector("#scene-title"),
    copy: document.querySelector("#scene-copy"),
    action: document.querySelector("#scene-action"),
    chapter: document.querySelector("#chapter-indicator"),
    progress: document.querySelector("#progress-label")
  }
});

initTransitions(document.querySelector("#scene"));

document.querySelector("#sound-toggle").addEventListener("click", async () => {
  const enabled = await audio.toggle();
  document.querySelector("#sound-toggle").setAttribute("aria-pressed", String(enabled));
  document.querySelector("#sound-label").textContent = enabled ? "صدا روشن" : "صدا خاموش";
});

engine.start();
window.addEventListener("beforeunload", () => audio.destroy());