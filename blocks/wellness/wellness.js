const RITUALS = {
  intention: {
    eyebrow: 'Grounding Flow · 2 minutes',
    title: 'Begin with Intention',
    intro: 'A grounding ritual to help you start the day with steadiness.',
    meta: ['Morning / before activity', 'No equipment needed'],
    closing: 'Carry the intention with you. Return to it whenever the day feels crowded.',
    steps: [
      ['Take your seat', 'Sit comfortably with both feet on the floor. Let your hands rest naturally.'],
      ['Look outward', 'Notice the light, shapes and movement around you.'],
      ['Arrive in your body', 'Take three slow breaths. With each exhale, let your shoulders soften.'],
      ['Choose your pace', 'Ask yourself: What pace do I want to carry into today? Steady. Open. Focused. Light.'],
    ],
  },
  rebalance: {
    eyebrow: 'Midday Rebalance · 3 minutes',
    title: 'Reset Your System',
    intro: 'A simple pause to help you return to yourself in the middle of the day.',
    meta: ['Midday / between tasks', 'Best when tired or scattered'],
    closing: 'A reset does not need to be long. It only needs to create space.',
    steps: [
      ['Pause the input', 'Step away from your screen, phone or conversation.'],
      ['Release the face', 'Soften your jaw. Let your brow relax. Notice the space between your breaths.'],
      ['Breathe in counts', 'Inhale for four counts. Exhale for six counts. Repeat for one minute.'],
      ['Choose what returns with you', 'Ask yourself: What needs my attention now, and what can wait?'],
    ],
  },
  transition: {
    eyebrow: 'Transition Home · 3 minutes',
    title: 'Leave the Day Outside',
    intro: 'A transition ritual to help your room feel like your own again.',
    meta: ['After meetings / sightseeing / travel', 'Use when returning to your room'],
    closing: 'You are no longer in transit. You have arrived.',
    steps: [
      ['Cross the threshold slowly', 'As you enter the room, pause before unpacking or switching tasks.'],
      ['Put something down', 'Place your bag, jacket, room key or shoes aside. Let it mark the end of the outside day.'],
      ['Refresh your hands', 'Use water as a simple reset. Notice the temperature and texture.'],
      ['Change one element', 'Dim a light, open the curtain, play soft music or prepare a drink.'],
    ],
  },
  unwind: {
    eyebrow: 'Evening Unwind · 5 minutes',
    title: 'Downshift into Rest',
    intro: 'A quiet ritual to help the evening soften.',
    meta: ['Evening / before sleep', 'Best when still mentally active'],
    closing: 'Rest does not begin when everything is done. It begins when you allow the day to end.',
    steps: [
      ['Lower the room\'s energy', 'Dim the lights. Put your phone away or place it face down.'],
      ['Warm the body', 'Take a warm shower, soak your feet, or place a warm towel on your hands or neck.'],
      ['Slow the breath', 'Breathe gently. Exhale as though fogging a mirror, but with your mouth closed.'],
      ['Scan and soften', 'Move your attention from forehead to jaw, shoulders, chest, stomach, legs and feet.'],
    ],
  },
  family: {
    eyebrow: 'Family · 3 minutes',
    title: 'A Shared Moment of Calm',
    intro: 'A family ritual built in small moments, repeated often.',
    meta: ['Family / shared transitions', 'After outings / before meals / bedtime'],
    closing: 'A family rhythm is built in small moments, repeated often.',
    steps: [
      ['Gather in one place', 'Sit or stand together. No perfect stillness needed.'],
      ['Take three family breaths', 'Breathe in together. Breathe out slowly together. Repeat three times.'],
      ['Name the mood of the room', 'Each person shares one word for how they feel. No fixing or explaining needed.'],
      ['Choose the next tone', 'Ask: How do we want the next part of the day to feel? Quiet. Fun. Slow. Cosy. Kind.'],
    ],
  },
};

const RITUAL_CARDS = [
  { key: 'intention', number: '01', name: 'Begin with Intention', subtitle: 'Grounding Flow', purpose: 'A short ritual to begin with clarity, calm and direction.', time: '2 minutes', when: 'Morning / before activity' },
  { key: 'rebalance', number: '02', name: 'Reset Your System', subtitle: 'Midday Rebalance', purpose: 'A quick reset to clear mental space without needing a full break.', time: '3 minutes', when: 'Midday / between tasks' },
  { key: 'transition', number: '03', name: 'Leave the Day Outside', subtitle: 'Transition Home', purpose: 'A ritual to shift from the outside world into your own space.', time: '3 minutes', when: 'After returning' },
  { key: 'unwind', number: '04', name: 'Downshift into Rest', subtitle: 'Evening Unwind', purpose: 'A calming ritual to help the body and mind move into rest.', time: '5 minutes', when: 'Evening / before sleep' },
  { key: 'family', number: '05', name: 'A Shared Moment of Calm', subtitle: 'Family', purpose: 'A gentle ritual to help everyone pause and settle together.', time: '3 minutes', when: 'Family / shared transitions' },
];

function buildHero() {
  return `
    <section class="hero" id="top">
      <div class="hero-left">
        <span class="eyebrow">A Frasers Hospitality Programme</span>
        <h1 class="hero-headline">Small rituals.<br><em>Meaningful</em><br>stays.</h1>
        <p class="hero-body">The Wellness Edit is Frasers Hospitality's curated approach to everyday wellbeing — specially designed with our wellness expert to help you restore balance, build simple rituals and feel more at home while away.</p>
        <div class="hero-actions">
          <a href="#what" class="hero-cta">Discover the programme →</a>
          <a href="#rituals" class="hero-secondary">Start a micro ritual</a>
        </div>
      </div>
      <div class="hero-right">
        <div class="hero-visual">
          <div class="hero-ornament">
            <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="130" cy="130" r="129" stroke="rgba(140,123,107,0.2)" stroke-width="1"/>
              <circle cx="130" cy="130" r="100" stroke="rgba(140,123,107,0.12)" stroke-width="1"/>
              <circle cx="130" cy="130" r="72" stroke="rgba(140,123,107,0.15)" stroke-width="1"/>
              <circle cx="130" cy="130" r="8" fill="rgba(196,168,130,0.5)"/>
              <line x1="130" y1="1" x2="130" y2="259" stroke="rgba(140,123,107,0.1)" stroke-width="1"/>
              <line x1="1" y1="130" x2="259" y2="130" stroke="rgba(140,123,107,0.1)" stroke-width="1"/>
              <line x1="38.5" y1="38.5" x2="221.5" y2="221.5" stroke="rgba(140,123,107,0.07)" stroke-width="1"/>
              <line x1="221.5" y1="38.5" x2="38.5" y2="221.5" stroke="rgba(140,123,107,0.07)" stroke-width="1"/>
              <path d="M130 58 C 158 88, 202 88, 202 130 C 202 172, 158 172, 130 202 C 102 172, 58 172, 58 130 C 58 88, 102 88, 130 58Z" stroke="rgba(196,168,130,0.3)" stroke-width="1" fill="none"/>
            </svg>
          </div>
        </div>
        <span class="hero-tag">Reset · Rebalance · Rest</span>
      </div>
    </section>`;
}

function buildIntro() {
  return `
    <section class="intro fade-in" id="explore">
      <span class="intro-rule" aria-hidden="true"></span>
      <p class="intro-text">Wellbeing, designed for daily living.</p>
      <p class="intro-sub">The Wellness Edit brings together simple, guided wellbeing experiences that can be practised in-room, around the property or as part of your daily routine.</p>
    </section>`;
}

function buildWhatItIs() {
  return `
    <section class="panel sand fade-in" id="what">
      <div class="panel-grid">
        <div class="panel-label">What it is</div>
        <div class="panel-content">
          <h2>Short, practical rituals for the moments that shape your day.</h2>
          <p>Whether you want to reset after a flight, focus before a meeting or unwind at the end of the day, each ritual is designed to be simple, guided and easy to follow.</p>
          <div class="programme-cards">
            <div class="programme-card"><span>01</span><h3>In-room micro rituals</h3><p>Guided practices that help you reset, rebalance and prepare for rest.</p></div>
            <div class="programme-card"><span>02</span><h3>Curated amenities</h3><p>Selected touchpoints that support restoration, sleep and daily recovery.</p></div>
            <div class="programme-card"><span>03</span><h3>Sleep practices</h3><p>Simple ways to slow down, settle the body and support better rest.</p></div>
            <div class="programme-card"><span>04</span><h3>Nutrition</h3><p>Considered options that support balance and wellbeing during the stay.</p></div>
            <div class="programme-card"><span>05</span><h3>Experiences</h3><p>Property and neighbourhood moments that help you feel restored and connected.</p></div>
          </div>
        </div>
      </div>
    </section>`;
}

function buildHowItWorks() {
  return `
    <section class="panel fade-in" id="how">
      <div class="panel-grid">
        <div class="panel-label">How it works</div>
        <div class="panel-content">
          <h2>Simple to begin. Easy to return to.</h2>
          <div class="principles">
            <div class="principle"><h3>Simple and repeatable</h3><p>Short practices designed to fit naturally into the day, not interrupt it.</p></div>
            <div class="principle"><h3>Built for long stays</h3><p>Wellbeing that supports routines, recovery and daily living away from home.</p></div>
            <div class="principle"><h3>Guided by expertise</h3><p>Developed with specialist input and expressed through each brand experience.</p></div>
          </div>
        </div>
      </div>
    </section>`;
}

function buildRitualCards() {
  return RITUAL_CARDS.map(({ key, number, name, subtitle, purpose, time, when }, i) => `
    <button class="ritual-card${i === 0 ? ' active' : ''}" data-ritual="${key}" aria-pressed="${i === 0}">
      <div class="ritual-number">${number}</div>
      <div class="ritual-name">${name}</div>
      <div class="ritual-subtitle">${subtitle}</div>
      <div class="ritual-purpose">${purpose}</div>
      <div class="ritual-meta">
        <span>${time}</span>
        <span>${when}</span>
      </div>
      <span class="begin-link" aria-hidden="true">Begin ritual →</span>
    </button>`).join('');
}

function buildRitualLibrary() {
  return `
    <section class="panel dark fade-in" id="rituals">
      <div class="ritual-header">
        <div class="panel-label">Micro ritual library</div>
        <div>
          <h2 class="panel-heading">Choose what you need in this moment.</h2>
          <p class="panel-copy">Each micro ritual is short, self-guided and designed for the rhythm of your stay. Select a card to begin, then follow the simple steps below.</p>
        </div>
      </div>
      <div class="ritual-grid" aria-label="Micro ritual library" role="group">
        ${buildRitualCards()}
      </div>
    </section>`;
}

function buildRitualDetail() {
  return `
    <section class="panel ritual-detail-panel fade-in" id="begin-ritual">
      <div class="panel-grid">
        <div class="panel-label">Begin a micro ritual</div>
        <article class="ritual-detail-card" aria-live="polite">
          <div class="detail-eyebrow"></div>
          <h2 class="detail-title"></h2>
          <p class="detail-intro"></p>
          <div class="detail-meta"></div>
          <div class="ritual-steps"></div>
          <p class="closing-line"></p>
        </article>
      </div>
    </section>`;
}

function buildInRoom() {
  return `
    <section class="panel fade-in" id="inroom">
      <div class="panel-grid">
        <div class="panel-label">Your in-room wellness edit</div>
        <div class="panel-content">
          <h2>Curated to support your practice.</h2>
          <p>Selected rooms may include wellness touchpoints to support your practice during the stay.</p>
          <div class="amenity-cards">
            <div class="amenity-card">
              <div class="amenity-card-icon" aria-hidden="true"></div>
              <h3>Ritual Cards</h3>
              <p>Step-by-step guidance for simple daily practices.</p>
            </div>
            <div class="amenity-card">
              <div class="amenity-card-icon" aria-hidden="true"></div>
              <h3>Wellness Amenities</h3>
              <p>Curated products to support reset, restoration and sleep.</p>
            </div>
            <div class="amenity-card">
              <div class="amenity-card-icon" aria-hidden="true"></div>
              <h3>QR Access</h3>
              <p>Scan to access guided rituals, seasonal content and journal prompts.</p>
            </div>
          </div>
          <p class="amenity-note">Availability of in-room amenities may vary by property and brand. Please speak with the property team for details.</p>
        </div>
      </div>
    </section>`;
}

function buildProperty() {
  return `
    <section class="panel sand fade-in" id="property">
      <div class="panel-grid">
        <div class="panel-label">Wellness around the property</div>
        <div class="panel-content">
          <h2>Wellness that continues beyond the room.</h2>
          <p>Depending on the property, The Wellness Edit may be expressed through sleep support, nourishing options, fitness or wellness classes, and local experiences designed to help you feel restored and connected.</p>
          <div class="property-grid">
            <div class="property-card"><h3>Pillow menu</h3><p>Supportive sleep options to help you rest more comfortably.</p></div>
            <div class="property-card"><h3>Wellness classes</h3><p>Fitness or wellbeing sessions available at selected properties.</p></div>
            <div class="property-card"><h3>Nourishing options</h3><p>Dining choices that support balance during the stay.</p></div>
            <div class="property-card"><h3>Neighbourhood walks</h3><p>Local discovery moments to help you feel more connected.</p></div>
            <div class="property-card"><h3>Recovery spaces</h3><p>Quiet spaces or facilities designed for rest and restoration.</p></div>
          </div>
        </div>
      </div>
    </section>`;
}

function buildFooterCta() {
  return `
    <section class="footer-cta" id="continue">
      <p class="footer-cta-eyebrow">Continue your practice</p>
      <h2>Small rituals.<br>Meaningful stays.</h2>
      <p>The Wellness Edit is available to Frasers Hospitality guests. Fraser World members may receive access to expanded content, seasonal editions and selected property wellness experiences.</p>
      <a href="#" class="footer-btn">Join Fraser World</a>
    </section>`;
}

function renderRitual(block, key) {
  const ritual = RITUALS[key];
  if (!ritual) return;

  block.querySelector('.detail-eyebrow').textContent = ritual.eyebrow;
  block.querySelector('.detail-title').textContent = ritual.title;
  block.querySelector('.detail-intro').textContent = ritual.intro;
  block.querySelector('.closing-line').textContent = ritual.closing;

  block.querySelector('.detail-meta').innerHTML = ritual.meta
    .map((item) => `<span>${item}</span>`)
    .join('');

  block.querySelector('.ritual-steps').innerHTML = ritual.steps
    .map((step, index) => `
      <div class="ritual-step">
        <div class="ritual-step-number">${String(index + 1).padStart(2, '0')}</div>
        <div>
          <h4>${step[0]}</h4>
          <p>${step[1]}</p>
        </div>
      </div>`)
    .join('');
}

/**
 * loads and decorates the wellness block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  block.innerHTML = [
    buildHero(),
    buildIntro(),
    buildWhatItIs(),
    buildHowItWorks(),
    buildRitualLibrary(),
    buildRitualDetail(),
    buildInRoom(),
    buildProperty(),
    buildFooterCta(),
  ].join('');

  renderRitual(block, 'intention');

  block.querySelectorAll('.ritual-card').forEach((card) => {
    card.addEventListener('click', () => {
      block.querySelectorAll('.ritual-card').forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });

      card.classList.add('active');
      card.setAttribute('aria-pressed', 'true');

      renderRitual(block, card.dataset.ritual);

      block.querySelector('#begin-ritual').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
  );

  block.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
}
