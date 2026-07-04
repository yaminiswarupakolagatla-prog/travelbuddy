// ============================================================
// TRAVELBUDDY – App Controller & Router (app.js)
// ============================================================

const App = (() => {
  // ── Centralized Default Data ────────────────────────────────
  const defaultAgents = [
    {
      id: 'aria',
      name: 'ARIA',
      role: 'Hotel & Accommodation Specialist',
      emoji: '🏨',
      status: 'active',
      progress: 78,
      progressColor: 'green',
      tasks: [
        { text: 'Compare 45 hotels in Paris', done: true },
        { text: 'Check availability Aug 15-22', done: true },
        { text: 'Negotiate early check-in rates', done: false, working: true },
        { text: 'Book final selection', done: false }
      ],
      lastUpdate: '2 min ago',
      tripsHandled: 124,
      rating: 4.9
    },
    {
      id: 'max',
      name: 'MAX',
      role: 'Flight & Transport Coordinator',
      emoji: '✈️',
      status: 'active',
      progress: 92,
      progressColor: 'blue',
      tasks: [
        { text: 'Scan 200+ flight combinations', done: true },
        { text: 'Monitor price changes (24/7)', done: true },
        { text: 'Compare layover options', done: true },
        { text: 'Issue booking confirmation', done: false, working: true }
      ],
      lastUpdate: 'Just now',
      tripsHandled: 89,
      rating: 4.8
    },
    {
      id: 'luna',
      name: 'LUNA',
      role: 'Dining & Experience Curator',
      emoji: '🍽️',
      status: 'idle',
      progress: 45,
      progressColor: 'blue',
      tasks: [
        { text: 'Research top 50 restaurants', done: true },
        { text: 'Check reservation availability', done: true },
        { text: 'Curate food tour route', done: false },
        { text: 'Book dining experiences', done: false }
      ],
      lastUpdate: '18 min ago',
      tripsHandled: 201,
      rating: 4.95
    },
    {
      id: 'rex',
      name: 'REX',
      role: 'Safety & Travel Insurance Advisor',
      emoji: '🛡️',
      status: 'completed',
      progress: 100,
      progressColor: 'green',
      tasks: [
        { text: 'Assess destination safety score', done: true },
        { text: 'Compare insurance plans', done: true },
        { text: 'Compile emergency contacts', done: true },
        { text: 'Generate safety briefing', done: true }
      ],
      lastUpdate: '1 hr ago',
      tripsHandled: 317,
      rating: 4.7
    },
    {
      id: 'zara',
      name: 'ZARA',
      role: 'Budget & Finance Optimizer',
      emoji: '💰',
      status: 'active',
      progress: 63,
      progressColor: 'green',
      tasks: [
        { text: 'Set trip budget baseline', done: true },
        { text: 'Find deals & discount codes', done: true },
        { text: 'Currency exchange optimization', done: false, working: true },
        { text: 'Final budget report', done: false }
      ],
      lastUpdate: '5 min ago',
      tripsHandled: 156,
      rating: 4.85
    },
    {
      id: 'nova',
      name: 'NOVA',
      role: 'Cultural & Activities Guide',
      emoji: '🎭',
      status: 'busy',
      progress: 30,
      progressColor: 'blue',
      tasks: [
        { text: 'Research local festivals & events', done: true },
        { text: 'Book skip-the-line tickets', done: false, working: true },
        { text: 'Design personalized culture tour', done: false },
        { text: 'Arrange local guide meetup', done: false }
      ],
      lastUpdate: '12 min ago',
      tripsHandled: 78,
      rating: 4.75
    }
  ];

  const defaultItineraries = [
    {
      id: 'paris-romance',
      title: 'Paris Romance Getaway',
      destination: 'Paris, France',
      emoji: '🗼',
      gradient: 'linear-gradient(135deg,#1565C0,#1A73E8)',
      status: 'upcoming',
      dates: 'Aug 15 – 22, 2026',
      travelers: '2 Adults',
      duration: '7 nights',
      budget: 3240,
      daysData: [
        {
          day: 1,
          title: 'Arrival & Seine Cruise',
          morning: 'Arrival at CDG airport, transfer to hotel in Le Marais',
          afternoon: 'Stroll around Place des Vosges, coffee at local café',
          evening: 'Seine River evening cruise with Champagne ⛵'
        },
        {
          day: 2,
          title: 'Iconic Paris Landmarks',
          morning: 'Eiffel Tower summit tour (pre-booked) 🗼',
          afternoon: 'Walk through Tuileries Garden to the Louvre Museum',
          evening: 'Dinner at Le Comptoir du Relais 🍽️'
        },
        {
          day: 3,
          title: 'Bohemian Montmartre',
          morning: 'Sacré-Cœur Basilica and artist square tour',
          afternoon: 'Shopping in vintage boutiques of Pigalle',
          evening: 'Cabaret show at Moulin Rouge 🎭'
        }
      ]
    },
    {
      id: 'tokyo-explorer',
      title: 'Tokyo Explorer 2026',
      destination: 'Tokyo, Japan',
      emoji: '🗾',
      gradient: 'linear-gradient(135deg,#C62828,#E53935)',
      status: 'active',
      dates: 'Jun 18 – 25, 2026',
      travelers: '1 Adult',
      duration: '7 nights',
      budget: 2180,
      daysData: [
        {
          day: 1,
          title: 'Futuristic Shinjuku',
          morning: 'Arrival at Narita airport, check-in at Shinjuku',
          afternoon: 'Explore Metropolitan Govt Building observation deck',
          evening: 'Dinner at Omoide Yokocho alleyway 🍜'
        },
        {
          day: 2,
          title: 'Asakusa Tradition & Pop Culture',
          morning: 'Senso-ji temple and Nakamise street shopping ⛩️',
          afternoon: 'Akihabara electronic town and anime shops',
          evening: 'Conveyor-belt sushi in Shibuya 🍣'
        }
      ]
    },
    {
      id: 'bali-bliss',
      title: 'Bali Bliss & Wellness',
      destination: 'Bali, Indonesia',
      emoji: '🌺',
      gradient: 'linear-gradient(135deg,#2E7D32,#00C853)',
      status: 'completed',
      dates: 'Apr 10 – 19, 2026',
      travelers: '2 Adults',
      duration: '9 nights',
      budget: 2650,
      daysData: [
        {
          day: 1,
          title: 'Ubud Arrival',
          morning: 'Arrive in Denpasar, transfer to Ubud hotel',
          afternoon: 'Relaxing Balinese spa treatment',
          evening: 'Dinner overlooking the rice fields'
        }
      ]
    },
    {
      id: 'rome-amalfi',
      title: 'Rome & Amalfi Coast',
      destination: 'Rome, Italy',
      emoji: '🏛️',
      gradient: 'linear-gradient(135deg,#4527A0,#7B1FA2)',
      status: 'upcoming',
      dates: 'Sep 3 – 12, 2026',
      travelers: '4 Family',
      duration: '9 nights',
      budget: 6800,
      daysData: [
        {
          day: 1,
          title: 'Ancient Rome',
          morning: 'Colosseum & Roman Forum tour 🏛️',
          afternoon: 'Vatican Museums and Sistine Chapel',
          evening: 'Trastevere walking food tour'
        }
      ]
    },
    {
      id: 'maldives-escape',
      title: 'Maldives Overwater Escape',
      destination: 'Maldives',
      emoji: '🌊',
      gradient: 'linear-gradient(135deg,#0277BD,#01579B)',
      status: 'upcoming',
      dates: 'Dec 24 – 31, 2026',
      travelers: '2 Adults',
      duration: '7 nights',
      budget: 8400,
      daysData: [
        {
          day: 1,
          title: 'Island Paradise Arrival',
          morning: 'Speedboat transfer to resort island',
          afternoon: 'Snorkeling in the house reef 🏝️',
          evening: 'Private candlelit dinner on beach'
        }
      ]
    },
    {
      id: 'nyc-winter',
      title: 'NYC Winter Wonderland',
      destination: 'New York, USA',
      emoji: '🗽',
      gradient: 'linear-gradient(135deg,#37474F,#546E7A)',
      status: 'completed',
      dates: 'Dec 20 – 27, 2025',
      travelers: '2 Adults',
      duration: '7 nights',
      budget: 4120,
      daysData: [
        {
          day: 1,
          title: 'Manhattan Holiday Lights',
          morning: 'Check-in near Times Square',
          afternoon: 'Ice skating at Rockefeller Center ⛸️',
          evening: 'Broadway show attendance'
        }
      ]
    }
  ];

  const defaultExpenses = [
    { desc: 'Qatar Airways — JFK → CDG', amount: 445, category: '✈️ Flights', date: 'Jun 15, 2026', type: 'debit' },
    { desc: 'Air France return flight', amount: 395, category: '✈️ Flights', date: 'Jun 15, 2026', type: 'debit' },
    { desc: 'Hôtel du Marais — 7 nights', amount: 720, category: '🏨 Hotels', date: 'Jun 15, 2026', type: 'debit' },
    { desc: 'Le Comptoir Dinner', amount: 124, category: '🍽️ Food', date: 'Jun 18, 2026', type: 'debit' },
    { desc: 'L\'Ambroisie fine dining', amount: 256, category: '🍽️ Food', date: 'Jun 20, 2026', type: 'debit' },
    { desc: 'Eiffel Tower — Summit Tickets x2', amount: 56, category: '🎭 Activities', date: 'Jun 18, 2026', type: 'debit' },
    { desc: 'Seine River Cruise x2', amount: 58, category: '🎭 Activities', date: 'Jun 21, 2026', type: 'debit' },
    { desc: 'Louvre Museum Tour', amount: 126, category: '🎭 Activities', date: 'Jun 19, 2026', type: 'debit' },
    { desc: 'Paris Metro Weekly Pass x2', amount: 48, category: '🚗 Transport', date: 'Jun 20, 2026', type: 'debit' },
    { desc: 'Airport Shuttle Taxi', amount: 112, category: '🚗 Transport', date: 'Jun 15, 2026', type: 'debit' }
  ];

  // ── State ──────────────────────────────────────────────────
  const state = {
    currentPage: 'home',
    chatMessages: [],
    itineraries: [],
    agents: [],
    expenses: [],
    packingList: [],
    notifications: 3,
    weatherCity: 'Paris',
    budget: { total: 3240, spent: 2340 }
  };

  // ── Pages Map ──────────────────────────────────────────────
  const pages = {
    home:        document.getElementById('page-home'),
    planner:     document.getElementById('page-planner'),
    itineraries: document.getElementById('page-itineraries'),
    concierge:   document.getElementById('page-concierge'),
    explore:     document.getElementById('page-explore'),
    budget:      document.getElementById('page-budget'),
  };

  const navLinks = document.querySelectorAll('.nav-link');

  // ── LocalStorage State Sync ─────────────────────────────────
  function loadState() {
    const saved = localStorage.getItem('travelbuddy_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        Object.assign(state, parsed);
        return;
      } catch (e) {
        console.error('Error parsing saved state:', e);
      }
    }
    // Seed defaults
    state.agents = defaultAgents;
    state.itineraries = defaultItineraries;
    state.expenses = defaultExpenses;
    state.budget = { total: 3240, spent: 2340 };
    saveState();
  }

  function saveState() {
    localStorage.setItem('travelbuddy_state', JSON.stringify(state));
  }

  // ── Router ─────────────────────────────────────────────────
  function navigate(page) {
    if (!pages[page]) return;
    Object.values(pages).forEach(p => p && p.classList.remove('active'));
    pages[page].classList.add('active');
    navLinks.forEach(l => {
      l.classList.toggle('active', l.dataset.page === page);
    });
    state.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Page-specific redraws
    if (page === 'budget') {
      renderBudget();
    } else if (page === 'itineraries') {
      if (typeof renderItineraries === 'function') {
        renderItineraries();
      }
    } else if (page === 'concierge') {
      if (typeof Concierge !== 'undefined' && typeof Concierge.init === 'function') {
        Concierge.init();
      }
    }
  }

  // ── Nav Listeners ──────────────────────────────────────────
  function initNav() {
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(link.dataset.page);
      });
    });

    // CTA buttons
    document.querySelectorAll('[data-navigate]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.navigate));
    });
  }

  // ── Toast System ───────────────────────────────────────────
  function showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    const icons = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'toastIn 0.3s reverse forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ── Modal System ───────────────────────────────────────────
  function openModal(title, content) {
    const overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    overlay.classList.add('open');
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
  }

  // ── Quick Search ───────────────────────────────────────────
  function initQuickSearch() {
    const btn = document.getElementById('btn-quick-search');
    if (btn) {
      btn.addEventListener('click', () => {
        const dest = document.getElementById('qs-destination').value.trim();
        if (!dest) { showToast('Please enter a destination', 'warning'); return; }
        navigate('planner');
        setTimeout(() => {
          const destInput = document.getElementById('trip-destination');
          if (destInput) destInput.value = dest;
          showToast(`Searching trips to ${dest} 🌍`, 'success');
        }, 300);
      });
    }
  }

  // ── Floating Chat ──────────────────────────────────────────
  function initFloatingChat() {
    const fab = document.getElementById('fab-ai');
    const chat = document.getElementById('floating-chat');
    if (!fab || !chat) return;
    fab.addEventListener('click', () => {
      chat.classList.toggle('open');
    });
    const closeBtn = document.getElementById('floating-chat-close');
    if (closeBtn) closeBtn.addEventListener('click', () => chat.classList.remove('open'));
  }

  // ── Dynamic Budget Actions & Donut Redraw ───────────────────
  function addExpense(desc, amount, category, type = 'debit') {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newExp = { desc, amount: parseFloat(amount), category, date: dateStr, type };
    state.expenses.push(newExp);
    saveState();
    renderBudget();
    showToast(`✅ Expense logged: $${amount} for ${desc}`, 'success');
  }

  function renderBudget() {
    const totals = {
      '✈️ Flights': 0,
      '🏨 Hotels': 0,
      '🍽️ Food': 0,
      '🎭 Activities': 0,
      '🚗 Transport': 0,
      '🛍️ Shopping': 0,
      '🏥 Medical': 0,
      '📱 Other': 0
    };
    
    let totalSpent = 0;
    state.expenses.forEach(exp => {
      const amt = parseFloat(exp.amount) || 0;
      if (exp.type === 'credit') {
        totalSpent -= amt;
      } else {
        totalSpent += amt;
        if (totals[exp.category] !== undefined) {
          totals[exp.category] += amt;
        } else {
          totals['📱 Other'] += amt;
        }
      }
    });

    state.budget.spent = totalSpent;
    const remaining = Math.max(0, state.budget.total - totalSpent);
    const pctSpent = Math.min(Math.round((totalSpent / state.budget.total) * 100), 100);
    const pctLeft = Math.max(0, 100 - pctSpent);

    const budgetAmountEl = document.querySelector('.budget-amount');
    if (budgetAmountEl) {
      budgetAmountEl.textContent = `$${state.budget.total.toLocaleString()}`;
    }
    const budgetSubEl = document.querySelector('.budget-sub');
    if (budgetSubEl) {
      budgetSubEl.textContent = `$${totalSpent.toLocaleString()} spent · $${remaining.toLocaleString()} remaining (${pctLeft}% left)`;
    }

    const barsContainer = document.querySelector('.budget-bars');
    if (barsContainer) {
      const categories = [
        { name: '✈️ Flights', gradient: 'linear-gradient(90deg,#42A5F5,#1A73E8)' },
        { name: '🏨 Hotels', gradient: 'linear-gradient(90deg,#00C853,#2E7D32)' },
        { name: '🍽️ Food', gradient: 'linear-gradient(90deg,#FFD54F,#FFC107)' },
        { name: '🎭 Activities', gradient: 'linear-gradient(90deg,#CE93D8,#AB47BC)' },
        { name: '🚗 Transport', gradient: 'linear-gradient(90deg,#80CBC4,#26A69A)' }
      ];
      
      let barsHTML = '';
      categories.forEach(cat => {
        const catSpent = totals[cat.name] || 0;
        const maxLimit = {
          '✈️ Flights': state.budget.total * 0.35,
          '🏨 Hotels': state.budget.total * 0.35,
          '🍽️ Food': state.budget.total * 0.15,
          '🎭 Activities': state.budget.total * 0.1,
          '🚗 Transport': state.budget.total * 0.05
        }[cat.name] || 500;

        const fillPct = Math.min(Math.round((catSpent / maxLimit) * 100), 100);

        barsHTML += `
          <div class="budget-bar-item">
            <span class="budget-bar-label">${cat.name}</span>
            <div class="budget-bar-track"><div class="budget-bar-fill" style="width:${fillPct}%;background:${cat.gradient}"></div></div>
            <span class="budget-bar-amount">$${catSpent.toLocaleString()}</span>
          </div>
        `;
      });
      barsContainer.innerHTML = barsHTML;
    }

    const svgEl = document.querySelector('.budget-page svg');
    if (svgEl) {
      const catColors = {
        '✈️ Flights': '#1A73E8',
        '🏨 Hotels': '#00C853',
        '🍽️ Food': '#FFD54F',
        '🎭 Activities': '#AB47BC',
        '🚗 Transport': '#26A69A',
        '🛍️ Shopping': '#E65100',
        '🏥 Medical': '#F44336',
        '📱 Other': '#94A3B8'
      };
      
      const activeCats = [];
      Object.keys(totals).forEach(k => {
        if (totals[k] > 0) {
          activeCats.push({ name: k, amount: totals[k], color: catColors[k] || '#94A3B8' });
        }
      });
      
      let svgContent = `<circle cx="100" cy="100" r="70" fill="none" stroke="#E2E8F0" stroke-width="24"/>`;
      const circumference = 439.8;
      
      if (totalSpent > 0) {
        let accumulated = 0;
        activeCats.forEach(cat => {
          const share = cat.amount / totalSpent;
          const len = share * circumference;
          const offset = -accumulated;
          svgContent += `
            <circle cx="100" cy="100" r="70" fill="none" stroke="${cat.color}" stroke-width="24" 
                    stroke-dasharray="${len} ${circumference - len}" 
                    stroke-dashoffset="${offset}" transform="rotate(-90 100 100)"/>
          `;
          accumulated += len;
        });
      }
      
      svgContent += `
        <text x="100" y="95" text-anchor="middle" font-size="20" font-weight="800" fill="#1E293B" font-family="Outfit,sans-serif">${pctSpent}%</text>
        <text x="100" y="112" text-anchor="middle" font-size="9" fill="#94A3B8" font-family="Inter,sans-serif">SPENT</text>
      `;
      svgEl.innerHTML = svgContent;
      
      const legendEl = svgEl.nextElementSibling;
      if (legendEl && legendEl.tagName === 'DIV') {
        let legendHTML = '';
        activeCats.forEach(cat => {
          legendHTML += `
            <div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;">
              <div style="width:12px;height:12px;background:${cat.color};border-radius:3px;flex-shrink:0"></div>
              <span style="flex:1;color:var(--grey-600)">${cat.name}</span>
              <span style="font-weight:700">$${cat.amount.toLocaleString()}</span>
            </div>
          `;
        });
        legendEl.innerHTML = legendHTML;
      }
    }

    const transactionContainer = document.getElementById('expense-list-container') || document.querySelector('.expense-list');
    if (transactionContainer) {
      let html = '<div class="expense-list-title">📄 Recent Transactions</div>';
      state.expenses.slice().reverse().forEach(exp => {
        const icons = {
          '✈️ Flights': '✈️',
          '🏨 Hotels': '🏨',
          '🍽️ Food': '🍽️',
          '🎭 Activities': '🎭',
          '🚗 Transport': '🚗',
          '🛍️ Shopping': '🛍️',
          '🏥 Medical': '🏥',
          '📱 Other': '📱'
        };
        const cat = exp.category;
        const icon = icons[cat] || '💰';
        const bg = cat.includes('Flight') ? 'rgba(26,115,232,0.1)' :
                   cat.includes('Hotel') ? 'rgba(0,200,83,0.1)' :
                   cat.includes('Food') ? 'rgba(255,193,7,0.1)' :
                   cat.includes('Activ') ? 'rgba(171,71,188,0.1)' :
                   'rgba(148,163,184,0.1)';
        const sign = exp.type === 'credit' ? '+' : '-';
        const amtClass = exp.type === 'credit' ? 'credit' : 'debit';
        html += `
          <div class="expense-item">
            <div class="expense-icon" style="background:${bg};">${icon}</div>
            <div class="expense-info">
              <div class="expense-name">${exp.desc}</div>
              <div class="expense-date">${exp.date}</div>
            </div>
            <div class="expense-amount ${amtClass}">${sign} $${exp.amount}</div>
          </div>
        `;
      });
      transactionContainer.innerHTML = html;
    }
  }

  // ── Init ───────────────────────────────────────────────────
  function init() {
    loadState();
    initNav();
    initQuickSearch();
    initFloatingChat();

    // Modal close
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
      if (e.target === document.getElementById('modal-overlay')) closeModal();
    });

    // Start on home
    navigate('home');

    // Feature cards
    document.querySelectorAll('.feature-card[data-navigate]').forEach(card => {
      card.addEventListener('click', () => navigate(card.dataset.navigate));
    });

    // Welcome toast after delay
    setTimeout(() => showToast('👋 Welcome to TravelBuddy! Your AI concierge is ready.', 'success', 4000), 1200);

    // Notification dot update
    setTimeout(() => showToast('🤖 Agent ARIA just completed your hotel research!', 'info', 4500), 5000);

    console.log('🌍 TravelBuddy App Centralized State & Persistence Initialized');
  }

  return { init, navigate, showToast, openModal, closeModal, state, saveState, addExpense, renderBudget };
})();

// ── DOMContentLoaded ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => App.init());
