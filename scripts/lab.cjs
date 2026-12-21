'use strict';

const fs = require('node:fs');
const path = require('node:path');

const budget = `Ayúdame a presupuestar una obra en República Dominicana. Primero pregúntame por el alcance, las medidas y las cotizaciones.

Arma una tabla por partida con unidad, cantidad, precio unitario y subtotal en RD$. Separa costos directos e indirectos. Marca lo que falte como pendiente y suma solo lo confirmado.`;

function promptBlock(id, text, esc) {
  return `<section class="prompt-box" aria-label="Prompt editable" data-prompt>
    <div class="prompt-tools">
      <label for="${id}" class="prompt-title">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m4 5 7 7-7 7m9 0h7"/></svg>
        Prompt editable
      </label>
      <button type="button" data-copy hidden>
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 16a2 2 0 0 1-2-2V5a3 3 0 0 1 3-3h9a2 2 0 0 1 2 2"/></svg>
        <span>Copiar</span>
      </button>
    </div>
    <textarea id="${id}" rows="9" placeholder="Escribe tu prompt…" aria-describedby="${id}-privacy" autocomplete="off">${esc(text)}</textarea>
    <div class="prompt-actions" hidden>
      <label for="${id}-ai">Abrir en</label>
      <select id="${id}-ai">
        <option value="claude">Claude</option>
        <option value="gemini">Gemini</option>
        <option value="chatgpt">ChatGPT</option>
      </select>
      <button type="button" class="cta" data-open aria-describedby="${id}-hint">OK
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
      </button>
    </div>
    <div class="prompt-info fine">
      <label hidden><input type="checkbox" autocomplete="off"> Intentar enviar al abrir ChatGPT</label>
      <p id="${id}-hint" data-hint aria-live="polite"></p>
      <p data-status role="status"></p>
      <noscript>Selecciona el texto y cópialo en tu asistente.</noscript>
    </div>
  </section>
  <p id="${id}-privacy" class="prompt-privacy fine">Evita datos privados. El texto puede quedar en el historial del navegador o en el portapapeles.</p>`;
}

// Vista axonométrica de una planta con líneas de cota y muros en ámbar.
const drawing = `<svg class="diagram" aria-hidden="true" viewBox="0 0 400 176" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
  <g opacity=".35" stroke-dasharray="5 5">
    <path d="m5 95 192-90 198 92M26 120l197-93 148 69M66 129l189-89M7 67l201 94 180-85M51 49l215 100M92 31l215 100"/>
    <path d="M58 25v76m139-99v62m147-41v78M205 90v75"/>
  </g>
  <path d="m58 92 139-65 147 68-139 65z" fill="var(--hero)" stroke-width="1.7"/>
  <path d="m58 92 147 68 139-65v-5l-139 65L58 87zM205 155v5"/>
  <path d="m58 87 139-65 147 68-139 65zM197 22v35M98 106l73-34 35 16m18 11 60 28m-79-39 65-31M139 49l66 31"/>
  <path class="signal" stroke-width="2.6" d="m58 87 0-19 139-65 147 68v19M197 3v19M115 42l54 25m21 10 36 17m-55-22V53l43-20m12 61 66-31m-66 31v19M292 63v19"/>
  <g stroke-width="1.25">
    <path d="m25 101 144 67M21 105l10-10m131 77 10-10M238 164l139-65m-142 60 9 10m127-75 10 10"/>
    <path d="M29 45h40M49 25v40M349 27h30m-15-15v30"/>
  </g>
</svg>`;

function renderLab({page, esc, stageUrl}) {
  const body = `<link rel="stylesheet" href="/lab/lab.css">
  <section class="hero lab-hero">
    <div><h1>Lab</h1>
    <p class="lead">Sigue el procedimiento o arranca con un prompt en la IA que prefieras.</p></div>
    ${drawing}
  </section>
  <article class="lab-experiment" aria-labelledby="presupuesto">
    <div class="lab-title">
      <p class="tag">EXPERIMENTO 01</p>
      <h2 id="presupuesto">Presupuesto de obra</h2>
    </div>
    <div class="lab-tool">${promptBlock('prompt-presupuesto', budget, esc)}</div>
    <div class="lab-guide">
      <ol class="numbered">
        <li><h3>Define el alcance</h3><p>Enumera los trabajos que vas a cotizar y aclara qué queda fuera.</p></li>
        <li><h3>Mide cada partida</h3><p>Anota la cantidad y la unidad. Para un muro, por ejemplo, usa metros cuadrados.</p></li>
        <li><h3>Revisa los precios</h3><p>Multiplica cada cantidad por su precio unitario. Separa los costos indirectos y deja pendientes los precios que falten.</p></li>
      </ol>
      <a href="${stageUrl('presupuesto')}">Ver la guía de presupuesto y costos <span aria-hidden="true">→</span></a>
    </div>
  </article>
  <script src="/lab/prompt.js" defer></script>`;
  return {
    'lab/index.html': page('Lab', 'Experimentos de Obra.do para trabajar con IA en cada etapa de una obra.', '/lab/', body, '', true),
    'lab/lab.css': fs.readFileSync(path.join(__dirname, '../lab/lab.css'), 'utf8'),
    'lab/prompt.js': fs.readFileSync(path.join(__dirname, '../lab/prompt.js'), 'utf8')
  };
}

module.exports = {renderLab};
