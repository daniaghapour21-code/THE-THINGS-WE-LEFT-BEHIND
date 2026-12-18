import { gsap } from "gsap";

export class SceneEngine {
  constructor({ chapters, audio, archive, elements }) {
    this.chapters = chapters;
    this.audio = audio;
    this.archive = archive;
    this.el = elements;
    this.scenes = chapters.flatMap(chapter =>
      chapter.scenes.map(scene => ({ ...scene, chapterTitle: chapter.title, chapterId: chapter.id }))
    );
    this.index = 0;
    this.busy = false;
  }

  start() {
    const saved = this.archive.getProgress();
    this.index = Number.isInteger(saved) && saved >= 0 && saved < this.scenes.length ? saved : 0;
    this.render(this.index, false);
  }

  async goTo(index) {
    if (this.busy || index < 0 || index >= this.scenes.length) return;
    this.busy = true;
    await this.fadeOut();
    this.index = index;
    this.render(index, true);
    await this.fadeIn();
    this.busy = false;
  }

  async next() {
    if (this.index < this.scenes.length - 1) await this.goTo(this.index + 1);
  }

  render(index, animate) {
    this.archive.setProgress(index);
    const scene = this.scenes[index];
    this.el.scene.className = `scene ${scene.theme || "scene-room"}`;
    this.el.eyebrow.textContent = scene.eyebrow || scene.chapterTitle;
    this.el.title.textContent = scene.title;
    this.el.copy.innerHTML = "";
    this.el.action.innerHTML = "";
    this.el.chapter.textContent = scene.chapterId.toUpperCase();
    this.el.progress.textContent = `${String(index + 1).padStart(2, "0")} / ${String(this.scenes.length).padStart(2, "0")} SCENES`;
    (scene.lines || []).forEach(line => {
      const p = document.createElement("p");
      p.textContent = line;
      this.el.copy.appendChild(p);
    });

    if (scene.interaction) {
      const button = document.createElement("button");
      button.className = "primary-button";
      button.type = "button";
      button.textContent = scene.interaction.label;
      button.addEventListener("click", async () => {
        this.archive.mark(scene.interaction.id || scene.id);
        if (scene.interaction.type === "archive") {
          this.showArchive(scene.interaction);
        } else {
          await this.next();
        }
      });
      this.el.action.appendChild(button);
    } else if (index < this.scenes.length - 1) {
      const button = document.createElement("button");
      button.className = "primary-button";
      button.type = "button";
      button.textContent = "ادامه داستان";
      button.addEventListener("click", () => this.next());
      this.el.action.appendChild(button);
    } else {
      const button = document.createElement("button");
      button.className = "primary-button";
      button.type = "button";
      button.textContent = "شروع دوباره";
      button.addEventListener("click", () => {
        this.archive.reset();
        this.goTo(0);
      });
      this.el.action.appendChild(button);
    }

    if (scene.letter) this.renderLetter(scene.letter);
    if (scene.ambience) this.audio.setAmbience(scene.ambience);
    if (animate) gsap.set(this.el.scene, { clearProps: "opacity,y" });
  }

  renderLetter(letter) {
    const details = document.createElement("details");
    details.className = "letter-panel";
    const summary = document.createElement("summary");
    summary.textContent = "باز کردن نامه";
    const body = document.createElement("div");
    body.className = "letter-body";
    body.textContent = letter;
    details.append(summary, body);
    this.el.copy.appendChild(details);
  }

  showArchive(interaction) {
    const items = interaction.items || [];
    this.el.action.innerHTML = "";
    const panel = document.createElement("div");
    panel.className = "archive-grid";
    items.forEach(item => {
      const button = document.createElement("button");
      button.className = "archive-item";
      button.type = "button";
      button.innerHTML = `<span>${item.name}</span><small>${item.hint}</small>`;
      button.addEventListener("click", () => {
        this.archive.mark(item.id);
        const note = document.createElement("p");
        note.className = "archive-reveal";
        note.textContent = item.text;
        panel.querySelector(".archive-reveal")?.remove();
        panel.appendChild(note);
      });
      panel.appendChild(button);
    });
    const back = document.createElement("button");
    back.className = "text-button";
    back.textContent = "بازگشت به روایت";
    back.addEventListener("click", () => this.next());
    panel.appendChild(back);
    this.el.action.appendChild(panel);
  }

  fadeOut() {
    return new Promise(resolve => gsap.to(this.el.scene, { opacity: 0, y: 8, duration: 0.45, ease: "power2.inOut", onComplete: resolve }));
  }

  fadeIn() {
    return new Promise(resolve => gsap.fromTo(this.el.scene, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", onComplete: resolve }));
  }
}