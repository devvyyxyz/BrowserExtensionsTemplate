const api = (typeof browser !== 'undefined') ? browser : chrome;

const input = document.getElementById('colorInput');
const status = document.getElementById('status');
const save = document.getElementById('save');

function showStatus(msg, ok = true) {
  status.textContent = msg;
  status.style.color = ok ? 'green' : 'crimson';
  setTimeout(() => (status.textContent = ''), 2500);
}

api.storage.local.get('color').then(res => {
  if (res && res.color) input.value = res.color;
}).catch(() => {});

save.addEventListener('click', () => {
  const value = input.value || '#000000';
  api.storage.local.set({ color: value }).then(() => {
    showStatus('Saved');
    // notify background if needed
    api.runtime.sendMessage({ type: 'SET_COLOR', value });
  }).catch(() => showStatus('Failed', false));
});
