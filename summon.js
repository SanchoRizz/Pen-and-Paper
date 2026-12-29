/* ============================================================================
   AETHERIA KODEX — Beschwörungskammer, Gemeinsamer Roll-Pool & Versiegelung
   ============================================================================ */

function handleAltarClick(targetAltar) {
  if (isRolling) return;
  const isTargetLocked = targetAltar === 'element' ? session.elementLocked : session.clanLocked;

  if (isTargetLocked) {
    const label = targetAltar === 'element' ? 'Element-Altar' : 'Clan-Altar';
    showToast(`Der ${label} ist endgültig versiegelt! Verbleibende Rolls können dort nicht mehr genutzt werden.`, 'error');
    return;
  }
  if (session.activeAltar === targetAltar) return;

  const currentAltar = session.activeAltar;
  const currentUsed = currentAltar === 'element' ? session.elementUsed : session.clanUsed;
  const currentLocked = currentAltar === 'element' ? session.elementLocked : session.clanLocked;

  if (currentUsed > 0 && !currentLocked) {
    pendingSwitchTarget = targetAltar;
    const fromName = currentAltar === 'element' ? 'Element' : 'Clan';
    const toName = targetAltar === 'element' ? 'Element-Altar' : 'Clan-Altar';
    const item = currentAltar === 'element' ? session.elementItem : session.clanItem;
    const rem = getRemainingRolls();

    document.getElementById('switch-warning-title').textContent = `Wechsel zum ${toName}`;
    document.getElementById('switch-warning-text').innerHTML =
      `Dein aktuelles ${fromName} (<strong class="text-white">${escapeHTML(item ? item.name : '—')}</strong>) wird <strong class="text-rose-400">endgültig versiegelt</strong>.<br><br>` +
      `Nach dem Wechsel kannst du <strong>nie wieder</strong> zum ${fromName}-Altar zurückkehren – selbst wenn am Ende noch Rolls übrig bleiben.<br><br>` +
      `Deine <strong class="text-sky-300">${rem} verbleibenden Rolls</strong> aus dem gemeinsamen Pool nimmst du mit zum ${toName}.`;
    openModal('modal-switch-warning');
    return;
  }

  session.activeAltar = targetAltar;
  saveSession();
  renderSummonChamber();
}

function confirmAltarSwitch() {
  if (!pendingSwitchTarget) return;
  const fromAltar = session.activeAltar;
  if (fromAltar === 'element') session.elementLocked = true;
  else session.clanLocked = true;

  session.activeAltar = pendingSwitchTarget;
  pendingSwitchTarget = null;
  saveSession();
  closeModal('modal-switch-warning');
  renderSummonChamber();
  showToast(`${fromAltar === 'element' ? 'Element' : 'Clan'} endgültig versiegelt! Du kannst jetzt am anderen Altar beschwören.`, 'gold');
}

function finishSummoning() {
  if (isRolling) return;
  askConfirm(
    'Beschwörung abschließen?',
    'Beide Altäre werden endgültig versiegelt und alle übrigen Rolls dieser Session verfallen.',
    () => {
      session.elementLocked = true;
      session.clanLocked = true;
      saveSession();
      renderSummonChamber();
      showToast('Beschwörung abgeschlossen & versiegelt!', 'gold');
    }
  );
}

function performSummon() {
  if (isRolling) return;
  const altar = session.activeAltar;
  const isLocked = altar === 'element' ? session.elementLocked : session.clanLocked;
  const remaining = getRemainingRolls();
  const pool = altar === 'element' ? appData.elements : appData.clans;

  if (isLocked) return showToast('Dieser Altar ist bereits versiegelt!', 'error');
  if (remaining <= 0) return showToast('Keine Rolls mehr im gemeinsamen Pool übrig!', 'error');

  const rolled = rollWeightedItem(pool);
  if (!rolled) return showToast('Kein Eintrag mit Chance > 0% im aktuellen Pool vorhanden!', 'error');

  isRolling = true;
  const circleWrapper = document.getElementById('magic-circle-wrapper');
  const resultSlot = document.getElementById('summon-result-slot');
  const summonBtn = document.getElementById('btn-summon-now');
  const summonLabel = document.getElementById('btn-summon-label');
  const burstOverlay = document.getElementById('summon-burst-overlay');

  resultSlot.classList.add('hidden');
  circleWrapper.classList.add('summon-charging');
  summonBtn.disabled = true;
  summonLabel.textContent = 'Beschwörung läuft...';

  setTimeout(() => {
    if (altar === 'element') { session.elementUsed += 1; session.elementItem = { ...rolled }; }
    else { session.clanUsed += 1; session.clanItem = { ...rolled }; }

    const timeStr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    session.history.unshift({ altar, name: rolled.name, rarity: rolled.rarity, icon: rolled.icon, color: rolled.color, time: timeStr });
    if (session.history.length > 30) session.history.pop();
    saveSession();

    const rConf = RARITY_CONFIG[rolled.rarity] || RARITY_CONFIG['Gewöhnlich'];
    circleWrapper.classList.remove('summon-charging');
    burstOverlay.classList.remove('burst-active');
    void burstOverlay.offsetWidth;
    burstOverlay.style.background = rConf.burstBg;
    burstOverlay.classList.add('burst-active');

    isRolling = false;
    renderSummonChamber(true);
    renderGMControls();
    showToast(`${rolled.name} (${rolled.rarity}) beschworen!`, (rolled.rarity === 'Legendär' || rolled.rarity === 'Mythisch') ? 'gold' : 'info');
  }, 900);
}

function renderSummonChamber(animateReveal = false) {
  const altar = session.activeAltar;
  const remaining = getRemainingRolls();
  const total = session.totalRolls;

  document.getElementById('pool-remaining-big').textContent = `${remaining} / ${total}`;
  document.getElementById('mini-el-used').textContent = `${session.elementUsed}x`;
  document.getElementById('mini-cl-used').textContent = `${session.clanUsed}x`;
  document.getElementById('mini-total-rem').textContent = `${remaining}`;

  const orbsEl = document.getElementById('pool-energy-orbs');
  const maxOrbs = Math.min(total, 15);
  let orbsHtml = '';
  for (let i = 0; i < maxOrbs; i++) {
    orbsHtml += i < remaining
      ? `<span class="w-4 h-4 rounded-full bg-gradient-to-br from-sky-300 via-sky-400 to-purple-500 shadow-[0_0_10px_rgba(56,189,248,0.8)] border border-white/40"></span>`
      : `<span class="w-4 h-4 rounded-full bg-void-950 border border-white/15 opacity-50"></span>`;
  }
  if (total > 15) orbsHtml += `<span class="px-2 py-0.5 rounded-md bg-void-800 border border-white/10 text-[11px] font-bold text-sky-300">+${total - 15}</span>`;
  orbsEl.innerHTML = orbsHtml;

  updateAltarCard('element', altar === 'element', session.elementLocked, session.elementUsed, session.elementItem);
  updateAltarCard('clan', altar === 'clan', session.clanLocked, session.clanUsed, session.clanItem);

  const isAltarLocked = altar === 'element' ? session.elementLocked : session.clanLocked;
  const curItem = altar === 'element' ? session.elementItem : session.clanItem;
  const pool = altar === 'element' ? appData.elements : appData.clans;
  const poolSum = getPoolSum(pool);

  const labelEl = document.getElementById('stage-altar-label');
  labelEl.textContent = isAltarLocked ? 'Versiegelter Altar' : 'Aktiver Altar';
  labelEl.className = `text-xs font-bold uppercase tracking-widest ${altar === 'element' ? 'text-sky-400' : 'text-purple-400'}`;
  document.getElementById('stage-altar-title').textContent = altar === 'element' ? 'Element-Altar' : 'Clan-Altar';
  document.getElementById('btn-finish-summon').classList.toggle('hidden', !(session.elementItem || session.clanItem) || (session.elementLocked && session.clanLocked));

  const svg = document.getElementById('magic-circle-svg');
  svg.style.color = curItem ? (curItem.color || RARITY_CONFIG[curItem.rarity]?.hex || '#38bdf8') : (altar === 'element' ? '#38bdf8' : '#c084fc');

  const slot = document.getElementById('summon-result-slot');
  if (curItem) {
    const rConf = RARITY_CONFIG[curItem.rarity] || RARITY_CONFIG['Gewöhnlich'];
    const accent = curItem.color || rConf.hex;
    const isHigh = curItem.rarity === 'Legendär' || curItem.rarity === 'Mythisch';
    slot.classList.remove('hidden');
    slot.innerHTML = `
      <div onclick="openDetailModal('${altar}', '${escapeHTML(curItem.id)}')" class="${animateReveal ? 'reveal-animate' : ''} ${isHigh ? 'legendary-glow' : ''} cursor-pointer relative w-full max-w-sm p-6 rounded-2xl bg-void-950/95 border-2 text-center transition-transform hover:scale-[1.02]" style="border-color:${escapeHTML(accent)}; box-shadow:${rConf.cardShadow};">
        ${isHigh ? `<div class="pointer-events-none absolute -inset-1 rounded-2xl border-2 legendary-ring-pulse" style="border-color:${escapeHTML(accent)};"></div>` : ''}
        <div class="flex items-center justify-center gap-2 mb-3">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${rConf.badgeClass}">${escapeHTML(curItem.rarity)}</span>
          ${isAltarLocked ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/40">Versiegelt</span>` : ''}
        </div>
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center border" style="background-color:${escapeHTML(accent)}20; border-color:${escapeHTML(accent)}66; color:${escapeHTML(accent)};">
          <i data-lucide="${escapeHTML(curItem.icon || 'sparkles')}" class="w-8 h-8"></i>
        </div>
        <h4 class="font-display font-extrabold text-2xl text-white uppercase">${escapeHTML(curItem.name)}</h4>
        ${curItem.subtitle ? `<p class="text-xs font-semibold mt-0.5" style="color:${escapeHTML(accent)};">${escapeHTML(curItem.subtitle)}</p>` : ''}
        <p class="text-xs text-slate-300 mt-2.5 leading-relaxed">${escapeHTML(curItem.desc)}</p>
        <div class="mt-3 pt-2.5 border-t border-white/10 text-[11px] text-slate-300"><span class="text-amber-300 font-bold uppercase">Passiv:</span> ${escapeHTML(curItem.passive)}</div>
        <div class="mt-2.5 text-[10px] uppercase tracking-wider text-sky-400/80 font-semibold">Klicken für Details &amp; Lore</div>
      </div>`;
  } else {
    slot.classList.add('hidden');
    slot.innerHTML = '';
  }

  let disabledReason = '';
  if (isAltarLocked) disabledReason = 'Dieser Altar ist endgültig versiegelt.';
  else if (remaining <= 0) disabledReason = 'Alle Rolls aus dem gemeinsamen Pool wurden verbraucht.';
  else if (poolSum <= 0) disabledReason = 'Aktiver Pool enthält keine Einträge mit Chance > 0%.';

  document.getElementById('btn-summon-now').disabled = Boolean(disabledReason) || isRolling;
  if (!isRolling) {
    const usedHere = altar === 'element' ? session.elementUsed : session.clanUsed;
    document.getElementById('btn-summon-label').textContent = isAltarLocked
      ? 'Altar versiegelt'
      : usedHere > 0
        ? `${altar === 'element' ? 'Element' : 'Clan'} neu beschwören (${remaining} übrig)`
        : `${altar === 'element' ? 'Element' : 'Clan'} beschwören`;
  }

  const statusNote = document.getElementById('stage-status-note');
  statusNote.textContent = disabledReason;
  statusNote.classList.toggle('hidden', !disabledReason);

  const otherAltar = altar === 'element' ? 'clan' : 'element';
  const otherUsed = otherAltar === 'element' ? session.elementUsed : session.clanUsed;
  const otherLocked = otherAltar === 'element' ? session.elementLocked : session.clanLocked;
  const showLastWarn = !isAltarLocked && remaining === 1 && otherUsed === 0 && !otherLocked;
  document.getElementById('last-roll-warning').classList.toggle('hidden', !showLastWarn);
  if (showLastWarn) {
    document.getElementById('last-roll-warning-text').textContent =
      `Achtung: Letzter Roll! Wenn du jetzt hier rollst, bleiben 0 Rolls für den ${otherAltar === 'element' ? 'Element-Altar' : 'Clan-Altar'} übrig.`;
  }

  renderCodexBox('codex-element-box', 'Element', 'flame', 'text-sky-400', session.elementItem, session.elementLocked, 'element');
  renderCodexBox('codex-clan-box', 'Clan & Blutlinie', 'shield', 'text-purple-400', session.clanItem, session.clanLocked, 'clan');
  document.getElementById('btn-copy-discord').disabled = !(session.elementItem || session.clanItem);

  document.getElementById('pool-panel-heading').textContent = altar === 'element' ? 'Element-Pool & Drop-Chancen' : 'Clan-Pool & Drop-Chancen';
  const is100 = Math.abs(poolSum - 100) < 0.05;
  const sumBadge = document.getElementById('pool-sum-badge');
  sumBadge.textContent = is100 ? 'Summe: 100.0%' : `Summe: ${poolSum.toFixed(1)}% (anteilig skaliert)`;
  sumBadge.className = `px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${is100 ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40' : 'bg-amber-500/15 text-amber-300 border-amber-400/40'}`;

  document.getElementById('active-pool-list').innerHTML = pool.length === 0
    ? '<p class="text-xs text-slate-400">Keine Einträge vorhanden.</p>'
    : pool.map(item => {
        const accent = item.color || (RARITY_CONFIG[item.rarity]?.hex || '#94a3b8');
        const eff = getEffectiveChance(item, pool);
        return `<button type="button" onclick="openDetailModal('${altar}', '${escapeHTML(item.id)}')" class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-void-950/85 hover:bg-void-800 border border-white/10 text-xs ${(Number(item.chance) || 0) <= 0 ? 'opacity-45 line-through' : ''}">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color:${escapeHTML(accent)};"></span>
          <span class="font-semibold text-white">${escapeHTML(item.name)}</span>
          <span class="text-[10px] font-mono text-slate-300">${eff.toFixed(1)}%</span>
        </button>`;
      }).join('');

  document.getElementById('roll-history-list').innerHTML = session.history.length === 0
    ? '<p class="text-xs text-slate-400 py-4 text-center">Noch keine Beschwörungen in dieser Session.</p>'
    : session.history.map((h, idx) => {
        const rConf = RARITY_CONFIG[h.rarity] || RARITY_CONFIG['Gewöhnlich'];
        return `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-void-950/80 border border-white/5 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[10px] font-mono text-slate-500">#${session.history.length - idx}</span>
            <span class="w-2 h-2 rounded-full shrink-0" style="background-color:${escapeHTML(h.color || rConf.hex)};"></span>
            <span class="font-semibold text-white truncate">${escapeHTML(h.name)}</span>
            <span class="text-[10px] uppercase px-1.5 py-0.5 rounded border ${rConf.badgeClass}">${escapeHTML(h.rarity)}</span>
          </div>
          <span class="text-[10px] text-slate-400 shrink-0">${h.altar === 'element' ? 'Element' : 'Clan'} · ${escapeHTML(h.time)}</span>
        </div>`;
      }).join('');

  refreshIcons();
}

function updateAltarCard(type, isActive, isLocked, used, item) {
  const card = document.getElementById(`altar-card-${type}`);
  const badge = document.getElementById(`status-badge-${type}`);
  document.getElementById(`altar-used-${type}`).textContent = `${used}x gerollt`;
  document.getElementById(`altar-preview-${type}`).textContent = item ? `${item.name} (${item.rarity})` : 'Noch nicht beschworen';

  card.classList.remove('border-sky-400', 'border-purple-400', 'border-rose-500/40', 'border-white/10', 'opacity-70', 'shadow-lg', 'shadow-sky-500/15', 'shadow-purple-500/15');
  if (isLocked) {
    card.classList.add('border-rose-500/40', 'opacity-70');
    badge.textContent = 'Versiegelt';
    badge.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase border bg-rose-500/20 text-rose-300 border-rose-500/40';
  } else if (isActive) {
    const isEl = type === 'element';
    card.classList.add(isEl ? 'border-sky-400' : 'border-purple-400', 'shadow-lg', isEl ? 'shadow-sky-500/15' : 'shadow-purple-500/15');
    badge.textContent = 'Aktiv';
    badge.className = `px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase border ${isEl ? 'bg-sky-500/20 text-sky-300 border-sky-400/50' : 'bg-purple-500/20 text-purple-300 border-purple-400/50'}`;
  } else {
    card.classList.add('border-white/10');
    badge.textContent = 'Bereit';
    badge.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase border bg-void-800 text-slate-300 border-white/15';
  }
}

function renderCodexBox(boxId, title, icon, iconClass, item, isLocked, type) {
  const box = document.getElementById(boxId);
  if (!item) {
    box.innerHTML = `<div class="flex items-center justify-between text-xs text-slate-400 mb-1"><span class="font-bold uppercase flex items-center gap-1.5"><i data-lucide="${icon}" class="w-3.5 h-3.5 ${iconClass}"></i> ${title}</span><span class="text-[10px] text-slate-500">Offen</span></div><p class="text-xs text-slate-500 italic">Noch nicht beschworen...</p>`;
    return;
  }
  const rConf = RARITY_CONFIG[item.rarity] || RARITY_CONFIG['Gewöhnlich'];
  const accent = item.color || rConf.hex;
  box.innerHTML = `
    <div onclick="openDetailModal('${type}', '${escapeHTML(item.id)}')" class="cursor-pointer group">
      <div class="flex items-center justify-between text-xs mb-2">
        <span class="font-bold uppercase text-slate-300 flex items-center gap-1.5"><i data-lucide="${icon}" class="w-3.5 h-3.5 ${iconClass}"></i> ${title}</span>
        ${isLocked ? '<span class="text-[10px] font-bold uppercase text-rose-300 flex items-center gap-1"><i data-lucide="lock" class="w-3 h-3"></i> Versiegelt</span>' : '<span class="text-[10px] font-bold uppercase text-emerald-300">Aktiv</span>'}
      </div>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border" style="background-color:${escapeHTML(accent)}20; border-color:${escapeHTML(accent)}55; color:${escapeHTML(accent)};"><i data-lucide="${escapeHTML(item.icon || icon)}" class="w-5 h-5"></i></div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2"><span class="font-display font-bold text-base text-white group-hover:text-sky-300 truncate">${escapeHTML(item.name)}</span><span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ${rConf.badgeClass}">${escapeHTML(item.rarity)}</span></div>
          <p class="text-[11px] text-slate-400 truncate mt-0.5">${escapeHTML(item.passive)}</p>
        </div>
      </div>
    </div>`;
}

function copyResultForDiscord() {
  const elText = session.elementItem ? `${session.elementItem.name} (${session.elementItem.rarity}) — Passiv: ${session.elementItem.passive}` : 'Noch nicht beschworen';
  const clText = session.clanItem ? `${session.clanItem.name} (${session.clanItem.rarity}) — Passiv: ${session.clanItem.passive}` : 'Noch nicht beschworen';
  const msg = [
    `✨ **${appData.systemTitle} — Charakter-Beschwörung** ✨`,
    `🔥 **Element:** ${elText}`,
    `🛡️ **Clan:** ${clText}`,
    `🎲 **Genutzte Rolls:** ${session.elementUsed + session.clanUsed} / ${session.totalRolls} (Element: ${session.elementUsed}x | Clan: ${session.clanUsed}x)`
  ].join('\n');
  showToast(copyTextToClipboard(msg) ? 'Charakter-Kodex für Discord kopiert!' : 'Kopieren fehlgeschlagen.', copyTextToClipboard(msg) ? 'gold' : 'error');
}
