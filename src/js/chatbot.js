/**
 * SR Auto Transport Corp — Virtual Assistant (Vanilla ES6+)
 * Runs fully in the browser: no server or API key needed.
 * To change an answer, edit the TOPICS list below.
 */

(() => {
const WELCOME_MESSAGE =
  'Welcome to SR Auto Transport Corp. Ask me about our 2021 International LT625 LT, Class 8 capability, HazMat authorization, or how to reach Steven K Robelia.';

const PHONE = '(731) 733-3446';
const EMAIL = 'srautotransport1@yahoo.com';
const ADDRESS = '806 E White Oak St, Decaturville, TN 38329, USA';

const TOPICS = [
  {
    match: /\b(contact|call|phone|number|e-?mail|reach|steven|robelia|owner|rabta)\b/i,
    reply: `You can reach Steven K Robelia at ${PHONE} or ${EMAIL}.`,
  },
  {
    match: /\b(haz-?mat|hazardous|dangerous)\b/i,
    reply: 'Yes. SR Auto Transport Corp is authorized to transport hazardous materials.',
  },
  {
    match: /\b(truck|lt625|international|tractor|sleeper|equipment|specs?)\b/i,
    reply: 'Our truck is a 2021 International LT625 LT, a Class 8 heavy-duty sleeper tractor built for long-distance highway haulage.',
  },
  {
    match: /\b(class ?8|weight|gvwr|capacity|capability|heavy)\b/i,
    reply: 'We operate in Class 8: 33,001 lb (14,969 kg) and above.',
  },
  {
    match: /\b(where|address|location|located|based|office|kahan)\b/i,
    reply: `We are based at ${ADDRESS}.`,
  },
  {
    match: /\b(quote|price|pricing|rates?|cost|book|booking|hire|load|shipment|freight)\b/i,
    reply: `For rates and availability, please call ${PHONE} or email ${EMAIL} with your pickup, delivery, date and cargo details.`,
  },
  {
    match: /\b(services?|transport|company|about you|business)\b/i,
    reply: 'SR Auto Transport Corp provides commercial highway freight transportation, Class 8 trucking and HazMat-authorized operations from Decaturville, Tennessee.',
  },
  {
    match: /^(hi|hello|hey|salam|assalam)\b/i,
    reply: 'Hello! What would you like to know about our truck, services or contact details?',
  },
  {
    match: /\b(thanks?|thank you|shukriya)\b/i,
    reply: 'You are welcome!',
  },
];

const FALLBACK = `I don't have that information. Please call ${PHONE} or email ${EMAIL}.`;

function getReply(text) {
  const found = TOPICS.filter((topic) => topic.match.test(text));
  return found.length ? found.slice(0, 2).map((t) => t.reply).join(' ') : FALLBACK;
}

function initChatbot() {
  const toggleBtn = document.getElementById('chatToggleBtn');
  const closeBtn = document.getElementById('chatCloseBtn');
  const panel = document.getElementById('chatPanel');
  const messagesEl = document.getElementById('chatMessages');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');
  const promptBtns = Array.from(document.querySelectorAll('[data-chat-prompt]'));

  if (!toggleBtn || !panel || !messagesEl || !form || !input || !sendBtn) return;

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

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    isSending = true;
    sendBtn.disabled = true;
    input.value = '';
    appendMessage('user', text);
    const typingNode = appendTyping();

    window.setTimeout(() => {
      typingNode.remove();
      appendMessage('assistant', getReply(text));
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }, 450);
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

initChatbot();
})();
