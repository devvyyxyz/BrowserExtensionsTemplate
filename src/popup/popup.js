const api = (typeof browser !== 'undefined') ? browser : chrome;

document.getElementById('openOptions').addEventListener('click', () => {
  if (api.runtime.openOptionsPage) api.runtime.openOptionsPage();
  else window.open('src/options/options.html');
});

const el = document.getElementById('color');
api.storage.local.get('color').then(result => {
  if (result && result.color) el.textContent = result.color;
}).catch(() => {});
