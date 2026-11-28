
const panel = document.getElementById("chatPanel");
const launcher = document.getElementById("chatLauncher");
const closeChat = document.getElementById("chatClose");
const messages = document.getElementById("chatMessages");
const form = document.getElementById("chatForm");
const input = document.getElementById("chatInput");
const suggestions = document.getElementById("chatSuggestions");

const API_URL = "https://vaisak-portfolio.vercel.app/api/chat";

function setChat(open) {
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", String(!open));
  if (open) input.focus();
}

launcher.addEventListener("click", () => {
  setChat(!panel.classList.contains("open"));
});

closeChat.addEventListener("click", () => setChat(false));

// Escape HTML to prevent injected HTML or scripts.
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Format inline Markdown safely.
function formatInline(text) {
  let safe = escapeHTML(text);

  safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");

  return safe;
}

// Support headings, paragraphs, numbered lists and bullet lists.
function renderMarkdown(text) {
  const lines = String(text).replace(/\r/g, "").split("\n");

  let html = [];
  let paragraph = [];
  let listType = null;

  function closeList() {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  }

  function flushParagraph() {
    if (paragraph.length) {
      html.push(
        `<p>${paragraph.map(formatInline).join("<br>")}</p>`
      );
      paragraph = [];
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      closeList();
      continue;
    }

    const heading = trimmed.match(/^#{1,3}\s+(.+)$/);

    if (heading) {
      flushParagraph();
      closeList();
      html.push(`<h4>${formatInline(heading[1])}</h4>`);
      continue;
    }

    const unordered = trimmed.match(/^[-*]\s+(.+)$/);
    const ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);

    if (unordered || ordered) {
      flushParagraph();

      const nextType = unordered ? "ul" : "ol";

      if (listType !== nextType) {
        closeList();
        html.push(`<${nextType}>`);
        listType = nextType;
      }

      const item = unordered ? unordered[1] : ordered[1];
      html.push(`<li>${formatInline(item)}</li>`);
      continue;
    }

    closeList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  closeList();

  return html.join("");
}

// Add a message to the conversation.
function addMessage(text, who, markdown = false) {
  const row = document.createElement("div");

  row.className =
    `message ${who === "user" ? "user-message" : "bot-message"}`;

  if (who !== "user") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "✳";
    row.appendChild(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";

  if (markdown) {
    bubble.innerHTML = renderMarkdown(text);
  } else {
    bubble.textContent = text;
  }

  row.appendChild(bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

// Send a question and handle different API responses.
async function sendQuestion(question) {
  const q = question.trim();

  if (!q) return;

  suggestions.style.display = "none";

  addMessage(q, "user");

  input.value = "";
  input.disabled = true;

  const typing = document.createElement("div");
  typing.className = "typing";
  typing.textContent = "Assistant is thinking...";

  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question: q
      })
    });

    const data = await response.json().catch(() => ({}));

    // Rate limit reached.
    if (response.status === 429) {
      addMessage(
        "You've reached the chat message limit. Please wait a few minutes before asking another question.",
        "bot"
      );
      return;
    }

    // Backend unavailable.
    if (response.status === 503) {
      addMessage(
        "The chat service is temporarily unavailable because of a server-side issue. Please try again shortly.",
        "bot"
      );
      return;
    }

    // Gemini or upstream AI service error.
    if (response.status === 502) {
      addMessage(
        "The AI provider is temporarily unavailable. Please try again shortly.",
        "bot"
      );
      return;
    }

    // Other HTTP errors.
    if (!response.ok) {
      addMessage(
        data.error || `The request failed (HTTP ${response.status}). Please try again later.`,
        "bot"
      );
      return;
    }

    // Successful response.
    addMessage(
      data.answer || "I couldn't find an answer in the CV information.",
      "bot",
      true
    );

  } catch (error) {
    // Network or connection failure.
    addMessage(
      "Unable to connect to the chat service. Please check your internet connection and try again.",
      "bot"
    );

  } finally {
    typing.remove();
    input.disabled = false;
    input.focus();
  }
}

// Handle chat form submission.
form.addEventListener("submit", event => {
  event.preventDefault();
  sendQuestion(input.value);
});

// Handle suggested questions.
suggestions.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    sendQuestion(button.textContent);
  });
});
