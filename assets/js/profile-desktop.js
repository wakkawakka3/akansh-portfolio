(() => {
  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "profile-desktop-launcher";
  launcher.setAttribute("aria-label", "Open @akansh desktop");
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "profile-desktop-dialog");

  const mascotMarkup = (className) => {
    const holder = document.createElement("span");
    holder.className = className;
    holder.setAttribute("aria-hidden", "true");
    [
      ["light", "assets/images/mascot-light.png"],
      ["dark", "assets/images/mascot-dark.png"]
    ].forEach(([theme, source]) => {
      const image = document.createElement("img");
      image.className = `profile-mascot profile-mascot--${theme}`;
      image.src = source;
      image.alt = "";
      image.draggable = false;
      holder.appendChild(image);
    });
    return holder;
  };

  launcher.appendChild(mascotMarkup("profile-launcher-mascot"));
  document.body.appendChild(launcher);

  const folderIcon = (terminal = false) => `
    <span class="profile-desktop-glyph" aria-hidden="true">
      <svg viewBox="0 0 84 64">
        <path fill="#008fe3" d="M5 9c0-3 2-5 5-5h22l8 8h34c3 0 5 2 5 5v8H5z"/>
        <path fill="#079be9" d="M4 20c0-3 2-5 5-5h66c3 0 5 2 5 5v34c0 3-2 5-5 5H9c-3 0-5-2-5-5z"/>
        <path fill="#0788d0" d="M5 25h74v29c0 3-2 5-5 5H10c-3 0-5-2-5-5z"/>
        <path fill="#fff" fill-opacity=".12" d="M9 19h65c3 0 5 2 5 5H5c0-3 1-5 4-5z"/>
      </svg>
      ${terminal ? '<span class="profile-terminal-badge">›_</span>' : ""}
    </span>`;

  const imageFolderIcon = (sources) => `
    <span class="profile-image-folder-icon" aria-hidden="true">
      <svg class="profile-image-folder-shell" viewBox="0 0 84 64">
        <path fill="#008fe3" d="M5 9c0-3 2-5 5-5h22l8 8h34c3 0 5 2 5 5v8H5z"/>
        <path fill="#079be9" d="M4 20c0-3 2-5 5-5h66c3 0 5 2 5 5v34c0 3-2 5-5 5H9c-3 0-5-2-5-5z"/>
        <path fill="#fff" fill-opacity=".12" d="M9 19h65c3 0 5 2 5 5H5c0-3 1-5 4-5z"/>
      </svg>
      <span class="profile-image-folder-stack">
        ${sources.map((source, index) => `
          <img class="profile-image-folder-preview profile-image-folder-preview--${["back", "middle", "front"][index]}" src="${source}" alt="" />
        `).join("")}
      </span>
      <svg class="profile-image-folder-front" viewBox="0 0 84 64">
        <path fill="#0788d0" d="M5 25h74v29c0 3-2 5-5 5H10c-3 0-5-2-5-5z"/>
      </svg>
    </span>`;

  const photoFolderIcon = imageFolderIcon([
    "assets/images/moment-01.jpg",
    "assets/images/moment-02.jpg",
    "assets/images/moment-03.jpg"
  ]);
  const artworkFolderIcon = imageFolderIcon([
    "assets/images/moment-02.jpg",
    "assets/images/poster-joji.jpeg",
    "assets/images/poster-eminem.jpeg"
  ]);

  const fileIcon = `
    <span class="profile-file-icon" aria-hidden="true">
      <svg viewBox="0 0 84 64">
        <path fill="#f3f4f5" d="M21 3h29l16 16v39c0 2-2 4-4 4H21c-2 0-4-2-4-4V7c0-2 2-4 4-4z"/>
        <path fill="#d9dde1" d="M50 3v12c0 3 2 5 5 5h11z"/>
        <path fill="#c6d3dd" d="M25 29h32v2H25zm0 7h32v2H25zm0 7h26v2H25z"/>
      </svg>
    </span>`;

  const pixelWordmark = (word) => {
    const glyphs = {
      A: ["01110", "11011", "11011", "11111", "11011", "11011", "11011"],
      K: ["11011", "11011", "11110", "11100", "11110", "11011", "11011"],
      N: ["11011", "11111", "11111", "11111", "11111", "11011", "11011"],
      S: ["01111", "11000", "11000", "01110", "00011", "00011", "11110"],
      H: ["11011", "11011", "11011", "11111", "11011", "11011", "11011"]
    };
    const blocks = [...word].map((character, characterIndex) => {
      return glyphs[character].map((row, y) => [...row].map((pixel, x) => {
        if (pixel !== "1") return "";
        return `<rect x="${characterIndex * 6 + x + 0.12}" y="${y + 0.08}" width="0.76" height="0.84"/>`;
      }).join("")).join("");
    }).join("");
    return `<svg class="profile-terminal-wordmark" viewBox="0 0 ${word.length * 6 - 1} 7" role="img" aria-label="${word}"><g fill="currentColor">${blocks}</g></svg>`;
  };

  const avatar = mascotMarkup("profile-desktop-avatar").outerHTML;
  const template = document.createElement("template");
  template.innerHTML = `
    <div class="profile-desktop-overlay" hidden>
      <section class="profile-desktop-dialog" id="profile-desktop-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-desktop-name">
        <header class="profile-desktop-header">
          ${avatar}
          <h2 class="profile-desktop-name" id="profile-desktop-name">@akansh</h2>
          <button class="profile-desktop-close" type="button" aria-label="Close @akansh desktop">×</button>
        </header>
        <div class="profile-desktop-screen">
          <div class="profile-desktop-icons" aria-label="Workspace items">
            <button class="profile-desktop-icon" type="button" data-app="terminal">${folderIcon(true)}<span>terminal</span></button>
            <button class="profile-desktop-icon" type="button" data-app="photos">${photoFolderIcon}<span>photos</span></button>
            <button class="profile-desktop-icon" type="button" data-app="artworks">${artworkFolderIcon}<span>artworks</span></button>
            <button class="profile-desktop-icon" type="button" data-app="about">${fileIcon}<span>me.md</span></button>
          </div>
          <section class="profile-app-window" aria-labelledby="profile-app-title" hidden>
            <header class="profile-app-titlebar">
              <nav class="profile-app-breadcrumb" aria-label="Current folder">
                <button class="profile-app-home" type="button" aria-label="Back to desktop">
                  <span class="profile-home-arrow" aria-hidden="true">‹</span>
                  <img class="profile-app-home-avatar" src="assets/images/mascot-light.png" alt="" />
                  <span>@akansh</span>
                </button>
                <span aria-hidden="true">/</span>
                <span class="profile-app-folder">${folderIcon()}<span id="profile-app-title"></span></span>
              </nav>
            </header>
            <div class="profile-app-content"></div>
          </section>
        </div>
      </section>
    </div>`;
  const overlay = template.content.firstElementChild;
  document.body.appendChild(overlay);

  const appWindow = overlay.querySelector(".profile-app-window");
  const desktopDialog = overlay.querySelector(".profile-desktop-dialog");
  const appTitle = overlay.querySelector("#profile-app-title");
  const appContent = overlay.querySelector(".profile-app-content");
  const closeButton = overlay.querySelector(".profile-desktop-close");
  let previousFocus = null;
  let appTrigger = null;
  let closeTimeout = 0;
  let lightbox = null;
  let lightboxImages = [];
  let lightboxIndex = 0;
  let lightboxTrigger = null;
  let lightboxZoom = 100;

  const views = {
    photos: {
      title: "photos",
      content: `
        <div class="profile-photos">
          <div class="profile-gallery profile-photos-gallery" aria-label="Photo gallery">
            <img src="assets/images/moment-01.jpg" alt="Photo from Akansh’s portfolio, 1" draggable="false" tabindex="0" role="button" aria-label="Open full-size photo 1" />
            <img src="assets/images/moment-02.jpg" alt="Photo from Akansh’s portfolio, 2" draggable="false" tabindex="0" role="button" aria-label="Open full-size photo 2" />
            <img src="assets/images/moment-03.jpg" alt="Photo from Akansh’s portfolio, 3" draggable="false" tabindex="0" role="button" aria-label="Open full-size photo 3" />
          </div>
        </div>`
    },
    artworks: {
      title: "artworks",
      content: `
        <div class="profile-gallery profile-artworks" aria-label="Artwork gallery">
          <img src="assets/images/poster-eminem.jpeg" alt="Eminem poster for The Death of Slim Shady (Coup de Grâce)" draggable="false" tabindex="0" role="button" aria-label="Open full-size artwork 1" />
          <img src="assets/images/poster-joji.jpeg" alt="Joji music poster" draggable="false" tabindex="0" role="button" aria-label="Open full-size artwork 2" />
        </div>`
    },
    about: {
      title: "me.md",
      content: `
        <article class="profile-document">
          <div class="profile-document-avatar">
            <img src="assets/images/mascot-light.png" alt="" />
          </div>
          <table class="profile-document-meta">
            <tbody>
              <tr><th colspan="2">@AKANSH</th></tr>
              <tr><th colspan="2">“PERSONAL WEBSITE”</th></tr>
              <tr><th scope="row">FOCUS</th><td>Development &amp; design</td></tr>
              <tr><th scope="row">STUDY</th><td>Computer Engineering · KIIT University</td></tr>
              <tr><th scope="row">STATUS</th><td>Open to work</td></tr>
            </tbody>
          </table>
        </article>`
    },
    terminal: {
      title: "terminal",
      content: `
        <div class="profile-terminal">
          <div class="profile-terminal-header">
            ${pixelWordmark("AKANSH")}
            <div class="profile-terminal-status-list" role="group" aria-label="Terminal status and command hint">
              <p class="profile-terminal-line profile-terminal-status">STATUS ........ ONLINE</p>
              <p class="profile-terminal-line profile-terminal-status">CMDS .......... help, ls</p>
            </div>
          </div>
          <div class="profile-terminal-output" role="log" aria-live="polite"></div>
          <form class="profile-terminal-form">
            <label class="profile-terminal-prompt" for="profile-terminal-input">visitor@akansh:~$</label>
            <input class="profile-terminal-input" id="profile-terminal-input" autocomplete="off" spellcheck="false" aria-label="Enter a terminal command" placeholder="type a command..." />
            <button class="profile-terminal-send" type="submit" aria-label="Run command">↑</button>
          </form>
        </div>`
    }
  };

  const appendTerminalLine = (output, text, isCommand = false) => {
    const line = document.createElement("p");
    line.className = "profile-terminal-line";
    if (isCommand) {
      const prompt = document.createElement("span");
      prompt.className = "profile-terminal-prefix";
      prompt.textContent = "visitor@akansh:~$";
      line.append(prompt, document.createTextNode(` ${text}`));
    } else {
      line.textContent = text;
    }
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  };

  const openApp = (app, trigger) => {
    const view = views[app];
    if (!view) return;
    appTrigger = trigger;
    appTitle.textContent = view.title;
    appContent.innerHTML = view.content;
    desktopDialog.classList.add("is-app-open");
    appWindow.hidden = false;
    overlay.querySelectorAll(".profile-desktop-icon").forEach((icon) => {
      if (icon === trigger) icon.setAttribute("aria-current", "true");
      else icon.removeAttribute("aria-current");
    });

    if (app === "terminal") {
      const form = appContent.querySelector(".profile-terminal-form");
      const input = appContent.querySelector(".profile-terminal-input");
      const output = appContent.querySelector(".profile-terminal-output");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const commandLine = input.value.trim();
        if (!commandLine) return;
        input.value = "";
        appendTerminalLine(output, commandLine, true);

        const [command, ...args] = commandLine.match(/"[^"]*"|'[^']*'|\S+/g) || [];
        const normalizedCommand = command.toLowerCase();
        const argument = args.join(" ").replace(/^["']|["']$/g, "").toLowerCase();
        const folders = ["photos", "artworks", "me.md", "about", "terminal"];

        if (["clear", "cls"].includes(normalizedCommand)) {
          output.replaceChildren();
        } else if (normalizedCommand === "help" || normalizedCommand === "?") {
          appendTerminalLine(output, "Commands: help, ls, open <folder>, whoami, education, role, jobs, projects, echo <text>, clear");
        } else if (["ls", "dir"].includes(normalizedCommand)) {
          appendTerminalLine(output, "photos  artworks  me.md  terminal");
        } else if (normalizedCommand === "whoami") {
          appendTerminalLine(output, "@akansh — developer, designer, and Computer Engineering student.");
        } else if (normalizedCommand === "education") {
          appendTerminalLine(output, "B.Tech in Computer Engineering — AI & ML specialization, KIIT University (2024–2028).");
        } else if (normalizedCommand === "role") {
          appendTerminalLine(output, "Developer and designer; co-founder of BrewCrew Club.");
        } else if (["jobs", "experience"].includes(normalizedCommand)) {
          appendTerminalLine(output, "Open to work. BrewCrew Club — UI/UX and frontend (2026–present); Vayora — developer (2025).");
        } else if (normalizedCommand === "projects") {
          appendTerminalLine(output, "NutriLens AI · BrewCrew Club · Vayora");
        } else if (normalizedCommand === "echo") {
          appendTerminalLine(output, args.join(" ").replace(/^["']|["']$/g, ""));
        } else if (normalizedCommand === "open" && folders.includes(argument)) {
          const target = argument === "about" ? "about" : argument === "me.md" ? "about" : argument;
          openApp(target, overlay.querySelector(`[data-app="${target}"]`));
        } else if (views[normalizedCommand]) {
          openApp(normalizedCommand === "me.md" ? "about" : normalizedCommand, overlay.querySelector(`[data-app="${normalizedCommand === "me.md" ? "about" : normalizedCommand}"]`));
        } else {
          appendTerminalLine(output, `Command not found: ${command}. Type help to see available commands.`);
        }
      });
      window.setTimeout(() => input.focus(), 0);
    }

  };

  const renderLightbox = () => {
    if (!lightbox || !lightboxImages.length) return;
    const activeImage = lightboxImages[lightboxIndex];
    const preview = lightbox.querySelector(".profile-lightbox-image");
    const previousPreview = lightbox.querySelector(".profile-lightbox-neighbor--previous");
    const nextPreview = lightbox.querySelector(".profile-lightbox-neighbor--next");
    const previousImage = lightboxImages[lightboxIndex - 1];
    const nextImage = lightboxImages[lightboxIndex + 1];

    preview.src = activeImage.currentSrc || activeImage.src;
    preview.alt = activeImage.alt;
    preview.style.transform = `scale(${lightboxZoom / 100})`;
    lightbox.querySelector(".profile-lightbox-count").textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
    lightbox.querySelector(".profile-lightbox-zoom-value").textContent = `${lightboxZoom}%`;
    lightbox.querySelector(".profile-lightbox-previous").hidden = !previousImage;
    lightbox.querySelector(".profile-lightbox-next").hidden = !nextImage;

    [[previousPreview, previousImage], [nextPreview, nextImage]].forEach(([element, image]) => {
      if (!image) {
        element.removeAttribute("src");
        element.hidden = true;
        return;
      }
      element.src = image.currentSrc || image.src;
      element.alt = "";
      element.hidden = false;
    });
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.remove();
    lightbox = null;
    lightboxImages = [];
    lightboxIndex = 0;
    const trigger = lightboxTrigger;
    lightboxTrigger = null;
    trigger?.focus();
  };

  const openLightbox = (images, index, trigger) => {
    lightboxImages = images;
    lightboxIndex = index;
    lightboxZoom = 100;
    lightboxTrigger = trigger;
    lightbox = document.createElement("div");
    lightbox.className = "profile-lightbox";
    lightbox.setAttribute("role", "group");
    lightbox.setAttribute("aria-label", "Full-size image viewer");
    lightbox.innerHTML = `
      <button class="profile-lightbox-close" type="button" aria-label="Close image viewer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>
      </button>
      <button class="profile-lightbox-nav profile-lightbox-previous" type="button" aria-label="Previous image">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
      </button>
      <div class="profile-lightbox-stage">
        <img class="profile-lightbox-neighbor profile-lightbox-neighbor--previous" alt="" />
        <img class="profile-lightbox-image" alt="" />
        <img class="profile-lightbox-neighbor profile-lightbox-neighbor--next" alt="" />
      </div>
      <button class="profile-lightbox-nav profile-lightbox-next" type="button" aria-label="Next image">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
      </button>
      <footer class="profile-lightbox-footer">
        <span class="profile-lightbox-count"></span>
        <div class="profile-lightbox-zoom" aria-label="Image zoom controls">
          <button type="button" class="profile-lightbox-zoom-out" aria-label="Zoom out">−</button>
          <span class="profile-lightbox-zoom-value"></span>
          <button type="button" class="profile-lightbox-zoom-in" aria-label="Zoom in">+</button>
        </div>
      </footer>`;
    desktopDialog.appendChild(lightbox);

    const changeImage = (direction) => {
      lightboxIndex = Math.max(0, Math.min(lightboxImages.length - 1, lightboxIndex + direction));
      lightboxZoom = 100;
      renderLightbox();
    };
    const closeButton = lightbox.querySelector(".profile-lightbox-close");
    lightbox.querySelector(".profile-lightbox-previous").addEventListener("click", () => changeImage(-1));
    lightbox.querySelector(".profile-lightbox-next").addEventListener("click", () => changeImage(1));
    lightbox.querySelector(".profile-lightbox-zoom-out").addEventListener("click", () => {
      lightboxZoom = Math.max(100, lightboxZoom - 50);
      renderLightbox();
    });
    lightbox.querySelector(".profile-lightbox-zoom-in").addEventListener("click", () => {
      lightboxZoom = Math.min(250, lightboxZoom + 50);
      renderLightbox();
    });
    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    renderLightbox();
    closeButton.focus();
  };

  const openDesktop = () => {
    window.clearTimeout(closeTimeout);
    previousFocus = launcher;
    overlay.hidden = false;
    document.body.classList.add("profile-desktop-open");
    document.documentElement.classList.add("profile-desktop-open");
    launcher.setAttribute("aria-expanded", "true");
    window.requestAnimationFrame(() => overlay.classList.add("is-open"));
    window.setTimeout(() => overlay.querySelector(".profile-desktop-icon")?.focus(), 40);
  };

  const closeApp = () => {
    appWindow.hidden = true;
    desktopDialog.classList.remove("is-app-open");
    overlay.querySelectorAll(".profile-desktop-icon").forEach((icon) => icon.removeAttribute("aria-current"));
    appTrigger?.focus();
  };

  const closeDesktop = () => {
    if (overlay.hidden) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("profile-desktop-open");
    document.documentElement.classList.remove("profile-desktop-open");
    launcher.setAttribute("aria-expanded", "false");
    closeTimeout = window.setTimeout(() => {
      overlay.hidden = true;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    }, 240);
  };

  launcher.addEventListener("click", openDesktop);
  overlay.querySelector(".profile-desktop-close").addEventListener("click", closeDesktop);
  overlay.querySelector(".profile-app-home").addEventListener("click", closeApp);
  appContent.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLImageElement)) return;
    const gallery = event.target.closest(".profile-gallery");
    if (!gallery) return;
    const images = [...gallery.querySelectorAll("img")];
    openLightbox(images, images.indexOf(event.target), event.target);
  });
  appContent.addEventListener("keydown", (event) => {
    if (!(event.target instanceof HTMLImageElement) || !event.target.matches(".profile-gallery img")) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    const gallery = event.target.closest(".profile-gallery");
    const images = [...gallery.querySelectorAll("img")];
    openLightbox(images, images.indexOf(event.target), event.target);
  });
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeDesktop();
    const icon = event.target.closest("[data-app]");
    if (icon) openApp(icon.dataset.app, icon);
  });

  document.addEventListener("keydown", (event) => {
    if (overlay.hidden) return;
    if (lightbox) {
      if (event.key === "Escape") {
        closeLightbox();
        return;
      }
      if (event.key === "ArrowLeft" && lightboxIndex > 0) {
        lightboxIndex -= 1;
        lightboxZoom = 100;
        renderLightbox();
        return;
      }
      if (event.key === "ArrowRight" && lightboxIndex < lightboxImages.length - 1) {
        lightboxIndex += 1;
        lightboxZoom = 100;
        renderLightbox();
        return;
      }
    }
    if (event.key === "Escape") {
      if (!appWindow.hidden) closeApp();
      else closeDesktop();
      return;
    }
    if (event.key === "Tab") {
      const focusScope = lightbox || overlay;
      const focusable = [...focusScope.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")]
        .filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  });
})();
