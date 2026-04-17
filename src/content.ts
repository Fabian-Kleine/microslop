const REPLACEMENTS: [RegExp, string][] = [
  [/Microsoft/g, "Microslop"],
  [/microsoft/g, "microslop"],
  [/MICROSOFT/g, "MICROSLOP"],
];

function replaceInTextNode(node: Text) {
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

// Replace existing text on the page
walkTree(document.body);

// Watch for dynamically added content
const observer = new MutationObserver((mutations) => {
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
