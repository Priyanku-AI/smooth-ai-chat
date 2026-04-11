const MESSAGES_TO_KEEP = 10;

let userRequestedFull = false;

function trimMessages() {
  if (userRequestedFull) return;        // user clicked button, respect that
  if (document.getElementById('llm-load-more')) return;
  
  const messages = document.querySelectorAll('section[data-testid^="conversation-turn"]');
  if (messages.length <= MESSAGES_TO_KEEP) return;

  const messagesToHide = Array.from(messages).slice(0, messages.length - MESSAGES_TO_KEEP);
  messagesToHide.forEach(msg => msg.style.display = 'none');
  addLoadMoreButton(messagesToHide);
}

function addLoadMoreButton(hiddenMessages) {
  const button = document.createElement('button');
  button.id = 'llm-load-more';
  button.innerText = 'Load previous messages';
  button.style.cssText = `
    display: block;
    margin: 10px auto;
    padding: 8px 16px;
    background: #6c6c6c;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
  `;

  button.addEventListener('click', () => {
    userRequestedFull = true;
    console.log("Load more clicked");
    hiddenMessages.forEach(msg => {
      msg.style.display = '';
    });
    button.remove();
  });

  const firstVisibleMessage = document.querySelector('section[data-testid^="conversation-turn"]:not([style*="display: none"])');
  firstVisibleMessage.parentNode.insertBefore(button, firstVisibleMessage);
}

// Watch the DOM for changes
const observer = new MutationObserver(() => {
  trimMessages();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

console.log("Smooth AI Chat initialized");