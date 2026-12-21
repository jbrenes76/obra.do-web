'use strict';

(() => {
  const providers = {
    claude:  {name: 'Claude', url: 'https://claude.ai/new', key: 'q'},
    gemini:  {name: 'Gemini', url: 'https://gemini.google.com/app'},
    chatgpt: {name: 'ChatGPT', url: 'https://chatgpt.com/', key: 'prompt'}
  };

  // Para textos largos se copia el original completo, sin recortarlo.
  function destination(provider, text, send) {
    const {url, key} = provider;
    if (key && text.length <= 2000) {
      const encoded = encodeURIComponent(text.toWellFormed?.() ?? text);
      const link = url + '?' + (send ? 'q' : key) + '=' + encoded;
      if (link.length <= 2000) return {url: link, paste: false};
    }
    return {url, paste: true};
  }

  for (const box of document.querySelectorAll('[data-prompt]')) {
    const find = selector => box.querySelector(selector);
    const text = find('textarea');
    const select = find('select');
    const send = find('input');
    const copy = find('[data-copy]');
    const open = find('[data-open]');
    const hint = find('[data-hint]');
    const status = find('[data-status]');
    let action, copiedFor, revision = 0;

    function refresh() {
      revision++;
      copiedFor = null;
      const provider = providers[select.value];
      const empty = !text.value.trim();
      if (select.value !== 'chatgpt' || empty) send.checked = false;
      action = destination(provider, text.value, send.checked);
      send.parentElement.hidden = select.value !== 'chatgpt' || empty || action.paste;
      if (send.parentElement.hidden) send.checked = false;
      copy.disabled = open.disabled = empty;
      open.setAttribute('aria-label', 'OK, abrir ' + provider.name + ' en otra pestaña');
      status.textContent = '';
      if (empty) hint.textContent = 'Escribe un prompt para continuar.';
      else if (action.paste) {
        hint.textContent = (provider.key ? 'El enlace sería muy largo. ' : '') +
          'OK copia el prompt y abre ' + provider.name + '. Pégalo en el chat y pulsa Enviar.';
      } else {
        hint.textContent = send.checked
          ? 'ChatGPT puede enviar el texto de inmediato. Si queda en borrador, pulsa Enviar.'
          : 'Revisa el texto en ' + provider.name + ' y pulsa Enviar. Si el chat se abre vacío, usa «Copiar».';
      }
    }

    async function copyPrompt(launch) {
      const current = ++revision;
      const value = text.value;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        if (revision !== current) return;
        text.focus();
        text.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch {}
        if (!copied) {
          if (launch) copiedFor = value;
          status.textContent = 'Copia el texto seleccionado manualmente' +
            (launch ? ' y pulsa OK otra vez para abrir el chat.' : '.');
          return;
        }
      }
      if (revision !== current) return;
      status.textContent = 'Prompt copiado.';
      if (launch) {
        copiedFor = value;
        status.textContent = 'Prompt copiado. Si no se abrió la pestaña, pulsa OK otra vez.';
        window.open(action.url, '_blank', 'noopener,noreferrer');
      }
    }

    copy.addEventListener('click', () => copyPrompt(false));
    open.addEventListener('click', () => {
      if (action.paste && copiedFor !== text.value) return copyPrompt(true);
      copiedFor = null;
      window.open(action.url, '_blank', 'noopener,noreferrer');
    });
    select.addEventListener('change', refresh);
    send.addEventListener('change', refresh);
    text.addEventListener('input', refresh);
    window.addEventListener('pageshow', refresh);
    copy.hidden = find('.prompt-actions').hidden = false;
    refresh();
  }
})();
