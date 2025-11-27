const api = (typeof browser !== 'undefined') ? browser : chrome;

api.runtime.onInstalled.addListener(() => {
  console.log('Firefox Extension Template: installed');
});

api.runtime.onMessage.addListener((message, sender) => {
  if (!message || !message.type) return;

  if (message.type === 'SET_COLOR') {
    api.storage.local.set({ color: message.value });
    return Promise.resolve({ status: 'ok' });
  }
});
