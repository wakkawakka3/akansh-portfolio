(() => {
  const apiBaseUrl = (window.AKANSH_AI_API_BASE_URL || "").replace(/\/+$/, "");
  const chatEndpoint = `${apiBaseUrl}/api/chat`;

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "akansh-ai-launcher";
  launcher.setAttribute("aria-label", "Open Akansh AI chat");
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "akansh-ai-dialog");

  const mascotMarkup = (className) => {
    const holder = document.createElement("span");
    holder.className = className;
    holder.setAttribute("aria-hidden", "true");

    [
      ["light", "assets/images/ai-mascot-light.png"],
      ["dark", "assets/images/ai-mascot-dark.png"]
    ].forEach(([theme, source]) => {
      const image = document.createElement("img");
      image.className = `akansh-ai-mascot akansh-ai-mascot--${theme}`;
      image.src = source;
      image.alt = "";
      image.draggable = false;
      holder.appendChild(image);
    });

    return holder;
  };

  launcher.appendChild(mascotMarkup("akansh-ai-launcher-mascot"));
  document.body.appendChild(launcher);

  const template = document.createElement("template");
  template.innerHTML = `
    <div class="akansh-ai-overlay" hidden>
      <section class="akansh-ai-dialog" id="akansh-ai-dialog" role="dialog" aria-modal="true" aria-labelledby="akansh-ai-title">
        <div class="akansh-ai-dialog-mascot" aria-hidden="true"></div>
        <header class="akansh-ai-header">
          <div>
            <h2 id="akansh-ai-title">Akansh AI</h2>
            <p>Your guide to Akansh’s work</p>
          </div>
          <button class="akansh-ai-close" type="button" aria-label="Close Akansh AI">×</button>
        </header>
        <div class="akansh-ai-messages" aria-live="polite" aria-relevant="additions text">
          <p class="akansh-ai-message akansh-ai-message--assistant">Hi, I’m Akansh AI. I can answer questions about Akansh.</p>
          <p class="akansh-ai-message akansh-ai-message--assistant">What would you like to know?</p>
          <section class="akansh-ai-suggestions" aria-labelledby="akansh-ai-suggestions-title">
            <h3 id="akansh-ai-suggestions-title">You can ask:</h3>
            <button type="button" data-question="What does Akansh do?"><span aria-hidden="true">→</span>What does Akansh do?</button>
            <button type="button" data-question="Where is he from?"><span aria-hidden="true">→</span>Where is he from?</button>
            <button type="button" data-question="What is his educational background?"><span aria-hidden="true">→</span>What is his educational background?</button>
            <button type="button" data-question="What is he currently doing?"><span aria-hidden="true">→</span>What is he currently doing?</button>
            <button type="button" data-question="What technologies does he know?"><span aria-hidden="true">→</span>What technologies does he know?</button>
            <button type="button" data-question="What projects has he built?"><span aria-hidden="true">→</span>What projects has he built?</button>
          </section>
        </div>
        <form class="akansh-ai-form" aria-label="Ask Akansh AI">
          <textarea class="akansh-ai-input" rows="1" maxlength="1000" placeholder="Ask me anything..." aria-label="Your message"></textarea>
          <button class="akansh-ai-send" type="submit" aria-label="Send message" disabled>↑</button>
        </form>
      </section>
    </div>
  `;

  const overlay = template.content.firstElementChild;
  const dialogMascot = overlay.querySelector(".akansh-ai-dialog-mascot");
  dialogMascot.replaceWith(mascotMarkup("akansh-ai-dialog-mascot"));
  document.body.appendChild(overlay);

  const closeButton = overlay.querySelector(".akansh-ai-close");
  const messages = overlay.querySelector(".akansh-ai-messages");
  const suggestions = overlay.querySelector(".akansh-ai-suggestions");
  const input = overlay.querySelector(".akansh-ai-input");
  const form = overlay.querySelector(".akansh-ai-form");
  const sendButton = overlay.querySelector(".akansh-ai-send");
  let previousFocus = null;
  let isSending = false;
  let closeTimeout = 0;
  const conversation = [];

  const scrollToLatest = () => {
    messages.scrollTop = messages.scrollHeight;
  };

  const appendMessage = (content, kind, role) => {
    const message = document.createElement("p");
    message.className = `akansh-ai-message akansh-ai-message--${kind}`;
    if (role) message.setAttribute("role", role);
    message.textContent = content;
    messages.appendChild(message);
    scrollToLatest();
    return message;
  };

  const openChat = () => {
    window.clearTimeout(closeTimeout);
    previousFocus = launcher;
    overlay.hidden = false;
    document.body.classList.add("assistant-open");
    launcher.setAttribute("aria-expanded", "true");
    window.requestAnimationFrame(() => overlay.classList.add("is-open"));
    window.setTimeout(() => input.focus(), 60);
  };

  const closeChat = () => {
    if (overlay.hidden) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("assistant-open");
    launcher.setAttribute("aria-expanded", "false");
    closeTimeout = window.setTimeout(() => {
      overlay.hidden = true;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    }, 240);
  };

  const setInputValue = (value) => {
    input.value = value;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
    sendButton.disabled = isSending || !input.value.trim();
  };

  const addLoadingIndicator = () => {
    const loading = document.createElement("div");
    loading.className = "akansh-ai-loading";
    loading.setAttribute("role", "status");
    loading.setAttribute("aria-label", "Akansh AI is thinking");
    loading.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(loading);
    scrollToLatest();
    return loading;
  };

  const sendMessage = async (value) => {
    const message = value.trim();
    if (!message || isSending) return;

    const history = conversation.slice(-12);
    conversation.push({ role: "user", content: message });
    appendMessage(message, "user");
    suggestions.hidden = true;
    setInputValue("");
    isSending = true;
    input.disabled = true;
    sendButton.disabled = true;
    const loading = addLoadingIndicator();

    try {
      const response = await fetch(chatEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history })
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const requestError = new Error(
          typeof payload?.error === "string"
            ? payload.error
            : `The chat server returned an error (${response.status}).`
        );
        requestError.status = response.status;
        throw requestError;
      }
      if (typeof payload?.answer !== "string" || !payload.answer.trim()) {
        throw new Error("Akansh AI returned an empty answer. Please try again.");
      }

      conversation.push({ role: "assistant", content: payload.answer.trim() });
      appendMessage(payload.answer.trim(), "assistant");
    } catch (error) {
      let errorMessage = error instanceof Error
        ? error.message
        : "Akansh AI could not answer right now.";
      if (error instanceof TypeError) {
        errorMessage = "I couldn’t reach the chat server. Check that the backend is running and the API URL is correct.";
      } else if (error && typeof error === "object" && error.status === 429) {
        errorMessage = error.message || "Too many requests. Please wait a moment and try again.";
      }
      appendMessage(errorMessage, "error", "alert");
    } finally {
      loading.remove();
      isSending = false;
      input.disabled = false;
      sendButton.disabled = !input.value.trim();
      if (!overlay.hidden && overlay.classList.contains("is-open")) input.focus();
      scrollToLatest();
    }
  };

  launcher.addEventListener("click", openChat);
  closeButton.addEventListener("click", closeChat);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeChat();
  });
  overlay.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => sendMessage(button.dataset.question));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
  input.addEventListener("input", () => setInputValue(input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (overlay.hidden) return;

    if (event.key === "Escape") {
      closeChat();
      return;
    }

    if (event.ctrlKey && !event.shiftKey && !event.altKey && /^[1-6]$/.test(event.key) && !suggestions.hidden) {
      const suggestion = suggestions.querySelectorAll("[data-question]")[Number(event.key) - 1];
      if (suggestion) {
        event.preventDefault();
        sendMessage(suggestion.dataset.question);
      }
      return;
    }

    if (event.key === "Tab") {
      const focusable = [...overlay.querySelectorAll("button:not(:disabled), textarea:not(:disabled)")]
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
