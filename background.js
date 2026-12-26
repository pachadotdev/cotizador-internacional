const SCRIPT_CODIGO = `
  setTimeout(() => {
    const reveal = (el) => {
      if (!el) return;
      el.style.display = 'block';
      el.style.visibility = 'visible';
      el.classList.remove('d-none', 'hide', 'hidden');
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const textNode = walker.currentNode;
      const text = textNode.nodeValue || '';
      if (text.trim() === 'Internacional' || text.includes('País de Destino')) {
        let el = textNode.parentElement;
        while (el && el !== document.body) {
          if (el.matches('a, button, li, div, section')) {
            reveal(el);
            reveal(el.parentElement);
          }
          el = el.parentElement;
        }
      }
    }
    document.querySelectorAll('a, button').forEach(el => {
      if (el.textContent.trim() === 'Internacional') {
        reveal(el);
        reveal(el.parentElement);
        el.click();
      }
    });
    window.location.hash = 'internacional';
  }, 500);

  if (!document.getElementById('cotizador-bmc-message')) {
    const donation = document.createElement('aside');
    donation.id = 'cotizador-bmc-message';
    const shadow = donation.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = [
      ":host { all: initial; position: fixed; right: 18px; bottom: 18px; z-index: 2147483647; font-family: Arial, sans-serif; }",
      ".box { box-sizing: border-box; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; max-width: calc(100vw - 36px); padding: 9px 10px; border: 1px solid #ddd; border-radius: 8px; background: rgba(255, 255, 255, 0.96); box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16); }",
      ".message { max-width: 260px; color: #333; font-size: 12px; line-height: 1.35; text-align: right; }",
      "a { box-sizing: border-box; display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; border: 1px solid #000; border-radius: 6px; background: #ffdd00; color: #000; font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap; }"
    ].join("");
    const box = document.createElement('div');
    box.className = 'box';
    const message = document.createElement('span');
    message.className = 'message';
    message.textContent = 'Si te ha servido, por favor considera donar en';
    const link = document.createElement('a');
    link.href = 'https://buymeacoffee.com/pacha';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Buy me a coffee');
    link.textContent = '☕ Buy me a coffee';
    box.append(message, link);
    shadow.append(style, box);
    document.documentElement.appendChild(donation);
  }
`;

browser.browserAction.onClicked.addListener(() => {
  browser.tabs.create({ url: "https://www.correos.cl/cotizador-old" }).then((tab) => {
    browser.tabs.executeScript(tab.id, {
      code: SCRIPT_CODIGO,
      runAt: "document_end"
    });
  });
});
