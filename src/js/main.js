/**
 * SR Auto Transport Corp — Main Application Entry (Vanilla ES6+)
 */

import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initTruckShowcase } from './truck-showcase.js';
import { initContactForm } from './contact-form.js';
import { initChatbot } from './chatbot.js';
initChatbot();

function bootstrap() {
  initNavigation();
  initAnimations();
  initTruckShowcase();
  initContactForm();
  initChatbot();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
