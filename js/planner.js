// ============================================================
// TRAVELBUDDY – AI Concierge Chat & Trip Planner (planner.js)
// ============================================================

const Planner = (() => {
  // ── AI Responses Database ──────────────────────────────────
  const aiResponses = {
    paris: [
      "🗼 Paris is a wonderful choice! I suggest staying in Le Marais or Saint-Germain. The Eiffel Tower at sunset is a must. I've found 3 boutique hotels under $200/night with excellent ratings!",
      "For Paris in summer, I recommend: Day 1 - Louvre & Tuileries Garden, Day 2 - Montmartre & Sacré-Cœur, Day 3 - Versailles day trip. Shall I book these experiences?",
      "🍷 Top Paris restaurants: Le Comptoir du Relais (bistro), Pierre Gagnaire (Michelin ⭐⭐⭐), Bouillon Chartier (budget classic). I can make reservations for you!"
    ],
    tokyo: [
      "🗾 Tokyo is incredible! For first-timers, I recommend Shinjuku (nightlife), Asakusa (traditional), and Harajuku (pop culture). Spring (March-May) for cherry blossoms is magical!",
      "I've designed a 7-day Tokyo itinerary: Days 1-2 in Shinjuku, Days 3-4 Asakusa & Akihabara, Day 5 Nikko day trip, Days 6-7 Odaiba & teamLab digital art. Budget: ~$1,800 all-inclusive.",
      "🍜 Tokyo food must-tries: Tsukiji market sushi breakfast, Ichiran ramen, wagyu at Kobe Beef Kaiseki, Shibuya crossing conveyor sushi. I'll add these to your itinerary!"
    ],
    bali: [
      "🌺 Bali is paradise! I recommend splitting your stay: 3 nights in Ubud (culture/rice terraces), 3 nights in Seminyak (beach/nightlife), 2 nights in Nusa Dua (luxury resort). Perfect mix!",
      "For Bali, your AI concierge recommends: Tegalalang Rice Terrace sunrise, Uluwatu temple at sunset with Kecak dance, Tirta Empul temple holy water, and private cooking class in Ubud.",
      "🏄 Bali activities I've pre-booked for you: Surfing lesson at Kuta Beach ($35), ATV ride through rice fields ($65), luxury spa package at COMO Shambhala ($120). Total: $220!"
    ],
    default: [
      "🌍 That sounds like an amazing destination! Let me analyze the best travel windows, accommodation options, and top experiences. Give me a moment to research...",
      "I've found some great options for your trip! Based on your preferences, I recommend a balanced mix of cultural experiences, local cuisine, and leisure time. Want me to generate a full itinerary?",
      "✈️ I've checked flights from your location. The best deals are: Round-trip economy from $420-$680 depending on dates. Flying Tuesday-Wednesday saves 23% on average. Shall I hold these fares?"
    ],
    hotel: [
      "🏨 I've found these top-rated hotels: Grand Hyatt (5⭐, $280/night, 4.8 rating), Marriott Bonvoy (4⭐, $165/night, 4.6 rating), Boutique local gem ($95/night, 4.9 rating). Free cancellation on all!",
      "For best value, I recommend mid-range boutique hotels - they often score higher on experiences than 5-star chains. The local B&B I found has a rooftop breakfast and private airport transfer included!"
    ],
    food: [
      "🍽️ I've curated a foodie guide for your trip! Top picks: The local market tour every Sunday morning, sunset dinner at the clifftop restaurant (book 3 days ahead!), and the famous street food night market.",
      "Based on your dietary preferences, I've filtered restaurants to show vegetarian-friendly spots with the highest ratings. 3 Michelin-starred options are available for special evenings!"
    ],
    budget: [
      "💰 Budget breakdown for your 7-day trip: Flights $520, Hotels $840, Food $350, Activities $280, Transport $120, Shopping $200. Total: ~$2,310 per person. This is 15% under your stated budget!",
      "I found some budget hacks! Traveling 2 weeks later saves $180 on flights. Using a travel credit card earns 3x points on this trip worth $240 in future rewards. Net saving: $420! 🎉"
    ],
    packing: [
      "🎒 Packing list for your trip: Essentials - passport, travel insurance docs, adapters. Clothing - 5 outfits, swimwear, comfortable walking shoes. Health - sunscreen SPF50+, insect repellent, first aid kit.",
      "Weather forecast for your travel dates shows 28°C with occasional afternoon showers. I recommend lightweight breathable fabrics and a compact travel umbrella. Full packing list exported to your trip folder!"
    ],
    flight: [
      "✈️ Best flight options I found: Emirates via Dubai (14h, $485), Qatar Airways (15h, $460), direct Air France (11h, $620). Cheapest is Qatar Airways - departing at 11:40 PM, arriving next day. Want me to hold this?",
      "I monitor flight prices 24/7 for you! Currently your route shows: Average price $520, Current best $445 (16% below average). This is a good time to book - prices trending upward next week!"
    ]
  };

  const suggestions = [
    "Plan a 7-day Paris trip 🗼",
    "Best hotels in Tokyo 🏨",
    "Bali beach recommendations 🌺",
    "What to pack for Europe? 🎒",
    "Find cheap flights to NYC ✈️",
    "Budget for a 10-day trip 💰",
    "Best food experiences in Thailand 🍜",
    "Romantic getaway ideas 💕"
  ];

  // ── Chat State ─────────────────────────────────────────────
  let chatMessages = [];
  let isTyping = false;

  // ── Add Message ────────────────────────────────────────────
  function addMessage(text, sender = 'ai', container = 'chat-messages') {
    const msgs = document.getElementById(container);
    if (!msgs) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg = document.createElement('div');
    msg.className = `msg ${sender}`;

    const avatarContent = sender === 'ai' ? '🤖' : '👤';
    msg.innerHTML = `
      <div class="msg-avatar">${avatarContent}</div>
      <div>
        <div class="msg-bubble">${text}</div>
        <div class="msg-time">${time}</div>
      </div>
    `;
    msgs.appendChild(msg);
    msgs.scrollTop = msgs.scrollHeight;
    chatMessages.push({ text, sender, time });
  }

  function showTyping(container = 'chat-messages') {
    const msgs = document.getElementById(container);
    if (!msgs) return null;
    const typing = document.createElement('div');
    typing.className = 'msg ai';
    typing.id = 'typing-indicator-' + container;
    typing.innerHTML = `
      <div class="msg-avatar">🤖</div>
      <div class="msg-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;
    return typing;
  }

  // ── Get AI Response ────────────────────────────────────────
  function getAIResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes('paris') || lower.includes('france')) {
      return aiResponses.paris[Math.floor(Math.random() * aiResponses.paris.length)];
    } else if (lower.includes('tokyo') || lower.includes('japan')) {
      return aiResponses.tokyo[Math.floor(Math.random() * aiResponses.tokyo.length)];
    } else if (lower.includes('bali') || lower.includes('indonesia')) {
      return aiResponses.bali[Math.floor(Math.random() * aiResponses.bali.length)];
    } else if (lower.includes('hotel') || lower.includes('stay') || lower.includes('accommodation')) {
      return aiResponses.hotel[Math.floor(Math.random() * aiResponses.hotel.length)];
    } else if (lower.includes('food') || lower.includes('restaurant') || lower.includes('eat')) {
      return aiResponses.food[Math.floor(Math.random() * aiResponses.food.length)];
    } else if (lower.includes('budget') || lower.includes('cost') || lower.includes('price') || lower.includes('money')) {
      return aiResponses.budget[Math.floor(Math.random() * aiResponses.budget.length)];
    } else if (lower.includes('pack') || lower.includes('luggage') || lower.includes('clothes')) {
      return aiResponses.packing[Math.floor(Math.random() * aiResponses.packing.length)];
    } else if (lower.includes('flight') || lower.includes('fly') || lower.includes('airline')) {
      return aiResponses.flight[Math.floor(Math.random() * aiResponses.flight.length)];
    } else {
      return aiResponses.default[Math.floor(Math.random() * aiResponses.default.length)];
    }
  }

  // ── Send Message Handler ───────────────────────────────────
  function sendMessage(inputId, containerId) {
    const input = document.getElementById(inputId);
    if (!input || isTyping) return;
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user', containerId);
    input.value = '';
    isTyping = true;

    const typingEl = showTyping(containerId);
    const delay = 900 + Math.random() * 800;

    setTimeout(() => {
      if (typingEl) typingEl.remove();
      const response = getAIResponse(text);
      addMessage(response, 'ai', containerId);
      isTyping = false;
    }, delay);
  }

  // ── Generate Itinerary & Save to State ──────────────────────
  function generateItinerary() {
    const dest = document.getElementById('trip-destination')?.value || 'Paris';
    const days = parseInt(document.getElementById('trip-days')?.value || '5');
    const budget = document.getElementById('trip-budget')?.value || 'moderate';

    const activities = {
      morning: ['🌅 Sunrise viewing at local landmark', '☕ Breakfast at rooftop café', '🏛️ Museum visit', '🚶 Guided walking tour', '🏖️ Beach morning'],
      afternoon: ['🎨 Art gallery exploration', '🛍️ Local market shopping', '🍽️ Lunch at traditional restaurant', '⛵ Boat tour', '🌿 Botanical garden visit'],
      evening: ['🌅 Sunset at viewpoint', '🎭 Cultural show', '🍷 Wine & dine at fine restaurant', '🎵 Live music evening', '🌃 Night city tour']
    };

    // Day detail generation
    const daysData = [];
    for (let d = 1; d <= days; d++) {
      const morning = activities.morning[Math.floor(Math.random() * activities.morning.length)];
      const afternoon = activities.afternoon[Math.floor(Math.random() * activities.afternoon.length)];
      const evening = activities.evening[Math.floor(Math.random() * activities.evening.length)];
      daysData.push({
        day: d,
        title: `${dest} Adventure`,
        morning,
        afternoon,
        evening
      });
    }

    // Determine an emoji
    const emojis = {
      paris: '🗼', france: '🗼',
      tokyo: '🗾', japan: '🗾',
      bali: '🌺', indonesia: '🌺',
      rome: '🏛️', italy: '🏛️',
      london: '🎡', uk: '🎡', england: '🎡',
      usa: '🗽', york: '🗽', newyork: '🗽',
      india: '🕌', delhi: '🕌', taj: '🕌',
      egypt: '🐫', giza: '🐫',
      maldives: '🌊',
      dubai: '🐪'
    };
    let emoji = '✈️';
    const lowerDest = dest.toLowerCase();
    Object.keys(emojis).forEach(key => {
      if (lowerDest.includes(key)) {
        emoji = emojis[key];
      }
    });

    const budgetValues = { budget: 950, moderate: 2250, luxury: 5800, ultra: 12000 };
    const cost = budgetValues[budget] || 2500;

    const gradients = [
      'linear-gradient(135deg,#1565C0,#1A73E8)',
      'linear-gradient(135deg,#C62828,#E53935)',
      'linear-gradient(135deg,#2E7D32,#00C853)',
      'linear-gradient(135deg,#4527A0,#7B1FA2)',
      'linear-gradient(135deg,#0277BD,#01579B)',
      'linear-gradient(135deg,#E65100,#F57C00)'
    ];
    const gradient = gradients[Math.floor(Math.random() * gradients.length)];

    const id = dest.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
    const today = new Date();
    const end = new Date();
    end.setDate(today.getDate() + days);
    const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' – ' + end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const newTrip = {
      id,
      title: `${dest} Explorer`,
      destination: dest,
      emoji,
      gradient,
      status: 'upcoming',
      dates: dateStr,
      travelers: document.getElementById('trip-travelers')?.value || '2 Adults',
      duration: `${days} nights`,
      budget: cost,
      daysData
    };

    // Save to centralized state
    App.state.itineraries.push(newTrip);
    App.saveState();

    // Redraw preview panel
    renderPreview(newTrip);

    // Refresh "My Trips" dashboard
    renderItineraries();

    App.showToast(`🎉 ${days}-day ${dest} itinerary generated!`, 'success');
    setTimeout(() => {
      App.showToast('📋 Itinerary saved to My Trips', 'info');
    }, 1500);
  }

  // ── Render Trip Preview on Planner Page ──────────────────────
  function renderPreview(trip) {
    const preview = document.getElementById('itinerary-preview');
    if (!preview) return;
    preview.innerHTML = `
      <div style="width:100%">
        <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:var(--grey-800);margin-bottom:20px;">
          ✨ ${trip.title} Preview (${trip.duration})
        </h3>
      </div>
    `;

    trip.daysData.slice(0, 5).forEach(d => {
      const dayEl = document.createElement('div');
      dayEl.className = 'itin-day';
      dayEl.innerHTML = `
        <div class="itin-day-num">D${d.day}</div>
        <div class="itin-day-content">
          <div class="itin-day-title">Day ${d.day} — ${d.title}</div>
          <div class="itin-activity"><span class="itin-activity-time">08:00</span>${d.morning}</div>
          <div class="itin-activity"><span class="itin-activity-time">13:00</span>${d.afternoon}</div>
          <div class="itin-activity"><span class="itin-activity-time">19:00</span>${d.evening}</div>
        </div>
      `;
      preview.appendChild(dayEl);
    });

    if (trip.daysData.length > 5) {
      const more = document.createElement('p');
      more.style.textAlign = 'center';
      more.style.color = 'var(--grey-400)';
      more.style.fontSize = '0.82rem';
      more.style.marginTop = '12px';
      more.textContent = `+ ${trip.daysData.length - 5} more days generated — view full itinerary in My Trips`;
      preview.appendChild(more);
    }
  }

  // ── Render Trips on Dashboard ────────────────────────────────
  function renderItineraries() {
    const grid = document.querySelector('#page-itineraries .itineraries-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const activeTab = document.querySelector('#page-itineraries .filter-tab.active');
    const filterText = activeTab ? activeTab.textContent.toLowerCase() : 'all';

    App.state.itineraries.forEach(trip => {
      if (filterText.includes('active') && trip.status !== 'active') return;
      if (filterText.includes('upcoming') && trip.status !== 'upcoming') return;
      if (filterText.includes('completed') && trip.status !== 'completed') return;

      const statusLabels = {
        active: '🟢 Active Now',
        upcoming: '🔵 Upcoming',
        completed: '✅ Completed'
      };

      const card = document.createElement('div');
      card.className = 'itin-card';
      card.addEventListener('click', () => openItineraryDetails(trip.id));

      card.innerHTML = `
        <div class="itin-card-img-placeholder" style="background:${trip.gradient};">${trip.emoji}</div>
        <div class="itin-card-body">
          <div class="itin-card-status ${trip.status}">${statusLabels[trip.status] || trip.status}</div>
          <div class="itin-card-title">${trip.title}</div>
          <div class="itin-card-dest">📍 ${trip.destination}</div>
          <div class="itin-card-meta">
            <span>📅 ${trip.dates}</span>
            <span>👥 ${trip.travelers}</span>
            <span>🌙 ${trip.duration}</span>
          </div>
        </div>
        <div class="itin-card-footer">
          <div class="itin-budget">$${trip.budget.toLocaleString()}</div>
          <button class="btn-itin">View Details</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // ── Open Detailed Itinerary Modal ───────────────────────────
  function openItineraryDetails(tripId) {
    const trip = App.state.itineraries.find(t => t.id === tripId);
    if (!trip) return;

    let daysHTML = '';
    trip.daysData.forEach(d => {
      daysHTML += `
        <div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid #f1f5f9;">
          <div style="font-weight:700;font-size:0.95rem;color:var(--blue-500);margin-bottom:8px;">Day ${d.day} — ${d.title}</div>
          <div style="font-size:0.85rem;color:var(--grey-600);margin-bottom:4px;"><strong>🌅 Morning:</strong> ${d.morning}</div>
          <div style="font-size:0.85rem;color:var(--grey-600);margin-bottom:4px;"><strong>🎨 Afternoon:</strong> ${d.afternoon}</div>
          <div style="font-size:0.85rem;color:var(--grey-600);"><strong>🍷 Evening:</strong> ${d.evening}</div>
        </div>
      `;
    });

    const content = `
      <div style="display:flex;gap:16px;align-items:center;background:${trip.gradient};padding:20px;border-radius:12px;color:white;margin-bottom:20px;">
        <div style="font-size:3rem;">${trip.emoji}</div>
        <div>
          <h3 style="font-family:var(--font-display);font-size:1.2rem;font-weight:800;margin-bottom:4px;">${trip.title}</h3>
          <p style="font-size:0.85rem;opacity:0.9;">📍 ${trip.destination} · ${trip.dates}</p>
          <p style="font-size:0.8rem;opacity:0.8;margin-top:2px;">👥 ${trip.travelers} · 🌙 ${trip.duration} · 💰 Budget: $${trip.budget.toLocaleString()}</p>
        </div>
      </div>
      <h4 style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:var(--grey-800);margin-bottom:16px;">📅 Day-by-Day Schedule</h4>
      <div style="max-height:300px;overflow-y:auto;padding-right:8px;">
        ${daysHTML}
      </div>
    `;

    App.openModal(`${trip.emoji} Trip Details`, content);
  }

  // ── Preference Chips ───────────────────────────────────────
  function initPrefChips() {
    document.querySelectorAll('.pref-chip').forEach(chip => {
      chip.addEventListener('click', () => chip.classList.toggle('selected'));
    });
  }

  // ── Suggestion Chips ───────────────────────────────────────
  function renderSuggestions() {
    const container = document.getElementById('chat-suggestions');
    if (!container) return;
    suggestions.slice(0, 4).forEach(s => {
      const chip = document.createElement('button');
      chip.className = 'pref-chip';
      chip.textContent = s;
      chip.addEventListener('click', () => {
        const input = document.getElementById('chat-input');
        if (input) { input.value = s; sendMessage('chat-input', 'chat-messages'); }
      });
      container.appendChild(chip);
    });
  }

  // ── Filter Tabs ────────────────────────────────────────────
  function initFilterTabs() {
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tab.closest('.filter-tabs').querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderItineraries(); // Dynamically refresh dashboard trips when filter changes!
      });
    });

    document.querySelectorAll('.explore-filter').forEach(f => {
      f.addEventListener('click', () => {
        document.querySelectorAll('.explore-filter').forEach(x => x.classList.remove('active'));
        f.classList.add('active');
        
        // Dynamic explore category filtering
        const filterVal = f.textContent.replace(/[^a-zA-Z]/g, '').trim().toLowerCase();
        const singularMap = {
          all: 'all',
          landmarks: 'landmark',
          restaurants: 'restaurant',
          hotels: 'hotel',
          beaches: 'beach',
          nature: 'nature',
          culture: 'culture',
          shopping: 'shopping'
        };
        const categoryToFilter = singularMap[filterVal] || filterVal;
        
        document.querySelectorAll('.explore-card').forEach(card => {
          const cardCat = card.getAttribute('data-category');
          if (categoryToFilter === 'all' || cardCat === categoryToFilter) {
            card.style.display = ''; // restore CSS display state
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ── Init ───────────────────────────────────────────────────
  function init() {
    initPrefChips();
    renderSuggestions();
    initFilterTabs();

    // Bind global render method for App module callback
    window.renderItineraries = renderItineraries;

    // Main chat send
    document.getElementById('btn-send-chat')?.addEventListener('click', () => sendMessage('chat-input', 'chat-messages'));
    document.getElementById('chat-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage('chat-input', 'chat-messages');
    });

    // Floating chat send
    document.getElementById('btn-floating-send')?.addEventListener('click', () => sendMessage('floating-chat-input', 'floating-chat-messages'));
    document.getElementById('floating-chat-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage('floating-chat-input', 'floating-chat-messages');
    });

    // Generate itinerary
    document.getElementById('btn-generate-itinerary')?.addEventListener('click', generateItinerary);
  }

  return { init, addMessage, generateItinerary, renderItineraries, openItineraryDetails };
})();

document.addEventListener('DOMContentLoaded', () => Planner.init());
