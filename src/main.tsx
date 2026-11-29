import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

declare global {
  interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  }

  interface Window {
    __deferredPWAInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

// Capture beforeinstallprompt early before React mounts so fast loads never miss it
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__deferredPWAInstallPrompt = e as BeforeInstallPromptEvent;
});

window.addEventListener('appinstalled', () => {
  window.__deferredPWAInstallPrompt = null;
});

registerSW({
  immediate: true,
});

createRoot(document.getElementById('root')!).render(<App />);
