const REPLACEMENTS: [RegExp, string][] = [
  [/Microsoft/g, "Microslop"],
  [/microsoft/g, "microslop"],
  [/MICROSOFT/g, "MICROSLOP"],
];

let enabled = true;
let observer: MutationObserver | null = null;

function replaceInTextNode(node: Text) {
  if (!enabled) return;
  let text = node.nodeValue;
  if (!text) return;

  for (const [pattern, replacement] of REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }

  if (text !== node.nodeValue) {
    node.nodeValue = text;
  }
}

function walkTree(root: Node) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Text | null;
  while ((node = walker.nextNode() as Text | null)) {
    replaceInTextNode(node);
  }
}

function start() {
  walkTree(document.body);

  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const added of mutation.addedNodes) {
        if (added.nodeType === Node.TEXT_NODE) {
          replaceInTextNode(added as Text);
        } else if (added.nodeType === Node.ELEMENT_NODE) {
          walkTree(added);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

function stop() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
}

// Listen for storage changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) {
    enabled = changes.enabled.newValue !== false;
    if (enabled) {
      start();
    } else {
      stop();
    }
  }
});

// Initialize based on stored preference
chrome.storage.local.get("enabled", (data) => {
  enabled = data.enabled !== false;
  if (enabled) {
    start();
  }
});
