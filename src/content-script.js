// Simple demo content script: shows a small badge on every page
console.log('Template content script loaded');

try {
  const root = document.createElement('div');
  root.setAttribute('data-extension-template', 'true');
  Object.assign(root.style, {
    position: 'fixed',
    bottom: '8px',
    right: '8px',
    zIndex: 2147483647,
    padding: '6px 10px',
    background: 'rgba(0,0,0,0.65)',
    color: '#fff',
    borderRadius: '6px',
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    fontSize: '12px'
  });
  root.textContent = 'Extension: Template';
  document.documentElement.appendChild(root);
} catch (err) {
  console.warn('Content script injection failed', err);
}
