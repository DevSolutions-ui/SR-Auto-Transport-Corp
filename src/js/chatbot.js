/**
 * SR Auto Transport Corp — Virtual Assistant Chatbot Module (Vanilla ES6+)
 * Connects to server-side /api/chat powered by Gemini API.
 */

const WELCOME_MESSAGE =
  'Welcome to SR Auto Transport Corp. Ask me about our 2021 International LT625 LT, Class 8 capability, HazMat authorization, or how to reach Steven K Robelia.';

export function initChatbot() {
  const toggleBtn = document.getElementById('chatToggleBtn');
  const closeBtn = document.getElementById('chatCloseBtn');
  const panel = document.getElementById('chatPanel');
  const messagesEl = document.getElementById('chatMessages');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');
  const promptBtns = Array.from(document.querySelectorAll('[data-chat-prompt]'));

  if (!toggleBtn || !panel || !messagesEl || !form || !input || !sendBtn) return;

  const history = [];
  let isSending = false;

  const appendMessage = (role, text, extraClass = '') => {
    const bubble = document.createElement('div');
    bubble.className = `chat-msg chat-msg--${role}${extraClass ? ` ${extraClass}` : ''}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  };

  const appendTyping = () => {
    const bubble = document.createElement('div');
    bubble.className = 'chat-msg chat-msg--assistant chat-msg--typing';
    bubble.setAttribute('aria-label', 'Assistant is typing');
    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'chat-typing-dot';
      bubble.appendChild(dot);
    }
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  };

  // Seed initial welcome greeting once
  if (messagesEl.children.length === 0) {
    appendMessage('assistant', WELCOME_MESSAGE);
  }

  const openPanel = () => {
    panel.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', 'Close chat assistant');
    requestAnimationFrame(() => {
      panel.classList.add('is-open');
      input.focus();
    });
  };

  const closePanel = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Open chat assistant');
    panel.classList.remove('is-open');
    window.setTimeout(() => {
      if (toggleBtn.getAttribute('aria-expanded') === 'false') {
        panel.hidden = true;
      }
    }, 260);
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closePanel();
    } else {
      openPanel();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closePanel();
      toggleBtn.focus();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closePanel();
      toggleBtn.focus();
    }
  });

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    isSending = true;
    sendBtn.disabled = true;
    input.value = '';
    appendMessage('user', text);

    const typingNode = appendTyping();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: history.slice(-10),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json().catch(() => ({}))
        : { error: 'Backend /api/chat route is not running or returned HTML.' };

      typingNode.remove();

      if (!response.ok || typeof data.reply !== 'string') {
        const errMsg =
          typeof data.error === 'string'
            ? data.error
            : 'Unable to get a response right now. Please call (731) 733-3446 or email srautotransport1@yahoo.com.';
        appendMessage('error', errMsg);
        return;
      }

      history.push({ role: 'user', text });
      history.push({ role: 'assistant', text: data.reply });
      appendMessage('assistant', data.reply);
    } catch {
      typingNode.remove();
      appendMessage(
        'error',
        'Network error reaching the assistant. You can call Steven K Robelia directly at (731) 733-3446.'
      );
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  promptBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-chat-prompt');
      if (prompt) sendMessage(prompt);
    });
  });
}
