/* Pequefiesta — Lógica completa offline-first (localStorage) */

(() => {
  'use strict';

  const STORAGE_KEY = 'pequefiesta_data_v1';

  const TASK_CATEGORIES = [
    'Invitados',
    'Salón',
    'Comida',
    'Piñata y dulces',
    'Decoración',
    'Animación',
    'Día del evento'
  ];

  const SHOPPING_CATEGORIES = [
    'Comida',
    'Bebidas',
    'Piñata y dulces',
    'Bolsitas',
    'Desechables',
    'Decoración'
  ];

  const PROVIDER_SERVICES = [
    'Salón / Jardín',
    'Pastel y repostería',
    'Comida / Banquete',
    'Piñata y decoración',
    'Animación / Show',
    'Brincolín / Juegos',
    'Fotografía',
    'Otro'
  ];

  const GUEST_GROUPS = ['Familia', 'Escuela', 'Amigos', 'Vecinos'];

  function addDaysISO(days) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function uid() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function getDefaultState() {
    return {
      party: {
        childName: 'Sofía',
        age: 5,
        theme: 'Arcoíris y Unicornios',
        date: addDaysISO(21),
        time: '15:30 - 19:30',
        venue: 'Salón Jardín Fantasía',
        notes: 'Pedir al salón que abran 1 hora antes para montar la mesa de dulces y el arco de globos.'
      },
      guests: [
        {
          id: uid(),
          name: 'Familia Ramírez López',
          adults: 2,
          kids: 2,
          invited: true,
          confirmed: true,
          group: 'Familia',
          table: 'Mesa 1',
          phone: '525512345678',
          note: 'Camila no come cacahuate.'
        },
        {
          id: uid(),
          name: 'Familia Hernández Cruz',
          adults: 2,
          kids: 1,
          invited: true,
          confirmed: true,
          group: 'Escuela',
          table: 'Mesa 2',
          phone: '525523456789',
          note: ''
        },
        {
          id: uid(),
          name: 'Abuelitos Martha y Luis',
          adults: 2,
          kids: 0,
          invited: true,
          confirmed: true,
          group: 'Familia',
          table: 'Mesa 1',
          phone: '525534567890',
          note: 'Llegan 30 min antes con el pastel.'
        },
        {
          id: uid(),
          name: 'Familia Mendoza Díaz',
          adults: 2,
          kids: 2,
          invited: true,
          confirmed: false,
          group: 'Escuela',
          table: 'Mesa 2',
          phone: '525545678901',
          note: 'Pendiente confirmar si sale temprano del trabajo.'
        },
        {
          id: uid(),
          name: 'Tía Valeria y Mateo',
          adults: 1,
          kids: 1,
          invited: true,
          confirmed: true,
          group: 'Familia',
          table: 'Mesa 1',
          phone: '525556789012',
          note: ''
        },
        {
          id: uid(),
          name: 'Familia Torres Vega',
          adults: 2,
          kids: 1,
          invited: false,
          confirmed: false,
          group: 'Vecinos',
          table: 'Mesa 3',
          phone: '525567890123',
          note: ''
        },
        {
          id: uid(),
          name: 'Familia Castro Morales',
          adults: 1,
          kids: 1,
          invited: false,
          confirmed: false,
          group: 'Amigos',
          table: '',
          phone: '525578901234',
          note: ''
        }
      ],
      tasks: [
        {
          id: uid(),
          title: 'Apartar fecha en el salón de fiestas',
          category: 'Salón',
          dueDate: addDaysISO(-5),
          priority: 'high',
          done: true
        },
        {
          id: uid(),
          title: 'Confirmar diseño y relleno del pastel',
          category: 'Comida',
          dueDate: addDaysISO(-1),
          priority: 'high',
          done: false
        },
        {
          id: uid(),
          title: 'Enviar recordatorio de invitación por WhatsApp',
          category: 'Invitados',
          dueDate: addDaysISO(3),
          priority: 'high',
          done: false
        },
        {
          id: uid(),
          title: 'Comprar dulces y relleno para piñata',
          category: 'Piñata y dulces',
          dueDate: addDaysISO(8),
          priority: 'medium',
          done: false
        },
        {
          id: uid(),
          title: 'Armar bolsitas de dulces (aguinaldos)',
          category: 'Piñata y dulces',
          dueDate: addDaysISO(16),
          priority: 'medium',
          done: false
        },
        {
          id: uid(),
          title: 'Confirmar horario con animadora y salón',
          category: 'Día del evento',
          dueDate: addDaysISO(19),
          priority: 'high',
          done: false
        },
        {
          id: uid(),
          title: 'Preparar vela de número, encendedor y cuchillo',
          category: 'Día del evento',
          dueDate: addDaysISO(20),
          priority: 'low',
          done: false
        }
      ],
      shopping: [
        { id: uid(), name: 'Bolsitas de dulces armadas', category: 'Bolsitas', qty: '15 pzas', estCost: 600, bought: false },
        { id: uid(), name: 'Dulces surtidos para piñata (sin cacahuate)', category: 'Piñata y dulces', qty: '4 kg', estCost: 480, bought: true },
        { id: uid(), name: 'Palo decorado para piñata', category: 'Piñata y dulces', qty: '1 pza', estCost: 90, bought: true },
        { id: uid(), name: 'Aguas frescas / jugos individuales niños', category: 'Bebidas', qty: '24 pzas', estCost: 260, bought: false },
        { id: uid(), name: 'Refrescos y agua natural (adultos)', category: 'Bebidas', qty: '6 botellas', estCost: 240, bought: false },
        { id: uid(), name: 'Platos, vasos y servilletas pastel', category: 'Desechables', qty: '40 juegos', estCost: 320, bought: false },
        { id: uid(), name: 'Palomitas, papitas y fruta picada', category: 'Comida', qty: '1 mesa', estCost: 550, bought: false },
        { id: uid(), name: 'Vela número 5 y letrero "Feliz Cumple"', category: 'Decoración', qty: '1 kit', estCost: 180, bought: false }
      ],
      providers: [
        {
          id: uid(),
          name: 'Salón Jardín Fantasía',
          service: 'Salón / Jardín',
          contact: 'Mariana Gómez',
          phone: '525511112222',
          cost: 5500,
          deposit: 2000,
          status: 'confirmed',
          note: 'Incluye mesas infantiles, sillas adultos, bocina y área de piñata.'
        },
        {
          id: uid(),
          name: 'Pastelería Dulce Nube',
          service: 'Pastel y repostería',
          contact: 'Chef Paola',
          phone: '525533334444',
          cost: 1650,
          deposit: 800,
          status: 'confirmed',
          note: 'Sabor vainilla con fresas. Recoger el mismo día a las 13:00.'
        },
        {
          id: uid(),
          name: 'Globos y Sueños',
          service: 'Piñata y decoración',
          contact: 'Sofía Ruiz',
          phone: '525555556666',
          cost: 1800,
          deposit: 500,
          status: 'confirmed',
          note: 'Montaje a las 14:30. Colores pastel lila, rosa, menta y dorado.'
        },
        {
          id: uid(),
          name: 'Chispitas Eventos',
          service: 'Animación / Show',
          contact: 'Karla Méndez',
          phone: '525577778888',
          cost: 2100,
          deposit: 0,
          status: 'quoting',
          note: 'Pregunta si incluye sonido propio y juegos para niños de 3 a 7 años.'
        }
      ]
    };
  }

  function normalizeGuest(g) {
    const confirmed = typeof g.confirmed === 'boolean' ? g.confirmed : g.status === 'confirmed';
    const invited = typeof g.invited === 'boolean' ? g.invited : (confirmed || g.status === 'pending' ? true : false);
    return {
      ...g,
      invited,
      confirmed
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.party) return getDefaultState();
      return {
        party: { ...getDefaultState().party, ...parsed.party },
        guests: Array.isArray(parsed.guests) ? parsed.guests.map(normalizeGuest) : [],
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
        shopping: Array.isArray(parsed.shopping) ? parsed.shopping : [],
        providers: Array.isArray(parsed.providers) ? parsed.providers : []
      };
    } catch {
      return getDefaultState();
    }
  }

  let state = loadState();

  // Estado temporal de UI
  const ui = {
    activeTab: 'home',
    guestFilter: 'all',
    guestSearch: '',
    taskFilter: 'pending',
    logisticsTab: 'shopping',
    shoppingFilter: 'all'
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('No se pudo guardar (espacio lleno)');
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function money(n) {
    const num = Number(n) || 0;
    return '$' + num.toLocaleString('es-MX', { maximumFractionDigits: 0 });
  }

  function formatDateShort(iso) {
    if (!iso) return 'Sin fecha';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
  }

  function formatDateLong(iso) {
    if (!iso) return 'Fecha por definir';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const date = new Date(y, m - 1, d);
    const str = date.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function daysUntil(iso) {
    if (!iso) return null;
    const [y, m, d] = iso.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
  }

  function isOverdue(iso, done) {
    if (done || !iso) return false;
    const diff = daysUntil(iso);
    return diff !== null && diff < 0;
  }

  function sanitizePhone(phone) {
    return String(phone || '').replace(/\D/g, '');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg);
    } catch {
      showToast('No se pudo copiar');
    }
    document.body.removeChild(ta);
  }

  // Métricas globales reutilizables
  function getMetrics() {
    const confirmedGuests = state.guests.filter((g) => g.confirmed);
    const invitedGuests = state.guests.filter((g) => g.invited);
    const notInvitedGuests = state.guests.filter((g) => !g.invited);

    const confAdults = confirmedGuests.reduce((s, g) => s + (Number(g.adults) || 0), 0);
    const confKids = confirmedGuests.reduce((s, g) => s + (Number(g.kids) || 0), 0);
    const confTotal = confAdults + confKids;

    const tasksDone = state.tasks.filter((t) => t.done).length;
    const tasksTotal = state.tasks.length;
    const tasksOverdue = state.tasks.filter((t) => isOverdue(t.dueDate, t.done)).length;

    const shopPending = state.shopping.filter((i) => !i.bought).length;
    const shopBought = state.shopping.filter((i) => i.bought).length;
    const shopEstPending = state.shopping
      .filter((i) => !i.bought)
      .reduce((s, i) => s + (Number(i.estCost) || 0), 0);

    const provConfirmed = state.providers.filter((p) => p.status === 'confirmed').length;

    return {
      confirmedFamilies: confirmedGuests.length,
      invitedFamilies: invitedGuests.length,
      notInvitedFamilies: notInvitedGuests.length,
      confAdults,
      confKids,
      confTotal,
      tasksDone,
      tasksTotal,
      tasksOverdue,
      shopPending,
      shopBought,
      shopEstPending,
      provConfirmed,
      provTotal: state.providers.length
    };
  }

  // Navegación
  const TAB_META = {
    home: { title: 'Pequefiesta', add: false },
    guests: { title: 'Invitados', add: true, label: 'Agregar invitado' },
    tasks: { title: 'Tareas', add: true, label: 'Agregar tarea' },
    logistics: { title: 'Logística', add: true, label: 'Agregar registro' }
  };

  function setTab(tab) {
    ui.activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tab}`);
    });
    updateHeader();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateHeader() {
    const meta = TAB_META[ui.activeTab];
    document.getElementById('pageTitle').textContent = meta.title;
    const ageText = state.party.age ? ` • ${state.party.age} años` : '';
    document.getElementById('pageSubtitle').textContent = `Cumple de ${state.party.childName}${ageText}`;
    const addBtn = document.getElementById('btnPrimaryAdd');
    addBtn.hidden = !meta.add;
    if (meta.add) {
      addBtn.setAttribute('aria-label', meta.label);
      addBtn.title = meta.label;
    }
  }

  function renderActiveView() {
    switch (ui.activeTab) {
      case 'home': renderHome(); break;
      case 'guests': renderGuests(); break;
      case 'tasks': renderTasks(); break;
      case 'logistics': renderLogistics(); break;
    }
  }

  // --- VISTA: INICIO ---
  function renderHome() {
    const m = getMetrics();
    const diff = daysUntil(state.party.date);
    let countNum = '—';
    let countLabel = 'sin fecha';
    if (diff !== null) {
      if (diff > 1) { countNum = diff; countLabel = 'días faltan'; }
      else if (diff === 1) { countNum = '1'; countLabel = 'día falta'; }
      else if (diff === 0) { countNum = '¡Hoy!'; countLabel = 'es la fiesta'; }
      else { countNum = Math.abs(diff); countLabel = 'días pasaron'; }
    }

    const taskPct = m.tasksTotal > 0 ? Math.round((m.tasksDone / m.tasksTotal) * 100) : 0;

    const upcomingTasks = state.tasks
      .filter((t) => !t.done)
      .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))
      .slice(0, 4);

    let alertHtml = '';
    if (m.tasksOverdue > 0) {
      alertHtml = `
        <div class="alert-banner danger">
          <span>Tienes <strong>${m.tasksOverdue} ${m.tasksOverdue === 1 ? 'tarea vencida' : 'tareas vencidas'}</strong> por revisar.</span>
          <button type="button" class="alert-link" data-nav="tasks" data-task-filter="overdue">Ver</button>
        </div>`;
    } else if (m.notInvitedFamilies > 0) {
      alertHtml = `
        <div class="alert-banner warning">
          <span>Falta enviar invitación a <strong>${m.notInvitedFamilies}</strong> ${m.notInvitedFamilies === 1 ? 'familia' : 'familias'}.</span>
          <button type="button" class="alert-link" data-nav="guests" data-guest-filter="not_invited">Invitados</button>
        </div>`;
    } else if (m.tasksTotal > 0 && m.tasksDone === m.tasksTotal) {
      alertHtml = `
        <div class="alert-banner success">
          <span>¡Todo listo! Completaste todas las tareas de la fiesta.</span>
        </div>`;
    }

    const container = document.getElementById('view-home');
    container.innerHTML = `
      <div class="hero-card">
        <div class="hero-top">
          <div>
            <div class="hero-eyebrow">Cumpleaños #${escapeHtml(state.party.age || '?')}</div>
            <h2 class="hero-name">Fiesta de ${escapeHtml(state.party.childName)}</h2>
            <p class="hero-theme">${escapeHtml(state.party.theme || 'Temática por definir')}</p>
          </div>
          <button type="button" class="hero-edit-btn" id="btnEditPartyHero">Editar</button>
        </div>
        <div class="hero-bottom">
          <div class="hero-meta">
            <div style="font-weight: 700;">${escapeHtml(formatDateLong(state.party.date))}</div>
            <div>${escapeHtml(state.party.time || 'Horario por definir')}</div>
            <div>${escapeHtml(state.party.venue || 'Lugar por definir')}</div>
          </div>
          <div class="hero-countdown">
            <div class="hero-countdown-num">${escapeHtml(countNum)}</div>
            <div class="hero-countdown-label">${escapeHtml(countLabel)}</div>
          </div>
        </div>
      </div>

      ${alertHtml}

      <div class="kpi-grid">
        <button type="button" class="kpi-card" data-nav="guests" data-guest-filter="confirmed">
          <span class="kpi-label">Confirmados</span>
          <span class="kpi-value">${m.confTotal}</span>
          <span class="kpi-sub">${m.confKids} niños · ${m.confAdults} adultos</span>
        </button>
        <button type="button" class="kpi-card" data-nav="guests" data-guest-filter="invited">
          <span class="kpi-label">Invitaciones</span>
          <span class="kpi-value">${m.invitedFamilies}/${state.guests.length}</span>
          <span class="kpi-sub">${m.notInvitedFamilies === 0 ? 'Todas enviadas' : `${m.notInvitedFamilies} por enviar`}</span>
        </button>
        <button type="button" class="kpi-card" data-nav="tasks">
          <span class="kpi-label">Tareas listas</span>
          <span class="kpi-value">${m.tasksDone}/${m.tasksTotal}</span>
          <span class="kpi-sub">${taskPct}% completado</span>
          <div class="progress-track"><div class="progress-fill info" style="width:${taskPct}%"></div></div>
        </button>
        <button type="button" class="kpi-card" data-nav="logistics" data-logistics="shopping">
          <span class="kpi-label">Por comprar</span>
          <span class="kpi-value">${m.shopPending}</span>
          <span class="kpi-sub">Est. ${money(m.shopEstPending)}</span>
        </button>
      </div>

      <div class="quick-actions-row">
        <button type="button" class="quick-tile" data-nav="logistics" data-logistics="shopping">
          <div class="quick-tile-dot mint">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" width="18" height="18"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
          <div>
            <div class="quick-tile-title">Compras</div>
            <div class="quick-tile-sub">${m.shopBought} de ${state.shopping.length} listas</div>
          </div>
        </button>
        <button type="button" class="quick-tile" data-nav="logistics" data-logistics="providers">
          <div class="quick-tile-dot amber">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" width="18" height="18"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div>
            <div class="quick-tile-title">Proveedores</div>
            <div class="quick-tile-sub">${m.provConfirmed} de ${m.provTotal} conf.</div>
          </div>
        </button>
      </div>

      <div class="section-head">
        <h3 class="section-title">Próximas tareas</h3>
        <button type="button" class="section-link" data-nav="tasks">Ver todas</button>
      </div>
      ${upcomingTasks.length === 0 ? `
        <div class="card card-compact" style="text-align:center; color: var(--text-secondary); font-size: 13.5px;">
          No tienes tareas pendientes.
        </div>
      ` : `
        <div class="item-list">
          ${upcomingTasks.map((t) => renderTaskItemHtml(t, true)).join('')}
        </div>
      `}

      ${state.party.notes ? `
        <div class="card card-compact">
          <div class="kpi-label" style="margin-bottom:4px;">Notas de la fiesta</div>
          <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.45;">${escapeHtml(state.party.notes)}</p>
        </div>
      ` : ''}
    `;

    container.querySelector('#btnEditPartyHero').addEventListener('click', openPartySheet);
    container.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        if (el.dataset.taskFilter) ui.taskFilter = el.dataset.taskFilter;
        if (el.dataset.guestFilter) ui.guestFilter = el.dataset.guestFilter;
        if (el.dataset.logistics) ui.logisticsTab = el.dataset.logistics;
        setTab(el.dataset.nav);
      });
    });
    bindTaskCheckboxes(container);
  }

  // --- VISTA: INVITADOS ---
  function renderGuests() {
    const m = getMetrics();

    // Resumen de mesas confirmadas
    const tablesMap = {};
    state.guests.filter((g) => g.confirmed && g.table).forEach((g) => {
      const key = g.table.trim();
      tablesMap[key] = (tablesMap[key] || 0) + (Number(g.adults) || 0) + (Number(g.kids) || 0);
    });
    const tableEntries = Object.entries(tablesMap).sort((a, b) => a[0].localeCompare(b[0]));

    const container = document.getElementById('view-guests');
    container.innerHTML = `
      <div class="summary-strip">
        <div class="summary-pill">
          <div class="summary-pill-num info">${m.invitedFamilies}</div>
          <div class="summary-pill-label">Inv. enviada</div>
        </div>
        <div class="summary-pill">
          <div class="summary-pill-num success">${m.confirmedFamilies}</div>
          <div class="summary-pill-label">Confirmados (${m.confTotal}p)</div>
        </div>
        <div class="summary-pill">
          <div class="summary-pill-num warning">${m.notInvitedFamilies}</div>
          <div class="summary-pill-label">Sin enviar</div>
        </div>
      </div>

      <div class="toolbar-row">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="search" class="search-input" id="guestSearchInput" placeholder="Buscar familia, mesa o nota..." value="${escapeHtml(ui.guestSearch)}" />
        </div>
        <button type="button" class="btn-secondary" id="btnCopyGuests" title="Copiar lista confirmada">Copiar</button>
      </div>

      <div class="chip-row">
        ${[
          ['all', `Todos (${state.guests.length})`],
          ['invited', `Inv. enviada (${m.invitedFamilies})`],
          ['not_invited', `Sin enviar (${m.notInvitedFamilies})`],
          ['confirmed', `Confirmados (${m.confirmedFamilies})`]
        ].map(([val, label]) => `<button type="button" class="chip ${ui.guestFilter === val ? 'active' : ''}" data-gfilter="${val}">${label}</button>`).join('')}
      </div>

      ${tableEntries.length ? `
        <div class="group-chips">
          ${tableEntries.map(([tbl, count]) => `<span class="group-chip">${escapeHtml(tbl)}: ${count} pers.</span>`).join('')}
        </div>
      ` : ''}

      <div class="item-list" id="guestListContainer"></div>
    `;

    const bindGuestCards = (root) => {
      root.querySelectorAll('[data-gtoggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = state.guests.find((x) => x.id === btn.dataset.id);
          if (!g) return;
          const field = btn.dataset.gtoggle;
          g[field] = !g[field];
          saveState();
          renderGuests();
          showToast(field === 'invited'
            ? (g.invited ? 'Invitación marcada como enviada' : 'Invitación marcada como pendiente')
            : (g.confirmed ? 'Asistencia confirmada' : 'Confirmación quitada'));
        });
      });

      root.querySelectorAll('[data-gedit]').forEach((btn) => {
        btn.addEventListener('click', () => openGuestSheet(btn.dataset.gedit));
      });

      root.querySelectorAll('[data-gdel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = state.guests.find((x) => x.id === btn.dataset.gdel);
          if (!g) return;
          if (!confirm(`¿Eliminar a "${g.name}"?`)) return;
          state.guests = state.guests.filter((x) => x.id !== g.id);
          saveState();
          renderGuests();
          showToast('Invitado eliminado');
        });
      });

      const emptyBtn = root.querySelector('#btnEmptyAddGuest');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openGuestSheet(null));
    };

    const renderGuestList = () => {
      const listEl = container.querySelector('#guestListContainer');
      const query = ui.guestSearch.trim().toLowerCase();
      const rows = state.guests.filter((g) => {
        const okFilter =
          ui.guestFilter === 'all' ||
          (ui.guestFilter === 'invited' && g.invited) ||
          (ui.guestFilter === 'not_invited' && !g.invited) ||
          (ui.guestFilter === 'confirmed' && g.confirmed);
        const okQuery = !query ||
          g.name.toLowerCase().includes(query) ||
          (g.group || '').toLowerCase().includes(query) ||
          (g.table || '').toLowerCase().includes(query) ||
          (g.note || '').toLowerCase().includes(query);
        return okFilter && okQuery;
      });
      if (rows.length === 0) {
        listEl.innerHTML = `
          <div class="empty-state">
            <h3>Sin invitados en esta vista</h3>
            <p>Agrega familias o cambia el filtro para ver más registros.</p>
            <button type="button" class="btn-primary" style="padding:0 20px; height:40px; font-size:14px;" id="btnEmptyAddGuest">Agregar invitado</button>
          </div>
        `;
      } else {
        listEl.innerHTML = rows.map((g) => {
          const totalP = (Number(g.adults) || 0) + (Number(g.kids) || 0);
          const waPhone = sanitizePhone(g.phone);
          const inviteText = `¡Hola ${g.name}! 🎉 Te invitamos al cumple #${state.party.age} de ${state.party.childName} (${state.party.theme}).\n📅 ${formatDateLong(state.party.date)}\n⏰ ${state.party.time}\n📍 ${state.party.venue}\n¿Nos ayudas a confirmar asistencia?`;
          const waHref = waPhone
            ? `https://wa.me/${waPhone}?text=${encodeURIComponent(inviteText)}`
            : `https://wa.me/?text=${encodeURIComponent(inviteText)}`;
          return `
            <article class="item-card">
              <div class="item-row">
                <div class="item-main">
                  <div class="item-title">${escapeHtml(g.name)}</div>
                  <div class="item-meta">
                    <span><strong>${totalP}</strong> pers. (${g.kids} niño${g.kids == 1 ? '' : 's'}, ${g.adults} adulto${g.adults == 1 ? '' : 's'})</span>
                    ${g.group ? `<span>${escapeHtml(g.group)}</span>` : ''}
                    ${g.table ? `<span>${escapeHtml(g.table)}</span>` : ''}
                  </div>
                </div>
                <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-end;">
                  <span class="badge ${g.invited ? 'info' : 'neutral'}">${g.invited ? 'Inv. enviada' : 'Sin enviar'}</span>
                  <span class="badge ${g.confirmed ? 'success' : 'warning'}">${g.confirmed ? 'Confirmado' : 'Sin confirmar'}</span>
                </div>
              </div>
              ${g.note ? `<div class="item-note">${escapeHtml(g.note)}</div>` : ''}
              <div class="item-actions">
                <button type="button" class="btn-sm ${g.invited ? 'soft-info' : 'soft-neutral'}" data-gtoggle="invited" data-id="${g.id}">${g.invited ? '✓ Inv. enviada' : 'Enviar inv.'}</button>
                <button type="button" class="btn-sm ${g.confirmed ? 'soft-success' : 'soft-neutral'}" data-gtoggle="confirmed" data-id="${g.id}">${g.confirmed ? '✓ Confirmado' : 'Confirmar'}</button>
                <a class="btn-sm soft-info" href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <button type="button" class="btn-sm soft-neutral" data-gedit="${g.id}" style="margin-left:auto;">Editar</button>
                <button type="button" class="btn-sm soft-danger" data-gdel="${g.id}" aria-label="Eliminar invitado">Eliminar</button>
              </div>
            </article>
          `;
        }).join('');
      }
      bindGuestCards(listEl);
    };

    renderGuestList();

    const searchEl = container.querySelector('#guestSearchInput');
    searchEl.addEventListener('input', (e) => {
      ui.guestSearch = e.target.value;
      renderGuestList();
    });

    container.querySelector('#btnCopyGuests').addEventListener('click', () => {
      const conf = state.guests.filter((g) => g.confirmed);
      const lines = [
        `Invitados confirmados — Cumple de ${state.party.childName} (${formatDateShort(state.party.date)})`,
        `Total: ${m.confTotal} personas (${m.confKids} niños, ${m.confAdults} adultos)`,
        ''
      ];
      conf.forEach((g) => {
        lines.push(`• ${g.name}: ${g.kids}N / ${g.adults}A${g.table ? ` [${g.table}]` : ''}${g.note ? ` — ${g.note}` : ''}`);
      });
      copyText(lines.join('\n'), 'Lista confirmada copiada');
    });

    container.querySelectorAll('[data-gfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.guestFilter = btn.dataset.gfilter;
        renderGuests();
      });
    });
  }

  // --- VISTA: TAREAS ---
  function renderTaskItemHtml(t, compact = false) {
    const overdue = isOverdue(t.dueDate, t.done);
    const dueDiff = t.dueDate ? daysUntil(t.dueDate) : null;
    let dueCls = 'neutral';
    let dueText = formatDateShort(t.dueDate);
    if (overdue) { dueCls = 'danger'; dueText = `Vencida · ${formatDateShort(t.dueDate)}`; }
    else if (!t.done && dueDiff === 0) { dueCls = 'warning'; dueText = 'Hoy'; }
    else if (!t.done && dueDiff !== null && dueDiff <= 3) { dueCls = 'warning'; dueText = `En ${dueDiff}d`; }

    const prioMap = { high: ['Alta', 'primary'], medium: ['Media', 'info'], low: ['Baja', 'neutral'] };
    const [pLabel, pCls] = prioMap[t.priority] || prioMap.medium;

    return `
      <article class="item-card ${t.done ? 'is-done' : ''}" style="padding:12px 13px;">
        <div class="item-row" style="align-items:flex-start;">
          <button type="button" class="check-btn ${t.done ? 'checked' : ''}" data-tcheck="${t.id}" aria-label="${t.done ? 'Marcar pendiente' : 'Completar tarea'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </button>
          <div class="item-main">
            <div class="item-title">${escapeHtml(t.title)}</div>
            <div class="item-meta">
              <span class="badge ${dueCls}">${escapeHtml(dueText)}</span>
              ${!compact ? `<span class="badge ${pCls}">${pLabel}</span>` : ''}
              <span>${escapeHtml(t.category)}</span>
            </div>
          </div>
          ${!compact ? `<div style="display:flex; gap:6px; align-items:center;"><button type="button" class="btn-sm soft-neutral" data-tedit="${t.id}">Editar</button><button type="button" class="btn-sm soft-danger" data-tdel="${t.id}" aria-label="Eliminar tarea">Eliminar</button></div>` : ''}
        </div>
      </article>
    `;
  }

  function bindTaskCheckboxes(root) {
    root.querySelectorAll('[data-tcheck]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = state.tasks.find((x) => x.id === btn.dataset.tcheck);
        if (!t) return;
        t.done = !t.done;
        saveState();
        renderActiveView();
        showToast(t.done ? '¡Tarea completada!' : 'Tarea reabierta');
      });
    });
  }

  function renderTasks() {
    const m = getMetrics();
    const pct = m.tasksTotal > 0 ? Math.round((m.tasksDone / m.tasksTotal) * 100) : 0;

    let filtered = state.tasks.filter((t) => {
      if (ui.taskFilter === 'pending') return !t.done;
      if (ui.taskFilter === 'overdue') return isOverdue(t.dueDate, t.done);
      if (ui.taskFilter === 'done') return t.done;
      return true;
    });

    filtered = [...filtered].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return (a.dueDate || '9999').localeCompare(b.dueDate || '9999');
    });

    const container = document.getElementById('view-tasks');
    container.innerHTML = `
      <div class="card card-compact">
        <div class="item-row" style="align-items:center;">
          <div>
            <div class="kpi-label">Avance general</div>
            <div class="kpi-value" style="font-size:21px;">${m.tasksDone} de ${m.tasksTotal} listas</div>
          </div>
          <span class="badge ${pct === 100 ? 'success' : m.tasksOverdue > 0 ? 'danger' : 'info'}" style="font-size:13px; padding:5px 11px;">${pct}%</span>
        </div>
        <div class="progress-track" style="height:8px; margin-top:8px;">
          <div class="progress-fill ${pct === 100 ? 'success' : 'info'}" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="chip-row">
        ${[
          ['pending', `Pendientes (${m.tasksTotal - m.tasksDone})`],
          ['overdue', `Vencidas (${m.tasksOverdue})`],
          ['all', `Todas (${m.tasksTotal})`],
          ['done', `Listas (${m.tasksDone})`]
        ].map(([val, label]) => `<button type="button" class="chip ${ui.taskFilter === val ? 'active' : ''}" data-tfilter="${val}">${label}</button>`).join('')}
      </div>

      <div class="item-list">
        ${filtered.length === 0 ? `
          <div class="empty-state">
            <h3>${ui.taskFilter === 'overdue' ? '¡Sin tareas vencidas!' : 'No hay tareas aquí'}</h3>
            <p>${ui.taskFilter === 'overdue' ? 'Vas muy bien con los tiempos de la fiesta.' : 'Agrega un pendiente con fecha límite para no olvidar nada.'}</p>
            <button type="button" class="btn-primary" style="padding:0 20px; height:40px; font-size:14px;" id="btnEmptyAddTask">Nueva tarea</button>
          </div>
        ` : filtered.map((t) => renderTaskItemHtml(t, false)).join('')}
      </div>
    `;

    container.querySelectorAll('[data-tfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.taskFilter = btn.dataset.tfilter;
        renderTasks();
      });
    });
    bindTaskCheckboxes(container);
    container.querySelectorAll('[data-tedit]').forEach((btn) => {
      btn.addEventListener('click', () => openTaskSheet(btn.dataset.tedit));
    });
    container.querySelectorAll('[data-tdel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = state.tasks.find((x) => x.id === btn.dataset.tdel);
        if (!t) return;
        if (!confirm(`¿Eliminar la tarea "${t.title}"?`)) return;
        state.tasks = state.tasks.filter((x) => x.id !== t.id);
        saveState();
        renderActiveView();
        showToast('Tarea eliminada');
      });
    });
    const emptyBtn = container.querySelector('#btnEmptyAddTask');
    if (emptyBtn) emptyBtn.addEventListener('click', () => openTaskSheet(null));
  }

  // --- VISTA: LOGÍSTICA (COMPRAS + PROVEEDORES) ---
  function renderLogistics() {
    const container = document.getElementById('view-logistics');
    const m = getMetrics();

    const segHtml = `
      <div class="segmented" role="tablist">
        <button type="button" class="seg-btn ${ui.logisticsTab === 'shopping' ? 'active' : ''}" data-ltab="shopping" role="tab">Compras (${m.shopPending})</button>
        <button type="button" class="seg-btn ${ui.logisticsTab === 'providers' ? 'active' : ''}" data-ltab="providers" role="tab">Proveedores (${m.provTotal})</button>
      </div>
    `;

    if (ui.logisticsTab === 'shopping') {
      const filtered = state.shopping.filter((i) => ui.shoppingFilter === 'all' || i.category === ui.shoppingFilter);
      const sorted = [...filtered].sort((a, b) => (a.bought === b.bought ? 0 : a.bought ? 1 : -1));

      container.innerHTML = `
        ${segHtml}
        <div class="hint-strip">
          <span>Ref.: ${m.confKids} niños y ${m.confAdults} adultos confirmados</span>
          <button type="button" class="btn-sm" style="background:#FFFFFF; color:var(--info-text);" id="btnCopyShop">Copiar lista</button>
        </div>

        <div class="chip-row">
          <button type="button" class="chip ${ui.shoppingFilter === 'all' ? 'active' : ''}" data-sfilter="all">Todo (${state.shopping.length})</button>
          ${SHOPPING_CATEGORIES.filter((c) => state.shopping.some((i) => i.category === c)).map((cat) =>
            `<button type="button" class="chip ${ui.shoppingFilter === cat ? 'active' : ''}" data-sfilter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
          ).join('')}
        </div>

        <div class="item-list">
          ${sorted.length === 0 ? `
            <div class="empty-state">
              <h3>Lista de compras vacía</h3>
              <p>Agrega comida, bebidas, dulces para la piñata, bolsitas o desechables.</p>
              <button type="button" class="btn-primary" style="padding:0 20px; height:40px; font-size:14px;" id="btnEmptyAddShop">Agregar compra</button>
            </div>
          ` : sorted.map((item) => `
            <article class="item-card ${item.bought ? 'is-done' : ''}" style="padding:12px 13px;">
              <div class="item-row" style="align-items:center;">
                <button type="button" class="check-btn ${item.bought ? 'checked' : ''}" data-scheck="${item.id}" aria-label="${item.bought ? 'Marcar pendiente' : 'Marcar comprado'}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </button>
                <div class="item-main">
                  <div class="item-title">${escapeHtml(item.name)}</div>
                  <div class="item-meta">
                    <span><strong>${escapeHtml(item.qty || '1')}</strong></span>
                    <span>${escapeHtml(item.category)}</span>
                    ${Number(item.estCost) > 0 ? `<span>${money(item.estCost)}</span>` : ''}
                  </div>
                </div>
                <div style="display:flex; gap:6px; align-items:center;">
                  <button type="button" class="btn-sm soft-neutral" data-sedit="${item.id}">Editar</button>
                  <button type="button" class="btn-sm soft-danger" data-sdel="${item.id}" aria-label="Eliminar artículo">Eliminar</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `;

      container.querySelector('#btnCopyShop').addEventListener('click', () => {
        const pending = state.shopping.filter((i) => !i.bought);
        if (pending.length === 0) {
          showToast('No hay compras pendientes');
          return;
        }
        const lines = [
          `Lista de compras — Cumple de ${state.party.childName}`,
          ...pending.map((i) => `☐ ${i.name} (${i.qty || '1'}) — ${i.category}`),
          '',
          `Total estimado pendiente: ${money(m.shopEstPending)}`
        ];
        copyText(lines.join('\n'), 'Lista de compras copiada');
      });

      container.querySelectorAll('[data-sfilter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ui.shoppingFilter = btn.dataset.sfilter;
          renderLogistics();
        });
      });
      container.querySelectorAll('[data-scheck]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = state.shopping.find((x) => x.id === btn.dataset.scheck);
          if (!item) return;
          item.bought = !item.bought;
          saveState();
          renderLogistics();
          showToast(item.bought ? 'Marcado como comprado' : 'Movido a pendientes');
        });
      });
      container.querySelectorAll('[data-sedit]').forEach((btn) => {
        btn.addEventListener('click', () => openShoppingSheet(btn.dataset.sedit));
      });
      container.querySelectorAll('[data-sdel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = state.shopping.find((x) => x.id === btn.dataset.sdel);
          if (!item) return;
          if (!confirm(`¿Eliminar "${item.name}" de compras?`)) return;
          state.shopping = state.shopping.filter((x) => x.id !== item.id);
          saveState();
          renderLogistics();
          showToast('Artículo eliminado');
        });
      });
      const emptyBtn = container.querySelector('#btnEmptyAddShop');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openShoppingSheet(null));
    } else {
      const pStatusMap = {
        confirmed: ['Confirmado', 'success'],
        quoting: ['Cotizando', 'warning'],
        pending: ['Pendiente', 'neutral'],
        canceled: ['Cancelado', 'danger']
      };

      container.innerHTML = `
        ${segHtml}
        <div class="item-list">
          ${state.providers.length === 0 ? `
            <div class="empty-state">
              <h3>Aún no tienes proveedores</h3>
              <p>Guarda el salón, pastelería, piñatas o animación con su teléfono y anticipo.</p>
              <button type="button" class="btn-primary" style="padding:0 20px; height:40px; font-size:14px;" id="btnEmptyAddProv">Agregar proveedor</button>
            </div>
          ` : state.providers.map((p) => {
            const [sLabel, sCls] = pStatusMap[p.status] || pStatusMap.pending;
            const digits = sanitizePhone(p.phone);
            const rest = Math.max(0, (Number(p.cost) || 0) - (Number(p.deposit) || 0));
            return `
              <article class="item-card">
                <div class="item-row">
                  <div class="item-main">
                    <div class="item-title">${escapeHtml(p.name)}</div>
                    <div class="item-meta">
                      <span class="badge ${sCls}">${sLabel}</span>
                      <span>${escapeHtml(p.service)}</span>
                      ${p.contact ? `<span>${escapeHtml(p.contact)}</span>` : ''}
                    </div>
                  </div>
                  <div class="amount-col">
                    <div class="amount-main">${money(p.cost)}</div>
                    <div class="amount-sub">${rest > 0 ? `Resta ${money(rest)}` : 'Liquidado'}</div>
                  </div>
                </div>
                ${p.note ? `<div class="item-note">${escapeHtml(p.note)}</div>` : ''}
                <div class="item-actions">
                  ${digits ? `<a class="btn-sm soft-primary" href="tel:${digits}">Llamar</a>` : ''}
                  ${digits ? `<a class="btn-sm soft-info" href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : ''}
                  <button type="button" class="btn-sm soft-neutral" data-pedit="${p.id}" style="margin-left:auto;">Editar</button>
                  <button type="button" class="btn-sm soft-danger" data-pdel="${p.id}" aria-label="Eliminar proveedor">Eliminar</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;

      container.querySelectorAll('[data-pedit]').forEach((btn) => {
        btn.addEventListener('click', () => openProviderSheet(btn.dataset.pedit));
      });
      container.querySelectorAll('[data-pdel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = state.providers.find((x) => x.id === btn.dataset.pdel);
          if (!p) return;
          if (!confirm(`¿Eliminar al proveedor "${p.name}"?`)) return;
          state.providers = state.providers.filter((x) => x.id !== p.id);
          saveState();
          renderLogistics();
          showToast('Proveedor eliminado');
        });
      });
      const emptyBtn = container.querySelector('#btnEmptyAddProv');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openProviderSheet(null));
    }

    container.querySelectorAll('[data-ltab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.logisticsTab = btn.dataset.ltab;
        renderLogistics();
      });
    });
  }

  // --- MODAL BOTTOM SHEET ---
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetBody = document.getElementById('sheetBody');

  function openSheet(title, html, onMount) {
    sheetTitle.textContent = title;
    sheetBody.innerHTML = html;
    sheetBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (onMount) onMount(sheetBody);
  }

  function closeSheet() {
    sheetBackdrop.hidden = true;
    sheetBody.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.getElementById('sheetClose').addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === sheetBackdrop) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheetBackdrop.hidden) closeSheet();
  });

  // Formulario: Datos de la fiesta y Ajustes/Respaldo
  function openPartySheet() {
    const p = state.party;
    openSheet('Datos de la fiesta', `
      <form id="partyForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field-row">
          <div class="field">
            <label for="pfName">Festejado/a</label>
            <input class="input" id="pfName" required value="${escapeHtml(p.childName)}" />
          </div>
          <div class="field">
            <label for="pfAge">Edad que cumple</label>
            <input class="input" id="pfAge" type="number" min="1" max="18" value="${escapeHtml(p.age)}" />
          </div>
        </div>
        <div class="field">
          <label for="pfTheme">Temática</label>
          <input class="input" id="pfTheme" placeholder="Ej. Dinosaurios, Princesas, Mario" value="${escapeHtml(p.theme)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="pfDate">Fecha</label>
            <input class="input" id="pfDate" type="date" value="${escapeHtml(p.date)}" />
          </div>
          <div class="field">
            <label for="pfTime">Horario</label>
            <input class="input" id="pfTime" placeholder="15:30 - 19:30" value="${escapeHtml(p.time)}" />
          </div>
        </div>
        <div class="field">
          <label for="pfVenue">Lugar / salón</label>
          <input class="input" id="pfVenue" value="${escapeHtml(p.venue)}" />
        </div>
        <div class="field">
          <label for="pfNotes">Notas generales</label>
          <textarea class="textarea" id="pfNotes">${escapeHtml(p.notes)}</textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary">Guardar cambios</button>
        </div>
      </form>

      <div class="settings-group">
        <div class="kpi-label">Respaldo y datos en este iPhone</div>
        <button type="button" class="settings-btn" id="btnExportJson">
          <span>Exportar respaldo (JSON)</span>
          <span>Descargar</span>
        </button>
        <button type="button" class="settings-btn" id="btnImportJson">
          <span>Importar respaldo (JSON)</span>
          <span>Subir</span>
        </button>
        <button type="button" class="settings-btn" id="btnResetDemo">
          <span>Restaurar datos de ejemplo</span>
          <span>Reiniciar</span>
        </button>
        <button type="button" class="settings-btn danger" id="btnClearAll">
          <span>Empezar fiesta desde cero</span>
          <span>Vaciar listas</span>
        </button>
      </div>
    `, (root) => {
      root.querySelector('#partyForm').addEventListener('submit', (e) => {
        e.preventDefault();
        state.party = {
          childName: root.querySelector('#pfName').value.trim() || 'Mi peque',
          age: Number(root.querySelector('#pfAge').value) || '',
          theme: root.querySelector('#pfTheme').value.trim(),
          date: root.querySelector('#pfDate').value,
          time: root.querySelector('#pfTime').value.trim(),
          venue: root.querySelector('#pfVenue').value.trim(),
          notes: root.querySelector('#pfNotes').value.trim()
        };
        saveState();
        updateHeader();
        renderActiveView();
        closeSheet();
        showToast('Datos de la fiesta actualizados');
      });

      root.querySelector('#btnExportJson').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pequefiesta-${(state.party.childName || 'respaldo').toLowerCase().replace(/\s+/g, '-')}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Respaldo descargado');
      });

      root.querySelector('#btnImportJson').addEventListener('click', () => {
        document.getElementById('importFileInput').click();
      });

      root.querySelector('#btnResetDemo').addEventListener('click', () => {
        if (!confirm('¿Seguro que quieres restaurar los datos de ejemplo? Se reemplazarán tus cambios actuales.')) return;
        state = getDefaultState();
        saveState();
        updateHeader();
        renderActiveView();
        closeSheet();
        showToast('Datos de ejemplo restaurados');
      });

      root.querySelector('#btnClearAll').addEventListener('click', () => {
        if (!confirm('¿Vaciar invitados, tareas, compras y proveedores para empezar desde cero?')) return;
        state.guests = [];
        state.tasks = [];
        state.shopping = [];
        state.providers = [];
        saveState();
        updateHeader();
        renderActiveView();
        closeSheet();
        showToast('Listas vaciadas');
      });
    });
  }

  // Formulario: Invitado
  function openGuestSheet(id) {
    const existing = id ? state.guests.find((g) => g.id === id) : null;
    const g = existing || { name: '', adults: 2, kids: 1, invited: false, confirmed: false, group: 'Familia', table: '', phone: '', note: '' };
    openSheet(existing ? 'Editar invitado' : 'Nuevo invitado', `
      <form id="guestForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field">
          <label for="gfName">Familia o nombre</label>
          <input class="input" id="gfName" required placeholder="Ej. Familia Pérez" value="${escapeHtml(g.name)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="gfKids">Niños</label>
            <input class="input" id="gfKids" type="number" min="0" max="20" value="${g.kids}" />
          </div>
          <div class="field">
            <label for="gfAdults">Adultos</label>
            <input class="input" id="gfAdults" type="number" min="0" max="20" value="${g.adults}" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="gfInvited">¿Invitación enviada?</label>
            <select class="select" id="gfInvited">
              <option value="no" ${!g.invited ? 'selected' : ''}>No</option>
              <option value="yes" ${g.invited ? 'selected' : ''}>Sí</option>
            </select>
          </div>
          <div class="field">
            <label for="gfConfirmed">¿Confirmado?</label>
            <select class="select" id="gfConfirmed">
              <option value="no" ${!g.confirmed ? 'selected' : ''}>No</option>
              <option value="yes" ${g.confirmed ? 'selected' : ''}>Sí</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="gfGroup">Grupo</label>
            <select class="select" id="gfGroup">
              ${GUEST_GROUPS.map((gr) => `<option value="${gr}" ${g.group === gr ? 'selected' : ''}>${gr}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="gfTable">Mesa</label>
            <input class="input" id="gfTable" placeholder="Ej. Mesa 2" value="${escapeHtml(g.table)}" />
          </div>
        </div>
        <div class="field">
          <label for="gfPhone">WhatsApp (con lada)</label>
          <input class="input" id="gfPhone" type="tel" placeholder="5255..." value="${escapeHtml(g.phone)}" />
        </div>
        <div class="field">
          <label for="gfNote">Alergias o nota</label>
          <input class="input" id="gfNote" placeholder="Ej. Sin lácteos, llega tarde..." value="${escapeHtml(g.note)}" />
        </div>
        <div class="form-actions">
          ${existing ? `<button type="button" class="btn-danger-outline" id="btnDelGuest">Eliminar</button>` : ''}
          <button type="submit" class="btn-primary">${existing ? 'Guardar' : 'Agregar'}</button>
        </div>
      </form>
    `, (root) => {
      root.querySelector('#guestForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
          id: existing ? existing.id : uid(),
          name: root.querySelector('#gfName').value.trim(),
          kids: Math.max(0, Number(root.querySelector('#gfKids').value) || 0),
          adults: Math.max(0, Number(root.querySelector('#gfAdults').value) || 0),
          invited: root.querySelector('#gfInvited').value === 'yes',
          confirmed: root.querySelector('#gfConfirmed').value === 'yes',
          group: root.querySelector('#gfGroup').value,
          table: root.querySelector('#gfTable').value.trim(),
          phone: root.querySelector('#gfPhone').value.trim(),
          note: root.querySelector('#gfNote').value.trim()
        };
        if (existing) {
          const idx = state.guests.findIndex((x) => x.id === existing.id);
          state.guests[idx] = data;
        } else {
          state.guests.unshift(data);
        }
        saveState();
        renderGuests();
        closeSheet();
        showToast(existing ? 'Invitado actualizado' : 'Invitado agregado');
      });
      const del = root.querySelector('#btnDelGuest');
      if (del) {
        del.addEventListener('click', () => {
          state.guests = state.guests.filter((x) => x.id !== existing.id);
          saveState();
          renderGuests();
          closeSheet();
          showToast('Invitado eliminado');
        });
      }
    });
  }

  // Formulario: Tarea
  function openTaskSheet(id) {
    const existing = id ? state.tasks.find((t) => t.id === id) : null;
    const t = existing || { title: '', category: TASK_CATEGORIES[0], dueDate: addDaysISO(5), priority: 'medium', done: false };
    openSheet(existing ? 'Editar tarea' : 'Nueva tarea', `
      <form id="taskForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field">
          <label for="tfTitle">¿Qué hay que hacer?</label>
          <input class="input" id="tfTitle" required placeholder="Ej. Recoger piñata, comprar velas..." value="${escapeHtml(t.title)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="tfDate">Fecha límite</label>
            <input class="input" id="tfDate" type="date" value="${escapeHtml(t.dueDate)}" />
          </div>
          <div class="field">
            <label for="tfPrio">Prioridad</label>
            <select class="select" id="tfPrio">
              <option value="high" ${t.priority === 'high' ? 'selected' : ''}>Alta</option>
              <option value="medium" ${t.priority === 'medium' ? 'selected' : ''}>Media</option>
              <option value="low" ${t.priority === 'low' ? 'selected' : ''}>Baja</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="tfCat">Categoría</label>
          <select class="select" id="tfCat">
            ${TASK_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}" ${t.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div class="form-actions">
          ${existing ? `<button type="button" class="btn-danger-outline" id="btnDelTask">Eliminar</button>` : ''}
          <button type="submit" class="btn-primary">${existing ? 'Guardar' : 'Agregar'}</button>
        </div>
      </form>
    `, (root) => {
      root.querySelector('#taskForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
          id: existing ? existing.id : uid(),
          title: root.querySelector('#tfTitle').value.trim(),
          category: root.querySelector('#tfCat').value,
          dueDate: root.querySelector('#tfDate').value,
          priority: root.querySelector('#tfPrio').value,
          done: existing ? existing.done : false
        };
        if (existing) {
          const idx = state.tasks.findIndex((x) => x.id === existing.id);
          state.tasks[idx] = data;
        } else {
          state.tasks.unshift(data);
        }
        saveState();
        renderActiveView();
        closeSheet();
        showToast(existing ? 'Tarea actualizada' : 'Tarea agregada');
      });
      const del = root.querySelector('#btnDelTask');
      if (del) {
        del.addEventListener('click', () => {
          state.tasks = state.tasks.filter((x) => x.id !== existing.id);
          saveState();
          renderActiveView();
          closeSheet();
          showToast('Tarea eliminada');
        });
      }
    });
  }

  // Formulario: Compra
  function openShoppingSheet(id) {
    const existing = id ? state.shopping.find((i) => i.id === id) : null;
    const i = existing || { name: '', category: SHOPPING_CATEGORIES[0], qty: '1 pza', estCost: '', bought: false };
    openSheet(existing ? 'Editar compra' : 'Nuevo artículo', `
      <form id="shopForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field">
          <label for="sfName">Artículo o alimento</label>
          <input class="input" id="sfName" required placeholder="Ej. Bolsitas, jugos, platos..." value="${escapeHtml(i.name)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="sfCat">Categoría</label>
            <select class="select" id="sfCat">
              ${SHOPPING_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}" ${i.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="sfQty">Cantidad</label>
            <input class="input" id="sfQty" placeholder="Ej. 20 pzas, 3 kg" value="${escapeHtml(i.qty)}" />
          </div>
        </div>
        <div class="field">
          <label for="sfCost">Costo estimado ($ opcional)</label>
          <input class="input" id="sfCost" type="number" min="0" value="${escapeHtml(i.estCost)}" />
        </div>
        <div class="form-actions">
          ${existing ? `<button type="button" class="btn-danger-outline" id="btnDelShop">Eliminar</button>` : ''}
          <button type="submit" class="btn-primary">${existing ? 'Guardar' : 'Agregar'}</button>
        </div>
      </form>
    `, (root) => {
      root.querySelector('#shopForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
          id: existing ? existing.id : uid(),
          name: root.querySelector('#sfName').value.trim(),
          category: root.querySelector('#sfCat').value,
          qty: root.querySelector('#sfQty').value.trim() || '1',
          estCost: Math.max(0, Number(root.querySelector('#sfCost').value) || 0),
          bought: existing ? existing.bought : false
        };
        if (existing) {
          const idx = state.shopping.findIndex((x) => x.id === existing.id);
          state.shopping[idx] = data;
        } else {
          state.shopping.unshift(data);
        }
        saveState();
        renderLogistics();
        closeSheet();
        showToast(existing ? 'Artículo actualizado' : 'Agregado a compras');
      });
      const del = root.querySelector('#btnDelShop');
      if (del) {
        del.addEventListener('click', () => {
          state.shopping = state.shopping.filter((x) => x.id !== existing.id);
          saveState();
          renderLogistics();
          closeSheet();
          showToast('Artículo eliminado');
        });
      }
    });
  }

  // Formulario: Proveedor
  function openProviderSheet(id) {
    const existing = id ? state.providers.find((p) => p.id === id) : null;
    const p = existing || { name: '', service: PROVIDER_SERVICES[0], contact: '', phone: '', cost: '', deposit: 0, status: 'quoting', note: '' };
    openSheet(existing ? 'Editar proveedor' : 'Nuevo proveedor', `
      <form id="provForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="field">
          <label for="pvName">Negocio o nombre</label>
          <input class="input" id="pvName" required placeholder="Ej. Pastelería Dulce Nube" value="${escapeHtml(p.name)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="pvService">Servicio</label>
            <select class="select" id="pvService">
              ${PROVIDER_SERVICES.map((s) => `<option value="${escapeHtml(s)}" ${p.service === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="pvStatus">Estado</label>
            <select class="select" id="pvStatus">
              <option value="confirmed" ${p.status === 'confirmed' ? 'selected' : ''}>Confirmado</option>
              <option value="quoting" ${p.status === 'quoting' ? 'selected' : ''}>Cotizando</option>
              <option value="pending" ${p.status === 'pending' ? 'selected' : ''}>Pendiente</option>
              <option value="canceled" ${p.status === 'canceled' ? 'selected' : ''}>Cancelado</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="pvContact">Contacto</label>
            <input class="input" id="pvContact" placeholder="Nombre" value="${escapeHtml(p.contact)}" />
          </div>
          <div class="field">
            <label for="pvPhone">Teléfono / WhatsApp</label>
            <input class="input" id="pvPhone" type="tel" placeholder="5255..." value="${escapeHtml(p.phone)}" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="pvCost">Costo total ($)</label>
            <input class="input" id="pvCost" type="number" min="0" value="${escapeHtml(p.cost)}" />
          </div>
          <div class="field">
            <label for="pvDep">Anticipo pagado ($)</label>
            <input class="input" id="pvDep" type="number" min="0" value="${escapeHtml(p.deposit)}" />
          </div>
        </div>
        <div class="field">
          <label for="pvNote">Notas / hora de entrega</label>
          <textarea class="textarea" id="pvNote">${escapeHtml(p.note)}</textarea>
        </div>
        <div class="form-actions">
          ${existing ? `<button type="button" class="btn-danger-outline" id="btnDelProv">Eliminar</button>` : ''}
          <button type="submit" class="btn-primary">${existing ? 'Guardar' : 'Agregar'}</button>
        </div>
      </form>
    `, (root) => {
      root.querySelector('#provForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
          id: existing ? existing.id : uid(),
          name: root.querySelector('#pvName').value.trim(),
          service: root.querySelector('#pvService').value,
          status: root.querySelector('#pvStatus').value,
          contact: root.querySelector('#pvContact').value.trim(),
          phone: root.querySelector('#pvPhone').value.trim(),
          cost: Math.max(0, Number(root.querySelector('#pvCost').value) || 0),
          deposit: Math.max(0, Number(root.querySelector('#pvDep').value) || 0),
          note: root.querySelector('#pvNote').value.trim()
        };
        if (existing) {
          const idx = state.providers.findIndex((x) => x.id === existing.id);
          state.providers[idx] = data;
        } else {
          state.providers.unshift(data);
        }
        saveState();
        renderLogistics();
        closeSheet();
        showToast(existing ? 'Proveedor actualizado' : 'Proveedor agregado');
      });
      const del = root.querySelector('#btnDelProv');
      if (del) {
        del.addEventListener('click', () => {
          state.providers = state.providers.filter((x) => x.id !== existing.id);
          saveState();
          renderLogistics();
          closeSheet();
          showToast('Proveedor eliminado');
        });
      }
    });
  }

  // Botones globales
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  document.getElementById('btnSettings').addEventListener('click', openPartySheet);

  document.getElementById('btnPrimaryAdd').addEventListener('click', () => {
    if (ui.activeTab === 'guests') openGuestSheet(null);
    else if (ui.activeTab === 'tasks') openTaskSheet(null);
    else if (ui.activeTab === 'logistics') {
      if (ui.logisticsTab === 'shopping') openShoppingSheet(null);
      else openProviderSheet(null);
    }
  });

  // Importar respaldo JSON
  document.getElementById('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed.party || !Array.isArray(parsed.guests)) throw new Error('Formato inválido');
        state = {
          party: { ...getDefaultState().party, ...parsed.party },
          guests: parsed.guests.map(normalizeGuest),
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
          shopping: Array.isArray(parsed.shopping) ? parsed.shopping : [],
          providers: Array.isArray(parsed.providers) ? parsed.providers : []
        };
        saveState();
        updateHeader();
        renderActiveView();
        closeSheet();
        showToast('Respaldo importado con éxito');
      } catch {
        showToast('Archivo de respaldo no válido');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Registro Service Worker para uso offline en iPhone
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Render inicial
  updateHeader();
  renderHome();
})();
