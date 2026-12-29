/* ============================================================================
   AETHERIA KODEX — Stammdaten, Speicher (LocalStorage) & Gemeinsame Helfer
   (Später binden wir genau hier die Supabase-Datenbank an!)
   ============================================================================ */

const RARITY_CONFIG = {
  'Gewöhnlich': {
    hex: '#94a3b8',
    badgeClass: 'bg-slate-400/15 text-slate-200 border-slate-400/40',
    burstBg: 'radial-gradient(circle, rgba(148,163,184,0.75) 0%, transparent 72%)',
    cardShadow: '0 0 24px rgba(148, 163, 184, 0.25)'
  },
  'Selten': {
    hex: '#38bdf8',
    badgeClass: 'bg-sky-400/15 text-sky-300 border-sky-400/45',
    burstBg: 'radial-gradient(circle, rgba(56,189,248,0.85) 0%, transparent 72%)',
    cardShadow: '0 0 32px rgba(56, 189, 248, 0.35)'
  },
  'Episch': {
    hex: '#c084fc',
    badgeClass: 'bg-purple-400/15 text-purple-300 border-purple-400/50',
    burstBg: 'radial-gradient(circle, rgba(192,132,252,0.92) 0%, transparent 75%)',
    cardShadow: '0 0 40px rgba(192, 132, 252, 0.45)'
  },
  'Legendär': {
    hex: '#fbbf24',
    badgeClass: 'bg-amber-400/20 text-amber-300 border-amber-400/70',
    burstBg: 'radial-gradient(circle, rgba(251,191,36,0.98) 0%, rgba(244,63,94,0.35) 48%, transparent 78%)',
    cardShadow: '0 0 52px rgba(251, 191, 36, 0.55)'
  },
  'Mythisch': {
    hex: '#f43f5e',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/70',
    burstBg: 'radial-gradient(circle, rgba(244,63,94,0.98) 0%, rgba(192,132,252,0.45) 50%, transparent 78%)',
    cardShadow: '0 0 58px rgba(244, 63, 94, 0.6)'
  }
};

const DEFAULT_DATA = {
  systemTitle: 'AETHERIA KODEX',
  settings: { defaultTotalRolls: 5 },
  elements: [
    { id: 'el-1', name: 'Feuer', rarity: 'Gewöhnlich', chance: 22.0, color: '#f97316', icon: 'flame', desc: 'Lodernde Flammen und offensiver Kampfgeist.', passive: '+2 Feuerschaden auf alle offensiven Techniken.', lore: 'Das Element der Zerstörung und Leidenschaft. Feuerwirker dominieren den direkten Schlagabtausch.' },
    { id: 'el-2', name: 'Wasser', rarity: 'Gewöhnlich', chance: 22.0, color: '#38bdf8', icon: 'droplets', desc: 'Fließende Verteidigung und heilende Strömungen.', passive: '+1 auf Verteidigung und +2 LP bei Heilung.', lore: 'Wasser passt sich jedem Gegner an, lenkt Hiebe ab und schließt Wunden inmitten der Schlacht.' },
    { id: 'el-3', name: 'Erde', rarity: 'Gewöhnlich', chance: 18.0, color: '#a3e635', icon: 'mountain', desc: 'Unerschütterliche Felsbarrieren und rohe Standfestigkeit.', passive: '+2 Rüstungswert solange du auf festem Boden stehst.', lore: 'Erdwirker bilden das Rückgrat jeder Frontlinie und trotzen selbst gewaltigen Schockwellen.' },
    { id: 'el-4', name: 'Wind', rarity: 'Selten', chance: 12.0, color: '#2dd4bf', icon: 'wind', desc: 'Rasiermesserscharfe Böen und überlegene Geschwindigkeit.', passive: '+2m Bewegungsreichweite und +1 auf Initiative.', lore: 'Unsichtbare Klingen aus Luft schneiden durch Rüstungen, bevor der Feind blinzeln kann.' },
    { id: 'el-5', name: 'Blitz', rarity: 'Selten', chance: 10.0, color: '#facc15', icon: 'zap', desc: 'Hochspannungs-Entladungen mit Betäubungseffekt.', passive: 'Kritische Treffer betäuben das Ziel für 1 Reaktion.', lore: 'Blitz-Aether beschleunigt Nervenbahnen und entfesselt vernichtende Kettenentladungen.' },
    { id: 'el-6', name: 'Eis', rarity: 'Selten', chance: 8.0, color: '#67e8f9', icon: 'snowflake', desc: 'Kristalline Kälte, die Bewegungen einfriert.', passive: 'Getroffene Ziele verlieren 2m Bewegung in ihrer nächsten Runde.', lore: 'Aus dem ewigen Frost geboren, verwandeln Eiswirker das Schlachtfeld in ein tödliches Labyrinth.' },
    { id: 'el-7', name: 'Schatten', rarity: 'Episch', chance: 5.5, color: '#c084fc', icon: 'moon', desc: 'Verbotene Dunkelheit, die Licht und Geräusche verschlingt.', passive: '+3 Heimlichkeit; erster Angriff aus dem Schatten trifft kritisch.', lore: 'Schatten-Aether entzieht sich den Blicken der Götter und macht seine Träger zu lautlosen Phantomen.' },
    { id: 'el-8', name: 'Aether-Zeit', rarity: 'Legendär', chance: 2.5, color: '#fbbf24', icon: 'hourglass', desc: 'Uralte Kontrolle über den Fluss der Sekunden.', passive: '1x pro Kampf darfst du einen verfehlten W20-Wurf neu würfeln.', lore: 'Nur Auserwählte hören das Ticken des Weltuhrwerks und können Augenblicke zurückdrehen.' }
  ],
  clans: [
    { id: 'cl-1', name: 'Kurogane', subtitle: 'Schmiede der Schwarzen Klinge', rarity: 'Gewöhnlich', chance: 22.0, color: '#94a3b8', icon: 'sword', desc: 'Disziplinierte Schwertkämpfer mit makelloser Technik.', passive: '+1 auf alle Nahkampfangriffe mit Klingen.', lore: 'Die Kurogane bewachen seit Jahrhunderten die Eisenpässe und perfektionieren die Kunst des Schwertes.', abilities: ['Stahlhieb (2 AE) — +1W6 physischer Schaden.', 'Eiserne Parade (2 AE) — Halbiert eingehenden Nahkampfschaden.'] },
    { id: 'cl-2', name: 'Kazehara', subtitle: 'Läufer der Offenen Ebenen', rarity: 'Gewöhnlich', chance: 20.0, color: '#2dd4bf', icon: 'feather', desc: 'Flinke Späher und Bogenschützen.', passive: '+2 auf Ausweichen und Wahrnehmung im Freien.', lore: 'Nomadische Jäger, die jeden Pfad der Welt kennen und aus dem Hinterhalt zuschlagen.', abilities: ['Flinkschritt (2 AE) — +4m Bewegung ohne Gelegenheitsangriff.', 'Adlerauge (1 AE) — Ignoriert Deckung beim nächsten Schuss.'] },
    { id: 'cl-3', name: 'Tetsuya', subtitle: 'Wächter der Bastion', rarity: 'Gewöhnlich', chance: 18.0, color: '#64748b', icon: 'shield-check', desc: 'Standhafte Schildträger und Beschützer.', passive: '+3 maximale Lebenspunkte.', lore: 'Wenn andere fliehen, halten die Tetsuya die Stellung und schützen ihre Kameraden mit dem eigenen Leib.', abilities: ['Schutzwall (2 AE) — Fängt einen Angriff auf einen Verbündeten ab.', 'Bollwerk (3 AE) — +2 Rüstung für 2 Runden.'] },
    { id: 'cl-4', name: 'Shinryu', subtitle: 'Erben der Drachenschuppe', rarity: 'Selten', chance: 12.0, color: '#38bdf8', icon: 'shield', desc: 'Frontkämpfer mit drakonischer Aura.', passive: '+4 maximale LP und +1 Rüstungswert.', lore: 'In den Adern der Shinryu fließt das Blut alter Schutzdrachen.', abilities: ['Drachenhaut (3 AE) — +3 Rüstung für 2 Runden.', 'Ahnenbrüllen (3 AE) — Gegner im Umkreis erhalten -2 auf Angriffe.'] },
    { id: 'cl-5', name: 'Tsukioka', subtitle: 'Hüter des Silbernen Mondes', rarity: 'Selten', chance: 10.0, color: '#818cf8', icon: 'sparkles', desc: 'Mystische Strategen der Illusion.', passive: '+2 maximale Aether-Energie (AE) und +1 Willenskraft.', lore: 'Aus den Mondtempeln wirkend, lassen ihre Illusionen Feinde an der Realität zweifeln.', abilities: ['Spiegelbild (3 AE) — Illusion fängt den nächsten Treffer ab.', 'Mondschein-Siegel (2 AE) — Heilt 1W8 LP.'] },
    { id: 'cl-6', name: 'Akatsuki-no-Kiba', subtitle: 'Klingen der Abendröte', rarity: 'Selten', chance: 9.0, color: '#f43f5e', icon: 'swords', desc: 'Gnadenlose Duellanten mit Doppelklingen.', passive: '+1 Schaden bei aufeinanderfolgenden Treffern auf dasselbe Ziel.', lore: 'Ein geheimer Orden, der Geschwindigkeit über alles stellt.', abilities: ['Doppelschnitt (3 AE) — Zwei schnelle Angriffe in einer Aktion.', 'Blutmond-Fokus (2 AE) — Kritische Treffer bereits ab 19 auf W20.'] },
    { id: 'cl-7', name: 'Vaelor', subtitle: 'Meister der Purpur-Siegel', rarity: 'Episch', chance: 6.0, color: '#c084fc', icon: 'eye', desc: 'Arkanbegabte Blutlinie mit verbotenen Bannrunen.', passive: 'Element-Techniken kosten 1 AE weniger (min. 1 AE).', lore: 'Die Vaelor entschlüsselten uralte Siegel-Schriften, die den Aether selbst umformen.', abilities: ['Runenkette (3 AE) — Fixiert ein Ziel für 1 Runde.', 'Siegel-Überladung (4 AE) — Verdoppelt den nächsten Element-Schaden.'] },
    { id: 'cl-8', name: 'Hoshikage', subtitle: 'Souveräne des Sternenfalls', rarity: 'Legendär', chance: 3.0, color: '#fbbf24', icon: 'crown', desc: 'Mythische Blutlinie des Sternenlichts.', passive: '+2 auf alle Attribute bei Nacht; +3 maximale AE.', lore: 'Nur wenige Hoshikage werden pro Jahrhundert geboren. Wenn ihre Augen golden leuchten, beugt sich das Schicksal.', abilities: ['Sternenfall (5 AE) — Flächenangriff mit 3W8 Aether-Schaden.', 'Astral-Schritt (2 AE) — Sofortige Teleportation bis 8m.'] }
  ],
  rules: [
    { id: 'rl-1', paragraph: '§ 1.1', category: 'Charaktererstellung', title: 'Gemeinsamer Roll-Pool (5 Rolls)', content: 'Jeder Spieler erhält standardmäßig 5 Rolls insgesamt für Element und Clan zusammen. Beispiel: Wer 2x auf dem Element-Altar rollt, nimmt genau 3 verbleibende Rolls mit zum Clan-Altar.' },
    { id: 'rl-2', paragraph: '§ 1.2', category: 'Charaktererstellung', title: 'Versiegelung beim Altar-Wechsel', content: 'Sobald mindestens 1x auf einem Altar gerollt wurde und zum anderen Altar gewechselt wird, ist das erste Ergebnis endgültig versiegelt. Eine Rückkehr zum ersten Altar ist ausgeschlossen.' },
    { id: 'rl-3', paragraph: '§ 2.1', category: 'Kampf & Würfel', title: 'W20-Proben & Kritische Treffer', content: 'Alle Proben werden mit 1W20 + Attributsbonus gegen den Schwierigkeitsgrad (SG) gewürfelt. Eine natürliche 20 ist ein Kritischer Erfolg, eine 1 ein Patzer.' },
    { id: 'rl-4', paragraph: '§ 3.1', category: 'Elemente & Clans', title: 'Aether-Energie (AE) & Rast', content: 'Spezialtechniken kosten Aether-Energie (AE). Eine kurze Rast regeneriert 50% der maximalen AE, eine lange Rast 100%.' },
    { id: 'rl-5', paragraph: '§ 4.1', category: 'Rollenspiel-Kodex', title: 'Fairplay & Spielleitung', content: 'Spielerwissen und Charakterwissen bleiben strikt getrennt. Bonus-Rolls und Drop-Chancen können ausschließlich durch die Spielleitung angepasst werden.' }
  ]
};

const DATA_KEY = 'aetheria_kodex_data_v4';
const SESSION_KEY = 'aetheria_kodex_session_v4';
const ADMIN_PW = 'admin123';

function createFreshSession(totalRolls) {
  return {
    activeAltar: 'element',
    totalRolls: totalRolls,
    elementUsed: 0,
    clanUsed: 0,
    elementLocked: false,
    clanLocked: false,
    elementItem: null,
    clanItem: null,
    history: []
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) {
      const clone = structuredClone(DEFAULT_DATA);
      localStorage.setItem(DATA_KEY, JSON.stringify(clone));
      return clone;
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData() {
  try { localStorage.setItem(DATA_KEY, JSON.stringify(appData)); } catch {}
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      const fresh = createFreshSession(appData.settings.defaultTotalRolls);
      localStorage.setItem(SESSION_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return JSON.parse(raw);
  } catch {
    return createFreshSession(appData.settings.defaultTotalRolls);
  }
}

function saveSession() {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch {}
}

/* Globaler App-Zustand */
let appData = loadData();
let session = loadSession();
let isAdmin = false;
let isRolling = false;
let archiveTypeFilter = 'Alle';
let archiveRarityFilter = 'Alle';
let archiveSearch = '';
let ruleCatFilter = 'Alle';
let ruleSearch = '';
let chanceManagerTab = 'element';
let pendingSwitchTarget = null;
let confirmAction = null;

/* Gemeinsame Helferfunktionen */
function refreshIcons() { if (window.lucide) lucide.createIcons(); }
function getRemainingRolls() { return Math.max(0, session.totalRolls - (session.elementUsed + session.clanUsed)); }
function getPoolSum(pool) { return pool.reduce((acc, item) => acc + Math.max(0, Number(item.chance) || 0), 0); }

function getEffectiveChance(item, pool) {
  const sum = getPoolSum(pool);
  const val = Math.max(0, Number(item.chance) || 0);
  return sum <= 0 ? 0 : (val / sum) * 100;
}

function rollWeightedItem(pool) {
  const valid = pool.filter(item => (Number(item.chance) || 0) > 0);
  const total = getPoolSum(valid);
  if (valid.length === 0 || total <= 0) return null;
  let threshold = Math.random() * total;
  for (const item of valid) {
    threshold -= Math.max(0, Number(item.chance) || 0);
    if (threshold <= 0) return item;
  }
  return valid[valid.length - 1];
}

function escapeHTML(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  const border = type === 'error' ? 'border-rose-500/60' : type === 'gold' ? 'border-amber-400/70' : 'border-sky-400/50';
  const dot = type === 'error' ? 'bg-rose-500' : type === 'gold' ? 'bg-amber-400' : 'bg-sky-400';
  el.className = `toast-animate pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-void-900/95 border ${border} shadow-2xl text-sm text-white`;
  el.innerHTML = `<span class="w-2 h-2 rounded-full ${dot}"></span><span>${escapeHTML(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3000);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
  document.body.style.overflow = '';
}

function askConfirm(title, msg, cb) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent = msg;
  confirmAction = cb;
  openModal('modal-confirm');
}

function copyTextToClipboard(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.getAttribute('data-tab-btn') === tabName;
    btn.classList.toggle('bg-gradient-to-r', active);
    btn.classList.toggle('from-sky-600/30', active);
    btn.classList.toggle('to-purple-600/30', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border', active);
    btn.classList.toggle('border-sky-400/40', active);
    btn.classList.toggle('text-slate-400', !active);
  });
  refreshIcons();
}

function initParticleCanvas() {
  const canvas = document.getElementById('energy-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0;
  const colors = ['#38bdf8', '#c084fc', '#fbbf24'];
  const resize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 40 }, (_, i) => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.9 + 0.6, vx: (Math.random() - 0.5) * 0.25,
    vy: -(Math.random() * 0.35 + 0.12), alpha: Math.random() * 0.45 + 0.15,
    color: colors[i % colors.length]
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  animate();
}
