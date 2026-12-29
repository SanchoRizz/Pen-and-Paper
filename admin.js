/* ============================================================================
   AETHERIA KODEX — Spielleiter-Modus, Chancen-Manager, Modals & App-Start
   ============================================================================ */

function mountModals() {
  document.getElementById('modal-root').innerHTML = `
    <div id="modal-switch-warning" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-md rounded-2xl bg-void-900 border border-rose-500/50 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 bg-rose-950/45 border-b border-rose-500/30 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400"><i data-lucide="lock" class="w-5 h-5"></i></div>
          <h3 id="switch-warning-title" class="font-display font-bold text-lg text-white uppercase">Endgültige Versiegelung</h3>
        </div>
        <div class="p-6">
          <p id="switch-warning-text" class="text-sm text-slate-200 leading-relaxed"></p>
          <div class="mt-6 flex justify-end gap-2.5">
            <button type="button" onclick="closeModal('modal-switch-warning')" class="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-white/5">Abbrechen</button>
            <button id="btn-confirm-switch" type="button" class="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm">Endgültig versiegeln &amp; wechseln</button>
          </div>
        </div>
      </div>
    </div>

    <div id="modal-login" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-md rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 class="font-display font-bold text-xl text-white uppercase">Spielleiter-Login</h3>
          <button type="button" onclick="closeModal('modal-login')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="form-login" class="p-6 space-y-4">
          <div>
            <label for="login-password" class="block text-xs font-bold uppercase text-slate-300 mb-2">Passwort</label>
            <input id="login-password" type="password" required placeholder="Spielleiter-Passwort..." class="w-full px-4 py-2.5 rounded-xl bg-void-950 border border-white/10 focus:border-amber-400 text-sm text-white outline-none" />
            <p id="login-error" class="hidden text-xs text-rose-400 mt-2">Falsches Passwort.</p>
          </div>
          <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">Demo-Passwort: <strong class="font-mono text-amber-300 select-all">admin123</strong></div>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal('modal-login')" class="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-white/5">Abbrechen</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-void-950 font-bold text-sm uppercase">Einloggen</button>
          </div>
        </form>
      </div>
    </div>

    <div id="modal-detail" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div id="detail-modal-content" class="modal-animate w-full max-w-2xl my-8 rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden"></div>
    </div>

    <div id="modal-element-editor" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div class="modal-animate w-full max-w-lg my-8 rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 id="element-editor-title" class="font-display font-bold text-xl text-white uppercase">Element bearbeiten</h3>
          <button type="button" onclick="closeModal('modal-element-editor')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="form-element" class="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <input type="hidden" id="el-id" />
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Name</label><input id="el-name" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white outline-none" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Seltenheit</label><select id="el-rarity" class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"><option>Gewöhnlich</option><option>Selten</option><option>Episch</option><option>Legendär</option><option>Mythisch</option></select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Drop-Chance (%)</label><input id="el-chance" type="number" step="0.1" min="0" max="100" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-sky-400/40 text-sm font-bold text-sky-300" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Icon (Lucide)</label><input id="el-icon" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Akzentfarbe</label><input id="el-color" type="color" value="#38bdf8" class="w-full h-10 p-1 rounded-xl bg-void-950 border border-white/10 cursor-pointer" /></div>
          </div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Kurzbeschreibung</label><input id="el-desc" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Passiver Bonus</label><input id="el-passive" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Lore &amp; Techniken</label><textarea id="el-lore" rows="3" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"></textarea></div>
          <div class="flex justify-end gap-2"><button type="button" onclick="closeModal('modal-element-editor')" class="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-white/5">Abbrechen</button><button type="submit" class="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm uppercase">Speichern</button></div>
        </form>
      </div>
    </div>

    <div id="modal-clan-editor" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div class="modal-animate w-full max-w-xl my-8 rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 id="clan-editor-title" class="font-display font-bold text-xl text-white uppercase">Clan bearbeiten</h3>
          <button type="button" onclick="closeModal('modal-clan-editor')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="form-clan" class="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <input type="hidden" id="cl-id" />
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Clan-Name</label><input id="cl-name" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Seltenheit</label><select id="cl-rarity" class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"><option>Gewöhnlich</option><option>Selten</option><option>Episch</option><option>Legendär</option><option>Mythisch</option></select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Drop-Chance (%)</label><input id="cl-chance" type="number" step="0.1" min="0" max="100" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-purple-400/40 text-sm font-bold text-purple-300" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Icon (Lucide)</label><input id="cl-icon" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Akzentfarbe</label><input id="cl-color" type="color" value="#c084fc" class="w-full h-10 p-1 rounded-xl bg-void-950 border border-white/10 cursor-pointer" /></div>
          </div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Beiname</label><input id="cl-subtitle" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Kurzbeschreibung</label><input id="cl-desc" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Passiver Clan-Bonus</label><input id="cl-passive" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Lore</label><textarea id="cl-lore" rows="3" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"></textarea></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Techniken (eine pro Zeile)</label><textarea id="cl-abilities" rows="3" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"></textarea></div>
          <div class="flex justify-end gap-2"><button type="button" onclick="closeModal('modal-clan-editor')" class="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-white/5">Abbrechen</button><button type="submit" class="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm uppercase">Speichern</button></div>
        </form>
      </div>
    </div>

    <div id="modal-chance-manager" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div class="modal-animate w-full max-w-3xl my-6 rounded-2xl bg-void-900 border border-amber-400/35 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/80">
          <h3 class="font-display font-bold text-xl text-white uppercase">Chancen- &amp; Pool-Manager</h3>
          <button type="button" onclick="closeModal('modal-chance-manager')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="px-6 py-3.5 bg-void-950/50 border-b border-white/10 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-1.5 bg-void-900 p-1 rounded-xl border border-white/10">
              <button id="cm-tab-element" type="button" onclick="switchChanceManagerTab('element')" class="px-4 py-1.5 rounded-lg text-xs font-bold uppercase">Elemente verwalten</button>
              <button id="cm-tab-clan" type="button" onclick="switchChanceManagerTab('clan')" class="px-4 py-1.5 rounded-lg text-xs font-bold uppercase">Clans verwalten</button>
            </div>
            <button id="cm-btn-add" type="button" class="px-3.5 py-2 rounded-xl text-xs font-bold uppercase bg-sky-600 text-white">+ Neu hinzufügen</button>
          </div>
          <div id="cm-sum-box" class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-3">
            <div><div class="text-sm font-bold text-white">Gesamtsumme: <span id="cm-sum-val">100.0%</span></div><div id="cm-sum-hint" class="text-xs"></div></div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="normalizeCurrentPool()" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-400/40">Auf 100% normalisieren</button>
              <button type="button" onclick="distributeCurrentPoolEvenly()" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-void-800 hover:bg-void-700 text-slate-200 border border-white/15">Gleichmäßig verteilen</button>
            </div>
          </div>
        </div>
        <div id="cm-rows-container" class="p-6 space-y-2.5 overflow-y-auto flex-1"></div>
      </div>
    </div>

    <div id="modal-json-io" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-xl rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 class="font-display font-bold text-xl text-white uppercase">Daten Export / Import (JSON)</h3>
          <button type="button" onclick="closeModal('modal-json-io')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="p-6 space-y-4">
          <textarea id="json-io-textarea" rows="10" class="w-full p-3 rounded-xl bg-void-950 border border-white/10 text-xs font-mono text-sky-200 outline-none"></textarea>
          <div class="flex flex-wrap justify-between gap-2">
            <button type="button" onclick="copyJsonExport()" class="px-4 py-2 rounded-xl bg-void-800 hover:bg-void-700 text-white text-xs font-bold uppercase border border-white/10">JSON kopieren</button>
            <div class="flex gap-2">
              <button type="button" onclick="closeModal('modal-json-io')" class="px-4 py-2 rounded-xl text-sm text-slate-300">Schließen</button>
              <button type="button" onclick="importJsonData()" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase">JSON importieren</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="modal-rule-editor" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-lg rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 id="rule-editor-title" class="font-display font-bold text-xl text-white uppercase">Regel bearbeiten</h3>
          <button type="button" onclick="closeModal('modal-rule-editor')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="form-rule" class="p-6 space-y-4">
          <input type="hidden" id="rl-id" />
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Paragraph</label><input id="rl-para" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
            <div class="sm:col-span-2"><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Kategorie</label><select id="rl-cat" class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"><option>Charaktererstellung</option><option>Kampf & Würfel</option><option>Elemente & Clans</option><option>Rollenspiel-Kodex</option></select></div>
          </div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Titel</label><input id="rl-title" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" /></div>
          <div><label class="block text-xs font-bold uppercase text-slate-300 mb-1">Inhalt</label><textarea id="rl-content" rows="5" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white"></textarea></div>
          <div class="flex justify-end gap-2"><button type="button" onclick="closeModal('modal-rule-editor')" class="px-4 py-2 rounded-xl text-sm text-slate-300">Abbrechen</button><button type="submit" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm uppercase">Speichern</button></div>
        </form>
      </div>
    </div>

    <div id="modal-title-editor" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-md rounded-2xl bg-void-900 border border-white/15 shadow-2xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-void-950/60">
          <h3 class="font-display font-bold text-xl text-white uppercase">System-Titel ändern</h3>
          <button type="button" onclick="closeModal('modal-title-editor')" class="p-1.5 text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form id="form-title" class="p-6 space-y-4">
          <input id="sys-title-input" type="text" required class="w-full px-3.5 py-2 rounded-xl bg-void-950 border border-white/10 text-sm text-white" />
          <div class="flex justify-end gap-2"><button type="button" onclick="closeModal('modal-title-editor')" class="px-4 py-2 rounded-xl text-sm text-slate-300">Abbrechen</button><button type="submit" class="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-void-950 font-bold text-sm uppercase">Speichern</button></div>
        </form>
      </div>
    </div>

    <div id="modal-confirm" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="modal-animate w-full max-w-sm rounded-2xl bg-void-900 border border-rose-500/40 shadow-2xl p-6">
        <h3 id="confirm-title" class="font-display font-bold text-lg text-white uppercase">Bestätigen</h3>
        <p id="confirm-msg" class="text-sm text-slate-300 mt-2 leading-relaxed"></p>
        <div class="flex justify-end gap-2 mt-6">
          <button type="button" onclick="closeModal('modal-confirm')" class="px-4 py-2 rounded-xl text-sm text-slate-300">Abbrechen</button>
          <button id="btn-confirm-yes" type="button" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm">Ja, ausführen</button>
        </div>
      </div>
    </div>`;
}

/* Chancen-Manager */
function openChanceManager(tab = 'element') { if (!isAdmin) return; chanceManagerTab = tab === 'clan' ? 'clan' : 'element'; renderChanceManager(); openModal('modal-chance-manager'); }
function switchChanceManagerTab(tab) { chanceManagerTab = tab; renderChanceManager(); }

function updateChanceSumBanner(pool) {
  const sum = getPoolSum(pool);
  const is100 = Math.abs(sum - 100) < 0.05;
  document.getElementById('cm-sum-val').textContent = `${sum.toFixed(1)}%`;
  const box = document.getElementById('cm-sum-box');
  const hint = document.getElementById('cm-sum-hint');
  if (is100) { box.className = 'p-3 rounded-xl border bg-emerald-500/10 border-emerald-400/40 flex flex-wrap items-center justify-between gap-3'; hint.textContent = 'Perfekt – exakt 100% erreicht.'; hint.className = 'text-xs text-emerald-300'; }
  else if (sum <= 0) { box.className = 'p-3 rounded-xl border bg-rose-500/10 border-rose-400/40 flex flex-wrap items-center justify-between gap-3'; hint.textContent = 'Achtung: Summe ist 0% — aktuell kann nichts beschworen werden.'; hint.className = 'text-xs text-rose-300'; }
  else { box.className = 'p-3 rounded-xl border bg-amber-500/10 border-amber-400/40 flex flex-wrap items-center justify-between gap-3'; hint.textContent = 'Weicht von 100% ab — die Beschwörung skaliert automatisch anteilig.'; hint.className = 'text-xs text-amber-200'; }
}

function renderChanceManager() {
  const isEl = chanceManagerTab === 'element';
  const pool = isEl ? appData.elements : appData.clans;
  document.getElementById('cm-tab-element').className = `px-4 py-1.5 rounded-lg text-xs font-bold uppercase ${isEl ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'}`;
  document.getElementById('cm-tab-clan').className = `px-4 py-1.5 rounded-lg text-xs font-bold uppercase ${!isEl ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`;

  const addBtn = document.getElementById('cm-btn-add');
  addBtn.textContent = isEl ? '+ Neues Element' : '+ Neuer Clan';
  addBtn.className = `px-3.5 py-2 rounded-xl text-xs font-bold uppercase text-white ${isEl ? 'bg-sky-600 hover:bg-sky-500' : 'bg-purple-600 hover:bg-purple-500'}`;
  addBtn.onclick = () => isEl ? openElementEditor() : openClanEditor();

  updateChanceSumBanner(pool);
  document.getElementById('cm-rows-container').innerHTML = pool.length === 0
    ? '<div class="p-8 text-center text-sm text-slate-400 rounded-xl bg-void-950/60 border border-white/10">Noch keine Einträge vorhanden.</div>'
    : pool.map(item => {
        const rConf = RARITY_CONFIG[item.rarity] || RARITY_CONFIG['Gewöhnlich'];
        const accent = item.color || rConf.hex;
        const val = Math.max(0, Number(item.chance) || 0);
        const editFn = isEl ? `openElementEditor('${escapeHTML(item.id)}')` : `openClanEditor('${escapeHTML(item.id)}')`;
        const delFn = isEl ? `deleteElement('${escapeHTML(item.id)}')` : `deleteClan('${escapeHTML(item.id)}')`;
        return `<div class="p-3.5 rounded-xl bg-void-950/85 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-3">
          <div class="flex items-center gap-3 min-w-[180px]">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center border shrink-0" style="background-color:${escapeHTML(accent)}20; border-color:${escapeHTML(accent)}55; color:${escapeHTML(accent)};"><i data-lucide="${escapeHTML(item.icon || 'sparkles')}" class="w-4 h-4"></i></div>
            <div class="min-w-0"><div class="font-bold text-sm text-white truncate">${escapeHTML(item.name)}</div><div class="flex items-center gap-1.5 mt-0.5"><span class="px-1.5 rounded text-[10px] font-bold border ${rConf.badgeClass}">${escapeHTML(item.rarity)}</span><span id="cm-eff-${escapeHTML(item.id)}" class="text-[10px] font-mono text-slate-400">Eff: ${getEffectiveChance(item, pool).toFixed(1)}%</span></div></div>
          </div>
          <div class="flex-1 flex items-center gap-3">
            <input id="cm-range-${escapeHTML(item.id)}" type="range" min="0" max="100" step="0.5" value="${val}" oninput="handleChanceChange('${chanceManagerTab}', '${escapeHTML(item.id)}', this.value, 'range')" class="flex-1 accent-sky-400 cursor-pointer" />
            <div class="flex items-center gap-1 shrink-0"><input id="cm-num-${escapeHTML(item.id)}" type="number" min="0" max="100" step="0.1" value="${val.toFixed(1)}" oninput="handleChanceChange('${chanceManagerTab}', '${escapeHTML(item.id)}', this.value, 'num')" class="w-20 px-2.5 py-1.5 rounded-lg bg-void-900 border border-white/15 text-xs font-mono font-bold text-white text-right" /><span class="text-xs text-slate-400 font-bold">%</span></div>
          </div>
          <div class="flex justify-end gap-1.5 shrink-0"><button type="button" onclick="${editFn}" class="p-2 rounded-lg bg-void-800 hover:bg-sky-500/25 text-slate-300 hover:text-sky-300 border border-white/10"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button><button type="button" onclick="${delFn}" class="p-2 rounded-lg bg-void-800 hover:bg-rose-500/25 text-slate-300 hover:text-rose-400 border border-white/10"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button></div>
        </div>`;
      }).join('');
  refreshIcons();
}

function handleChanceChange(type, id, rawVal, source) {
  const pool = type === 'element' ? appData.elements : appData.clans;
  const item = pool.find(x => x.id === id);
  if (!item) return;
  item.chance = Math.round(Math.max(0, Math.min(100, parseFloat(rawVal) || 0)) * 10) / 10;
  saveData();
  const paired = document.getElementById(source === 'range' ? `cm-num-${id}` : `cm-range-${id}`);
  if (paired) paired.value = source === 'range' ? item.chance.toFixed(1) : item.chance;
  updateChanceSumBanner(pool);
  pool.forEach(e => { const el = document.getElementById(`cm-eff-${e.id}`); if (el) el.textContent = `Eff: ${getEffectiveChance(e, pool).toFixed(1)}%`; });
  renderSummonChamber();
  renderArchive();
}

function normalizeCurrentPool() {
  const pool = chanceManagerTab === 'element' ? appData.elements : appData.clans;
  if (!pool.length) return;
  const sum = getPoolSum(pool);
  if (sum <= 0) return distributeCurrentPoolEvenly();
  let run = 0;
  pool.forEach((item, idx) => {
    item.chance = idx === pool.length - 1 ? Math.max(0, Math.round((100 - run) * 10) / 10) : Math.round(((Math.max(0, Number(item.chance) || 0) / sum) * 100) * 10) / 10;
    run += item.chance;
  });
  saveData(); renderChanceManager(); renderAll();
  showToast('Chancen auf 100.0% normalisiert!', 'gold');
}

function distributeCurrentPoolEvenly() {
  const pool = chanceManagerTab === 'element' ? appData.elements : appData.clans;
  if (!pool.length) return;
  const share = Math.round((100 / pool.length) * 10) / 10;
  let run = 0;
  pool.forEach((item, idx) => {
    item.chance = idx === pool.length - 1 ? Math.max(0, Math.round((100 - run) * 10) / 10) : share;
    run += item.chance;
  });
  saveData(); renderChanceManager(); renderAll();
  showToast('Chancen gleichmäßig auf 100.0% verteilt.');
}

/* Editoren & Löschen */
function openElementEditor(id = null) {
  if (!isAdmin) return;
  const item = id ? appData.elements.find(e => e.id === id) : null;
  document.getElementById('element-editor-title').textContent = item ? 'Element bearbeiten' : 'Neues Element anlegen';
  document.getElementById('el-id').value = item ? item.id : '';
  document.getElementById('el-name').value = item ? item.name : '';
  document.getElementById('el-rarity').value = item ? item.rarity : 'Gewöhnlich';
  document.getElementById('el-chance').value = item ? (Number(item.chance) || 0) : 10;
  document.getElementById('el-icon').value = item ? (item.icon || 'flame') : 'flame';
  document.getElementById('el-color').value = item ? (item.color || '#38bdf8') : '#38bdf8';
  document.getElementById('el-desc').value = item ? item.desc : '';
  document.getElementById('el-passive').value = item ? item.passive : '';
  document.getElementById('el-lore').value = item ? item.lore : '';
  openModal('modal-element-editor');
}

function deleteElement(id) {
  if (!isAdmin) return;
  askConfirm('Element entfernen?', 'Soll dieses Element wirklich aus dem Pool entfernt werden?', () => {
    appData.elements = appData.elements.filter(e => e.id !== id);
    saveData(); renderAll();
    if (!document.getElementById('modal-chance-manager').classList.contains('hidden')) renderChanceManager();
    showToast('Element entfernt.');
  });
}

function openClanEditor(id = null) {
  if (!isAdmin) return;
  const item = id ? appData.clans.find(c => c.id === id) : null;
  document.getElementById('clan-editor-title').textContent = item ? 'Clan bearbeiten' : 'Neuen Clan anlegen';
  document.getElementById('cl-id').value = item ? item.id : '';
  document.getElementById('cl-name').value = item ? item.name : '';
  document.getElementById('cl-rarity').value = item ? item.rarity : 'Gewöhnlich';
  document.getElementById('cl-chance').value = item ? (Number(item.chance) || 0) : 10;
  document.getElementById('cl-icon').value = item ? (item.icon || 'shield') : 'shield';
  document.getElementById('cl-color').value = item ? (item.color || '#c084fc') : '#c084fc';
  document.getElementById('cl-subtitle').value = item ? (item.subtitle || '') : '';
  document.getElementById('cl-desc').value = item ? item.desc : '';
  document.getElementById('cl-passive').value = item ? item.passive : '';
  document.getElementById('cl-lore').value = item ? item.lore : '';
  document.getElementById('cl-abilities').value = item && Array.isArray(item.abilities) ? item.abilities.join('\n') : '';
  openModal('modal-clan-editor');
}

function deleteClan(id) {
  if (!isAdmin) return;
  askConfirm('Clan entfernen?', 'Soll dieser Clan wirklich aus dem Pool entfernt werden?', () => {
    appData.clans = appData.clans.filter(c => c.id !== id);
    saveData(); renderAll();
    if (!document.getElementById('modal-chance-manager').classList.contains('hidden')) renderChanceManager();
    showToast('Clan entfernt.');
  });
}

function openRuleEditor(id = null) {
  if (!isAdmin) return;
  const item = id ? appData.rules.find(r => r.id === id) : null;
  document.getElementById('rule-editor-title').textContent = item ? 'Regel bearbeiten' : 'Neue Regel anlegen';
  document.getElementById('rl-id').value = item ? item.id : '';
  document.getElementById('rl-para').value = item ? item.paragraph : `§ ${appData.rules.length + 1}.1`;
  document.getElementById('rl-cat').value = item ? item.category : 'Charaktererstellung';
  document.getElementById('rl-title').value = item ? item.title : '';
  document.getElementById('rl-content').value = item ? item.content : '';
  openModal('modal-rule-editor');
}

function deleteRule(id) {
  if (!isAdmin) return;
  askConfirm('Regel löschen?', 'Soll diese Regel dauerhaft entfernt werden?', () => {
    appData.rules = appData.rules.filter(r => r.id !== id);
    saveData(); renderRules();
    showToast('Regel gelöscht.');
  });
}

function openJsonIO() { if (!isAdmin) return; document.getElementById('json-io-textarea').value = JSON.stringify(appData, null, 2); openModal('modal-json-io'); }
function copyJsonExport() { showToast(copyTextToClipboard(document.getElementById('json-io-textarea').value) ? 'JSON-Backup kopiert!' : 'Kopieren fehlgeschlagen.', 'gold'); }

function importJsonData() {
  try {
    const parsed = JSON.parse(document.getElementById('json-io-textarea').value);
    if (!parsed || !Array.isArray(parsed.elements) || !Array.isArray(parsed.clans) || !Array.isArray(parsed.rules)) return showToast('Ungültiges JSON-Format.', 'error');
    appData = {
      systemTitle: parsed.systemTitle || 'AETHERIA KODEX',
      settings: { defaultTotalRolls: Math.max(2, Math.min(99, parseInt(parsed.settings?.defaultTotalRolls, 10) || 5)) },
      elements: parsed.elements, clans: parsed.clans, rules: parsed.rules
    };
    saveData(); closeModal('modal-json-io'); renderAll();
    showToast('Daten erfolgreich importiert!', 'gold');
  } catch { showToast('JSON konnte nicht gelesen werden.', 'error'); }
}

/* Spielleiter-Steuerung & Global Render */
function renderGMControls() {
  document.getElementById('btn-open-login').classList.toggle('hidden', isAdmin);
  const badge = document.getElementById('admin-status-badge');
  badge.classList.toggle('hidden', !isAdmin);
  badge.classList.toggle('flex', isAdmin);
  document.getElementById('gm-control-wrapper').classList.toggle('hidden', !isAdmin);
  document.querySelectorAll('.admin-only').forEach(el => el.classList.toggle('hidden', !isAdmin));
  document.getElementById('gm-default-total-rolls').value = appData.settings.defaultTotalRolls;
  document.getElementById('gm-live-remaining').textContent = getRemainingRolls();
}

function gmAdjustSessionRolls(delta) {
  if (!isAdmin) return;
  const used = session.elementUsed + session.clanUsed;
  const next = Math.max(used, session.totalRolls + delta);
  if (next === session.totalRolls && delta < 0) return showToast('Kann nicht unter verbrauchte Rolls reduziert werden.', 'error');
  session.totalRolls = next;
  saveSession(); renderSummonChamber(); renderGMControls();
  showToast(`Session-Pool angepasst (${delta > 0 ? '+' + delta : delta}).`, 'gold');
}

function renderSystemTitle() {
  const title = appData.systemTitle || 'AETHERIA KODEX';
  document.getElementById('nav-system-title').textContent = title;
  document.title = `${title} — Pen & Paper Beschwörung, Clans & Regelwerk`;
}

function renderAll() { renderSystemTitle(); renderGMControls(); renderSummonChamber(); renderArchive(); renderRules(); refreshIcons(); }

function bindEvents() {
  document.querySelectorAll('[data-tab-btn]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab-btn'))));
  document.getElementById('btn-confirm-switch').addEventListener('click', confirmAltarSwitch);
  document.getElementById('btn-confirm-yes').addEventListener('click', () => { closeModal('modal-confirm'); if (typeof confirmAction === 'function') { const fn = confirmAction; confirmAction = null; fn(); } });

  document.getElementById('btn-open-login').addEventListener('click', () => {
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').classList.add('hidden');
    openModal('modal-login');
    setTimeout(() => document.getElementById('login-password').focus(), 50);
  });

  document.getElementById('form-login').addEventListener('submit', e => {
    e.preventDefault();
    if (document.getElementById('login-password').value === ADMIN_PW) { isAdmin = true; closeModal('modal-login'); renderAll(); showToast('Spielleiter-Modus aktiviert!', 'gold'); }
    else document.getElementById('login-error').classList.remove('hidden');
  });

  document.getElementById('btn-logout').addEventListener('click', () => { isAdmin = false; renderAll(); showToast('Spielleiter-Modus beendet.'); });

  const toggleGm = () => document.getElementById('gm-panel-body').classList.toggle('hidden');
  document.getElementById('btn-toggle-gm-panel').addEventListener('click', toggleGm);
  document.getElementById('btn-gm-expand').addEventListener('click', toggleGm);
  document.getElementById('btn-gm-add-element').addEventListener('click', () => openElementEditor());
  document.getElementById('btn-gm-add-clan').addEventListener('click', () => openClanEditor());
  document.getElementById('btn-gm-add-rule').addEventListener('click', () => openRuleEditor());
  document.getElementById('btn-gm-edit-title').addEventListener('click', () => { document.getElementById('sys-title-input').value = appData.systemTitle; openModal('modal-title-editor'); });

  document.getElementById('btn-save-default-limit').addEventListener('click', () => {
    appData.settings.defaultTotalRolls = Math.max(2, Math.min(99, parseInt(document.getElementById('gm-default-total-rolls').value, 10) || 5));
    saveData(); renderGMControls(); showToast(`Standard-Limit auf ${appData.settings.defaultTotalRolls} Rolls gespeichert.`, 'gold');
  });

  document.getElementById('btn-gm-reset-session').addEventListener('click', () => {
    askConfirm('Neue Charakter-Session starten?', `Alle Versiegelungen werden aufgehoben (${appData.settings.defaultTotalRolls} Rolls).`, () => {
      session = createFreshSession(appData.settings.defaultTotalRolls); saveSession(); renderSummonChamber(); renderGMControls(); showToast('Neue Session gestartet!', 'gold');
    });
  });

  document.getElementById('btn-gm-factory-reset').addEventListener('click', () => {
    askConfirm('Auf Demo-Daten zurücksetzen?', 'Alle eigenen Elemente, Clans, Chancen und Regeln werden zurückgesetzt.', () => {
      appData = structuredClone(DEFAULT_DATA); session = createFreshSession(appData.settings.defaultTotalRolls); saveData(); saveSession(); renderAll(); showToast('Demo-Daten wiederhergestellt.');
    });
  });

  document.getElementById('form-element').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('el-id').value;
    const p = { id: id || `el-${Date.now()}`, name: document.getElementById('el-name').value.trim(), rarity: document.getElementById('el-rarity').value, chance: Math.max(0, Math.min(100, parseFloat(document.getElementById('el-chance').value) || 0)), icon: document.getElementById('el-icon').value.trim() || 'flame', color: document.getElementById('el-color').value || '#38bdf8', desc: document.getElementById('el-desc').value.trim(), passive: document.getElementById('el-passive').value.trim(), lore: document.getElementById('el-lore').value.trim() };
    appData.elements = id ? appData.elements.map(x => x.id === id ? p : x) : [...appData.elements, p];
    saveData(); closeModal('modal-element-editor'); renderAll();
    if (!document.getElementById('modal-chance-manager').classList.contains('hidden')) renderChanceManager();
    showToast('Element gespeichert.');
  });

  document.getElementById('form-clan').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('cl-id').value;
    const p = { id: id || `cl-${Date.now()}`, name: document.getElementById('cl-name').value.trim(), rarity: document.getElementById('cl-rarity').value, chance: Math.max(0, Math.min(100, parseFloat(document.getElementById('cl-chance').value) || 0)), color: document.getElementById('cl-color').value || '#c084fc', subtitle: document.getElementById('cl-subtitle').value.trim(), icon: document.getElementById('cl-icon').value.trim() || 'shield', desc: document.getElementById('cl-desc').value.trim(), passive: document.getElementById('cl-passive').value.trim(), lore: document.getElementById('cl-lore').value.trim(), abilities: document.getElementById('cl-abilities').value.split('\n').map(s => s.trim()).filter(Boolean) };
    appData.clans = id ? appData.clans.map(x => x.id === id ? p : x) : [...appData.clans, p];
    saveData(); closeModal('modal-clan-editor'); renderAll();
    if (!document.getElementById('modal-chance-manager').classList.contains('hidden')) renderChanceManager();
    showToast('Clan gespeichert.');
  });

  document.getElementById('form-rule').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('rl-id').value;
    const p = { id: id || `rl-${Date.now()}`, paragraph: document.getElementById('rl-para').value.trim(), category: document.getElementById('rl-cat').value, title: document.getElementById('rl-title').value.trim(), content: document.getElementById('rl-content').value.trim() };
    appData.rules = id ? appData.rules.map(x => x.id === id ? p : x) : [...appData.rules, p];
    saveData(); closeModal('modal-rule-editor'); renderRules(); showToast('Regel gespeichert.');
  });

  document.getElementById('form-title').addEventListener('submit', e => {
    e.preventDefault();
    const next = document.getElementById('sys-title-input').value.trim();
    if (!next) return;
    appData.systemTitle = next; saveData(); closeModal('modal-title-editor'); renderSystemTitle(); showToast('System-Titel aktualisiert!', 'gold');
  });

  document.getElementById('archive-search').addEventListener('input', e => { archiveSearch = e.target.value; renderArchive(); });
  document.getElementById('rule-search').addEventListener('input', e => { ruleSearch = e.target.value; renderRules(); });

  document.querySelectorAll('[id^="modal-"]').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('[id^="modal-"]').forEach(m => { if (!m.classList.contains('hidden')) closeModal(m.id); }); });
}

function initApp() {
  try {
    mountModals();
    bindEvents();
    switchTab('beschwoerung');
    renderAll();
    initParticleCanvas();
  } catch (err) {
    console.error('Initialisierungsfehler:', err);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
