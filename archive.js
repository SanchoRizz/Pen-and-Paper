/* ============================================================================
   AETHERIA KODEX — Clans & Elemente Archiv, Detail-Ansicht & Regelwerk
   ============================================================================ */

function renderArchive() {
  document.getElementById('archive-type-filters').innerHTML = ['Alle', 'Elemente', 'Clans'].map(t =>
    `<button type="button" onclick="setArchiveType('${t}')" class="px-3 py-1 rounded-lg text-xs font-bold transition-all ${archiveTypeFilter === t ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'}">${t}</button>`
  ).join('');

  document.getElementById('archive-rarity-filters').innerHTML = ['Alle', 'Gewöhnlich', 'Selten', 'Episch', 'Legendär', 'Mythisch'].map(r => {
    const rConf = RARITY_CONFIG[r];
    const cls = archiveRarityFilter === r
      ? (rConf ? rConf.badgeClass : 'bg-white/15 text-white border-white/40')
      : 'bg-void-900 text-slate-400 border-white/10 hover:text-white';
    return `<button type="button" onclick="setArchiveRarity('${r}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${cls}">${r}</button>`;
  }).join('');

  const q = archiveSearch.trim().toLowerCase();
  const showEl = archiveTypeFilter === 'Alle' || archiveTypeFilter === 'Elemente';
  const showCl = archiveTypeFilter === 'Alle' || archiveTypeFilter === 'Clans';
  document.getElementById('archive-elements-wrap').classList.toggle('hidden', !showEl);
  document.getElementById('archive-clans-wrap').classList.toggle('hidden', !showCl);

  if (showEl) {
    const list = appData.elements.filter(x => (archiveRarityFilter === 'Alle' || x.rarity === archiveRarityFilter) && (!q || `${x.name} ${x.desc} ${x.passive} ${x.lore}`.toLowerCase().includes(q)));
    document.getElementById('archive-elements-grid').innerHTML = list.length
      ? list.map(item => buildArchiveCard('element', item, appData.elements)).join('')
      : '<div class="col-span-full p-8 rounded-2xl bg-void-900/60 border border-white/10 text-center text-sm text-slate-400">Keine Elemente für diesen Filter gefunden.</div>';
  }

  if (showCl) {
    const list = appData.clans.filter(x => (archiveRarityFilter === 'Alle' || x.rarity === archiveRarityFilter) && (!q || `${x.name} ${x.subtitle || ''} ${x.desc} ${x.passive} ${x.lore}`.toLowerCase().includes(q)));
    document.getElementById('archive-clans-grid').innerHTML = list.length
      ? list.map(item => buildArchiveCard('clan', item, appData.clans)).join('')
      : '<div class="col-span-full p-8 rounded-2xl bg-void-900/60 border border-white/10 text-center text-sm text-slate-400">Keine Clans für diesen Filter gefunden.</div>';
  }
  refreshIcons();
}

function buildArchiveCard(type, item, pool) {
  const rConf = RARITY_CONFIG[item.rarity] || RARITY_CONFIG['Gewöhnlich'];
  const accent = item.color || rConf.hex;
  const eff = getEffectiveChance(item, pool);
  const editFn = type === 'element' ? `openElementEditor('${escapeHTML(item.id)}')` : `openClanEditor('${escapeHTML(item.id)}')`;
  const delFn = type === 'element' ? `deleteElement('${escapeHTML(item.id)}')` : `deleteClan('${escapeHTML(item.id)}')`;

  return `
    <div onclick="openDetailModal('${type}', '${escapeHTML(item.id)}')" class="obsidian-card cursor-pointer rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden group">
      <div class="absolute top-0 inset-x-0 h-1" style="background:linear-gradient(90deg, transparent, ${escapeHTML(accent)}, transparent);"></div>
      <div>
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0" style="background-color:${escapeHTML(accent)}20; border-color:${escapeHTML(accent)}50; color:${escapeHTML(accent)};">
            <i data-lucide="${escapeHTML(item.icon || (type === 'element' ? 'flame' : 'shield'))}" class="w-5 h-5"></i>
          </div>
          <div class="flex flex-col items-end gap-1">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${rConf.badgeClass}">${escapeHTML(item.rarity)}</span>
            <span class="text-[11px] font-mono text-slate-400">${eff.toFixed(1)}%</span>
          </div>
        </div>
        <h4 class="font-display font-bold text-lg text-white group-hover:text-sky-300 uppercase">${escapeHTML(item.name)}</h4>
        ${item.subtitle ? `<p class="text-[11px] font-semibold mt-0.5" style="color:${escapeHTML(accent)};">${escapeHTML(item.subtitle)}</p>` : ''}
        <p class="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">${escapeHTML(item.desc)}</p>
      </div>
      <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        <span class="text-[11px] text-amber-300/90 truncate flex-1">${escapeHTML(item.passive)}</span>
        ${isAdmin ? `<div class="flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">
          <button type="button" onclick="${editFn}" title="Bearbeiten" class="p-1.5 rounded-lg bg-void-800 hover:bg-sky-500/25 text-slate-300 hover:text-sky-300 border border-white/10"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
          <button type="button" onclick="${delFn}" title="Entfernen" class="p-1.5 rounded-lg bg-void-800 hover:bg-rose-500/25 text-slate-300 hover:text-rose-400 border border-white/10"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </div>` : ''}
      </div>
    </div>`;
}

function setArchiveType(t) { archiveTypeFilter = t; renderArchive(); }
function setArchiveRarity(r) { archiveRarityFilter = r; renderArchive(); }

function openDetailModal(type, id) {
  const pool = type === 'element' ? appData.elements : appData.clans;
  const item = pool.find(x => x.id === id);
  if (!item) return;

  const rConf = RARITY_CONFIG[item.rarity] || RARITY_CONFIG['Gewöhnlich'];
  const accent = item.color || rConf.hex;
  const eff = getEffectiveChance(item, pool);
  const editFn = type === 'element' ? `closeModal('modal-detail'); openElementEditor('${escapeHTML(item.id)}')` : `closeModal('modal-detail'); openClanEditor('${escapeHTML(item.id)}')`;
  const delFn = type === 'element' ? `closeModal('modal-detail'); deleteElement('${escapeHTML(item.id)}')` : `closeModal('modal-detail'); deleteClan('${escapeHTML(item.id)}')`;

  const abilitiesHtml = (type === 'clan' && Array.isArray(item.abilities) && item.abilities.length > 0)
    ? `<div class="space-y-2"><h5 class="text-xs font-bold uppercase tracking-widest text-purple-300">Clan-Techniken</h5><ul class="space-y-1.5">${item.abilities.map(ab => `<li class="px-3.5 py-2 rounded-xl bg-void-950/90 border border-white/10 text-xs text-slate-200 flex items-start gap-2"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"></i><span>${escapeHTML(ab)}</span></li>`).join('')}</ul></div>`
    : '';

  document.getElementById('detail-modal-content').innerHTML = `
    <div class="p-6 border-b border-white/10" style="background:linear-gradient(135deg, ${escapeHTML(accent)}22 0%, rgba(7,9,19,0.96) 75%);">
      <div class="flex items-start justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0" style="background-color:${escapeHTML(accent)}24; border-color:${escapeHTML(accent)}70; color:${escapeHTML(accent)};"><i data-lucide="${escapeHTML(item.icon || 'sparkles')}" class="w-7 h-7"></i></div>
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${rConf.badgeClass}">${escapeHTML(item.rarity)}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-void-950/80 text-slate-300 border border-white/10">Chance: ${eff.toFixed(1)}% (Wert: ${Number(item.chance || 0).toFixed(1)}%)</span>
            </div>
            <h3 class="font-display font-extrabold text-2xl text-white uppercase">${escapeHTML(item.name)}</h3>
            ${item.subtitle ? `<p class="text-xs font-semibold mt-0.5" style="color:${escapeHTML(accent)};">${escapeHTML(item.subtitle)}</p>` : ''}
          </div>
        </div>
        <button type="button" onclick="closeModal('modal-detail')" class="p-1.5 rounded-lg text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
    </div>
    <div class="p-6 space-y-5">
      <p class="text-sm text-slate-200 leading-relaxed">${escapeHTML(item.desc)}</p>
      <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30"><div class="text-[11px] font-bold uppercase text-amber-300 mb-1">Passiver Bonus</div><div class="text-sm text-white font-medium">${escapeHTML(item.passive)}</div></div>
      <div class="space-y-1.5"><h5 class="text-xs font-bold uppercase tracking-widest text-sky-400">Lore &amp; Hintergrund</h5><p class="text-sm text-slate-300 leading-relaxed whitespace-pre-line">${escapeHTML(item.lore)}</p></div>
      ${abilitiesHtml}
      <div class="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        ${isAdmin ? `<div class="flex items-center gap-2"><button type="button" onclick="${editFn}" class="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold uppercase">Bearbeiten</button><button type="button" onclick="${delFn}" class="px-3.5 py-2 rounded-xl bg-rose-600/25 hover:bg-rose-600/40 text-rose-300 border border-rose-500/40 text-xs font-bold uppercase">Entfernen</button></div>` : '<span></span>'}
        <button type="button" onclick="closeModal('modal-detail')" class="px-4 py-2 rounded-xl bg-void-800 hover:bg-void-700 text-slate-200 text-xs font-bold uppercase">Schließen</button>
      </div>
    </div>`;
  openModal('modal-detail');
  refreshIcons();
}

function renderRules() {
  const cats = ['Alle', 'Charaktererstellung', 'Kampf & Würfel', 'Elemente & Clans', 'Rollenspiel-Kodex'];
  document.getElementById('rule-category-filters').innerHTML = cats.map(cat =>
    `<button type="button" onclick="setRuleCat('${escapeHTML(cat)}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${ruleCatFilter === cat ? 'bg-emerald-600/25 text-emerald-300 border-emerald-400/50' : 'bg-void-900 text-slate-400 border-white/10 hover:text-white'}">${escapeHTML(cat)}</button>`
  ).join('');

  const q = ruleSearch.trim().toLowerCase();
  const list = appData.rules.filter(r => (ruleCatFilter === 'Alle' || r.category === ruleCatFilter) && (!q || `${r.paragraph} ${r.title} ${r.category} ${r.content}`.toLowerCase().includes(q)));

  document.getElementById('rules-grid').innerHTML = list.length === 0
    ? '<div class="col-span-full p-8 rounded-2xl bg-void-900/60 border border-white/10 text-center text-sm text-slate-400">Keine Regeln für diese Suche gefunden.</div>'
    : list.map(r => `
        <article class="obsidian-card rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <div class="flex items-center gap-2"><span class="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 text-xs font-mono font-bold">${escapeHTML(r.paragraph)}</span><span class="text-[11px] font-semibold uppercase text-slate-400">${escapeHTML(r.category)}</span></div>
              ${isAdmin ? `<div class="flex items-center gap-1"><button type="button" onclick="openRuleEditor('${escapeHTML(r.id)}')" class="p-1.5 rounded-lg bg-void-800 hover:bg-emerald-500/25 text-slate-300 hover:text-emerald-300 border border-white/10"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button><button type="button" onclick="deleteRule('${escapeHTML(r.id)}')" class="p-1.5 rounded-lg bg-void-800 hover:bg-rose-500/25 text-slate-300 hover:text-rose-400 border border-white/10"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button></div>` : ''}
            </div>
            <h3 class="font-display font-bold text-lg text-white">${escapeHTML(r.title)}</h3>
            <p class="text-sm text-slate-300 mt-2 leading-relaxed whitespace-pre-line">${escapeHTML(r.content)}</p>
          </div>
        </article>`).join('');
  refreshIcons();
}

function setRuleCat(cat) { ruleCatFilter = cat; renderRules(); }
