// ============================================================
// TRAVELBUDDY – Concierge Agent Tracker (concierge.js)
// ============================================================

const Concierge = (() => {
  // ── Activity Feed Data ─────────────────────────────────────
  const feedItems = [
    { dot: 'green', text: '<strong>ARIA</strong> found 3 hotels with free breakfast under $180/night in Paris', time: '2m ago' },
    { dot: 'blue',  text: '<strong>MAX</strong> locked in flight prices — saving you $94 vs. yesterday\'s rates', time: '4m ago' },
    { dot: 'gold',  text: '<strong>ZARA</strong> applied 2 promo codes: TRAVEL20 & SUMMER15 — saving $112 total', time: '8m ago' },
    { dot: 'green', text: '<strong>REX</strong> completed safety assessment for Paris — Score: 9.2/10 ✅', time: '1h ago' },
    { dot: 'blue',  text: '<strong>LUNA</strong> found Michelin-starred restaurant with availability on Aug 17', time: '1h ago' },
    { dot: 'red',   text: '<strong>NOVA</strong> alert: Louvre tickets sold out for Aug 15 — found alternative slot Aug 16', time: '2h ago' },
    { dot: 'green', text: '<strong>MAX</strong> set fare alert — price drop detected! $445 → $398 on Qatar Airways', time: '3h ago' },
    { dot: 'blue',  text: '<strong>ARIA</strong> negotiated late checkout (2 PM) at no extra charge at Hôtel du Marais', time: '5h ago' },
  ];

  // ── Render Agents ──────────────────────────────────────────
  function renderAgents() {
    const grid = document.getElementById('agents-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const agents = App.state.agents;

    agents.forEach(agent => {
      const taskHTML = agent.tasks.map(t => {
        const cls = t.done ? 'done' : (t.working ? 'working' : 'pending');
        const icon = t.done ? '✓' : (t.working ? '⟳' : '○');
        return `
          <li class="agent-task">
            <div class="task-check ${cls}">${icon}</div>
            <span style="${t.done ? 'text-decoration:line-through;color:var(--grey-400)' : ''}">${t.text}</span>
          </li>
        `;
      }).join('');

      const statusLabels = { active: '🟢 Active', idle: '🟡 Idle', completed: '🔵 Done', busy: '🔴 Busy' };

      const card = document.createElement('div');
      card.className = 'agent-card';
      card.innerHTML = `
        <div class="agent-card-header">
          <div class="agent-avatar">${agent.emoji}</div>
          <div>
            <div class="agent-name">${agent.name}</div>
            <div class="agent-role">${agent.role}</div>
          </div>
          <div class="agent-status-badge ${agent.status}">${statusLabels[agent.status]}</div>
        </div>
        <div class="agent-card-body">
          <ul class="agent-task-list">${taskHTML}</ul>
          <div class="agent-progress">
            <div class="progress-label">
              <span>Progress</span>
              <span>${agent.progress}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill ${agent.progressColor}" style="width: 0%" data-width="${agent.progress}%"></div>
            </div>
          </div>
          <div style="display:flex;gap:16px;margin-top:14px;">
            <div style="flex:1;background:var(--off-white);border-radius:var(--radius-sm);padding:10px;text-align:center;">
              <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:var(--grey-800)">${agent.tripsHandled}</div>
              <div style="font-size:0.68rem;color:var(--grey-400)">Trips Handled</div>
            </div>
            <div style="flex:1;background:var(--off-white);border-radius:var(--radius-sm);padding:10px;text-align:center;">
              <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:var(--gold-500)">⭐ ${agent.rating}</div>
              <div style="font-size:0.68rem;color:var(--grey-400)">User Rating</div>
            </div>
          </div>
        </div>
        <div class="agent-footer">
          <span class="agent-last-update">🕒 Updated ${agent.lastUpdate}</span>
          <button class="btn-view-agent" onclick="Concierge.showAgentDetail('${agent.id}')">View Details →</button>
        </div>
      `;
      grid.appendChild(card);
    });

    // Animate progress bars
    setTimeout(() => {
      document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }, 100);
  }

  // ── Render Feed ────────────────────────────────────────────
  function renderFeed() {
    const feed = document.getElementById('activity-feed');
    if (!feed) return;
    feed.innerHTML = '';
    feedItems.forEach(item => {
      const el = document.createElement('div');
      el.className = 'feed-item';
      el.innerHTML = `
        <div class="feed-dot ${item.dot}"></div>
        <div class="feed-text">${item.text}</div>
        <div class="feed-time">${item.time}</div>
      `;
      feed.appendChild(el);
    });
  }

  // ── Live Feed Simulation ───────────────────────────────────
  function startLiveFeed() {
    const liveUpdates = [
      { dot: 'blue',  text: '<strong>ARIA</strong> is checking room upgrade availability...', time: 'now' },
      { dot: 'green', text: '<strong>MAX</strong> confirmed: seats 14A & 14B reserved on Qatar QR011', time: 'now' },
      { dot: 'gold',  text: '<strong>LUNA</strong> added new restaurant recommendation: Le Cinq (4.9⭐)', time: 'now' },
      { dot: 'green', text: '<strong>ZARA</strong> found travel credit card with 5x points on this trip!', time: 'now' },
      { dot: 'blue',  text: '<strong>NOVA</strong> booked Seine River cruise for August 17 at 7 PM 🚢', time: 'now' },
    ];

    let idx = 0;
    setInterval(() => {
      const feed = document.getElementById('activity-feed');
      if (!feed || document.getElementById('page-concierge')?.classList.contains('active') === false) return;

      // Update feed list
      const update = liveUpdates[idx % liveUpdates.length];
      const el = document.createElement('div');
      el.className = 'feed-item';
      el.innerHTML = `
        <div class="feed-dot ${update.dot}"></div>
        <div class="feed-text">${update.text}</div>
        <div class="feed-time">${update.time}</div>
      `;
      feed.insertBefore(el, feed.firstChild);

      // Keep max 12 items
      while (feed.children.length > 12) feed.removeChild(feed.lastChild);

      // Update active agents' progress in App.state.agents
      const activeAgents = App.state.agents.filter(a => a.status === 'active' || a.status === 'busy');
      if (activeAgents.length > 0) {
        const randAgent = activeAgents[Math.floor(Math.random() * activeAgents.length)];
        if (randAgent.progress < 98) {
          randAgent.progress += Math.floor(Math.random() * 3) + 1;
          randAgent.lastUpdate = 'Just now';
          
          // If we reach near completion, update task lists
          if (randAgent.progress >= 95) {
            randAgent.tasks.forEach(t => {
              if (t.working) {
                t.working = false;
                t.done = true;
              }
            });
          }
          
          App.saveState();
          renderAgents();
          updateStats();
        }
      }

      idx++;
    }, 6000);
  }

  // ── Agent Detail Modal ──────────────────────────────────────
  function showAgentDetail(id) {
    const agent = App.state.agents.find(a => a.id === id);
    if (!agent) return;

    const taskHTML = agent.tasks.map(t => {
      const cls = t.done ? 'done' : (t.working ? 'working' : 'pending');
      const icon = t.done ? '✅' : (t.working ? '🔄' : '⏳');
      return `<li style="padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:0.85rem;display:flex;gap:10px;align-items:center;">
        <span>${icon}</span><span ${t.done ? 'style="text-decoration:line-through;color:#94a3b8"' : ''}>${t.text}</span>
      </li>`;
    }).join('');

    App.openModal(`${agent.emoji} ${agent.name} — ${agent.role}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
        <div style="background:#f8faff;border-radius:12px;padding:16px;text-align:center;">
          <div style="font-size:1.8rem;font-weight:800;color:#1A73E8">${agent.progress}%</div>
          <div style="font-size:0.72rem;color:#94a3b8">Task Progress</div>
        </div>
        <div style="background:#f8faff;border-radius:12px;padding:16px;text-align:center;">
          <div style="font-size:1.8rem;font-weight:800;color:#FFC107">⭐ ${agent.rating}</div>
          <div style="font-size:0.72rem;color:#94a3b8">Satisfaction Score</div>
        </div>
        <div style="background:#f8faff;border-radius:12px;padding:16px;text-align:center;">
          <div style="font-size:1.8rem;font-weight:800;color:#00C853">${agent.tripsHandled}</div>
          <div style="font-size:0.72rem;color:#94a3b8">Trips Completed</div>
        </div>
        <div style="background:#f8faff;border-radius:12px;padding:16px;text-align:center;">
          <div style="font-size:1.4rem;font-weight:800;color:#0A1628;text-transform:capitalize">${agent.status}</div>
          <div style="font-size:0.72rem;color:#94a3b8">Current Status</div>
        </div>
      </div>
      <h4 style="font-size:0.85rem;font-weight:700;color:#475569;margin-bottom:12px;letter-spacing:1px;text-transform:uppercase;">Active Tasks</h4>
      <ul style="list-style:none;">${taskHTML}</ul>
      <div style="margin-top:16px;padding:12px;background:rgba(26,115,232,0.06);border-radius:10px;font-size:0.8rem;color:#475569;">
        🕒 Last updated ${agent.lastUpdate}
      </div>
    `);
  }

  // ── Update Dashboard Stats ──────────────────────────────────
  function updateStats() {
    const agents = App.state.agents;
    const total = agents.length;
    const active = agents.filter(a => a.status === 'active' || a.status === 'busy').length;
    const completed = agents.filter(a => a.status === 'completed').length;
    const idle = agents.filter(a => a.status === 'idle').length;

    const totalEl = document.getElementById('stat-total');
    if (totalEl) totalEl.textContent = total;
    const activeEl = document.getElementById('stat-active');
    if (activeEl) activeEl.textContent = active;
    const completedEl = document.getElementById('stat-completed');
    if (completedEl) completedEl.textContent = completed;
    const idleEl = document.getElementById('stat-idle');
    if (idleEl) idleEl.textContent = idle;
  }

  // ── Open Deploy Agent Modal Form ─────────────────────────────
  function openDeployModal() {
    const formHTML = `
      <div style="display:flex;flex-direction:column;gap:16px;margin-top:8px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:0.8rem;font-weight:700;color:var(--grey-600);">Agent Name</label>
          <input type="text" id="new-agent-name" placeholder="e.g. ZEPHYR, AURORA" style="padding:12px;border:1.5px solid var(--grey-200);border-radius:8px;font-size:0.9rem;" />
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:0.8rem;font-weight:700;color:var(--grey-600);">Specialist Role</label>
          <select id="new-agent-role" style="padding:12px;border:1.5px solid var(--grey-200);border-radius:8px;font-size:0.9rem;background:white;color:var(--grey-800);">
            <option value="Local Events & Show Guide">🎭 Local Events & Nightlife Guide</option>
            <option value="Transit & Rail Coordinator">🚇 Transit & Taxi Coordinator</option>
            <option value="Weather Forecast Analyst">🌤️ Weather Analyst & Forecaster</option>
            <option value="Museum & Historical Advisor">🏛️ Museum & Art History Advisor</option>
            <option value="Boutique & Souvenir Specialist">🛍️ Shopping & Souvenir Curator</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:0.8rem;font-weight:700;color:var(--grey-600);">Select Avatar Emoji</label>
          <select id="new-agent-emoji" style="padding:12px;border:1.5px solid var(--grey-200);border-radius:8px;font-size:0.9rem;background:white;color:var(--grey-800);">
            <option value="🎟️">🎟️ Ticket Icon</option>
            <option value="🚇">🚇 Subway Icon</option>
            <option value="🌤️">🌤️ Cloud & Sun Icon</option>
            <option value="🏛️">🏛️ Temple/Museum Icon</option>
            <option value="🛍️">🛍️ Shopping Bag Icon</option>
            <option value="🛸">🛸 Sci-Fi Spaceship Icon</option>
          </select>
        </div>
        <button class="btn-primary" id="btn-submit-deploy" style="padding:14px;font-size:0.95rem;margin-top:10px;text-align:center;justify-content:center;">🚀 Deploy New Agent</button>
      </div>
    `;

    App.openModal('🤖 Deploy Custom Concierge Agent', formHTML);

    // Bind action
    document.getElementById('btn-submit-deploy')?.addEventListener('click', deployNewAgent);
  }

  // ── Deploy New Agent Action ──────────────────────────────────
  function deployNewAgent() {
    const nameEl = document.getElementById('new-agent-name');
    const roleEl = document.getElementById('new-agent-role');
    const emojiEl = document.getElementById('new-agent-emoji');

    const name = nameEl ? nameEl.value.trim().toUpperCase() : '';
    const role = roleEl ? roleEl.value : '';
    const emoji = emojiEl ? emojiEl.value : '🤖';

    if (!name) {
      App.showToast('Please specify a name for your concierge agent', 'warning');
      return;
    }

    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
    const progressColor = ['blue', 'green'][Math.floor(Math.random() * 2)];

    const newAgent = {
      id,
      name,
      role,
      emoji,
      status: 'active',
      progress: 10,
      progressColor,
      tasks: [
        { text: `Initialize research for ${role}`, done: true },
        { text: 'Analyze Paris trip dates and budget', done: false, working: true },
        { text: 'Gather real-time data feeds', done: false },
        { text: 'Compile final recommendation report', done: false }
      ],
      lastUpdate: 'Just now',
      tripsHandled: 0,
      rating: 5.0
    };

    App.state.agents.push(newAgent);
    App.saveState();

    renderAgents();
    updateStats();
    App.closeModal();

    App.showToast(`🤖 Agent ${name} successfully deployed!`, 'success');
  }

  // ── Init ───────────────────────────────────────────────────
  function init() {
    renderAgents();
    renderFeed();
    updateStats();

    // Bind Deploy button click
    document.getElementById('btn-deploy-agent')?.addEventListener('click', openDeployModal);
  }

  // Self-initializing background simulator
  startLiveFeed();

  return { init, showAgentDetail, openDeployModal, deployNewAgent };
})();

document.addEventListener('DOMContentLoaded', () => Concierge.init());
