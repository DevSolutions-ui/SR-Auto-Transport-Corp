/**
 * SR Auto Transport Corp — Main Application Entry (Vanilla ES6+)
 */

import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initTruckShowcase } from './truck-showcase.js';
import { initContactForm } from './contact-form.js';

function bootstrap() {
  initNavigation();
  initAnimations();
  initTruckShowcase();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
