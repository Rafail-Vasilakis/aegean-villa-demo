(() => {
  const VILLAS = {
    suite: { label: 'Sea-View Junior Suite', nightly: 340 },
    pool: { label: 'Private Pool Villa', nightly: 620 },
    caldera: { label: 'Caldera Cliff Villa', nightly: 980 }
  };

  const FAQ = {
    en: {
      transfer: {
        short: 'Private airport / port transfer?',
        q: 'Do you arrange private transfers from the airport or port?',
        a: 'Yes. We track your flight or ferry arrival live and send a private driver holding your name card directly to your villa. Direct bookings of 4+ nights include a complimentary one-way transfer.',
        meta: 'Direct perk highlighted automatically before guest checks Booking.com'
      },
      pool: {
        short: 'Heated pool & sea view?',
        q: 'Is the private infinity pool heated in May or October?',
        a: 'Yes. Our private pools are heated up to 28°C on request from April through October, with unobstructed sea views and complete sunset privacy.',
        meta: 'Answers comfort objections instantly — no overnight email wait'
      },
      cancel: {
        short: 'Cancellation & deposit terms?',
        q: 'What is the cancellation policy for direct bookings?',
        a: 'Direct reservations enjoy flexible cancellation up to 14 days before arrival with no hidden broker fees. Only a 30% deposit secures your exact suite dates.',
        meta: 'Clear trust signals reduce booking hesitation on high-ticket stays'
      },
      late: {
        short: 'Late flight at 23:15?',
        q: 'Our flight lands at 23:15. Can we still check in smoothly?',
        a: 'Of course. Our driver meets you at arrivals and your digital welcome pass grants effortless late check-in with chilled local wine and water waiting inside.',
        meta: 'Eliminates late-night US/UK booking drop-offs'
      },
      boat: {
        short: 'Catamaran & dining concierge?',
        q: 'Can you organize a private sunset catamaran or dinner?',
        a: 'Yes. We reserve vetted local captains and cliffside tables before you arrive. Just share your preferred date and group size and we send confirmation straight to WhatsApp.',
        meta: 'Captures high-margin guest upsells before arrival'
      }
    },
    el: {
      transfer: {
        short: 'Ιδιωτική μεταφορά από λιμάνι;',
        q: 'Παρέχετε ιδιωτική μεταφορά από το αεροδρόμιο ή το λιμάνι;',
        a: 'Ναι. Παρακολουθούμε ζωντανά την πτήση ή το πλοίο σας και ο οδηγός μας σας περιμένει στην άφιξη. Στις απευθείας κρατήσεις 4+ διανυκτερεύσεων περιλαμβάνεται δωρεάν μεταφορά.',
        meta: 'Δυνατό κίνητρο απευθείας κράτησης χωρίς προμήθεια OTA'
      },
      pool: {
        short: 'Θερμαινόμενη πισίνα & θέα;',
        q: 'Είναι η ιδιωτική πισίνα θερμαινόμενη τον Μάιο ή Οκτώβριο;',
        a: 'Ναι, οι ιδιωτικές πισίνες θερμαίνονται έως τους 28°C κατόπιν αιτήματος από Απρίλιο έως Οκτώβριο, με ανεμπόδιστη θέα θάλασσα και απόλυτη ιδιωτικότητα.',
        meta: 'Απαντάει αμέσως τις βραδινές ώρες χωρίς αναμονή για email'
      },
      cancel: {
        short: 'Πολιτική ακύρωσης;',
        q: 'Ποια είναι η πολιτική ακύρωσης για απευθείας κράτηση;',
        a: 'Προσφέρουμε ευέλικτη ακύρωση έως 14 ημέρες πριν την άφιξη χωρίς κρυφές χρεώσεις μεσαζόντων. Μόνο 30% προκαταβολή δεσμεύει τις ημερομηνίες σας.',
        meta: 'Εμπιστοσύνη που κλείνει κρατήσεις υψηλής αξίας απευθείας'
      },
      late: {
        short: 'Άφιξη στις 23:15;',
        q: 'Φτάνουμε στις 23:15. Μπορούμε να κάνουμε άνετο check-in;',
        a: 'Φυσικά. Ο οδηγός μας σας παραλαμβάνει από την άφιξη και το ψηφιακό check-in σας επιτρέπει άμεση είσοδο στη βίλα, με δροσερό νερό και κρασί να σας περιμένουν.',
        meta: 'Κρατάει ζωντανά τα αιτήματα εκτός ωραρίου ρεσεψιόν'
      },
      boat: {
        short: 'Εκδρομή με σκάφος;',
        q: 'Μπορείτε να οργανώσετε ιδιωτικό καταμαράν ή εστιατόριο;',
        a: 'Ναι. Κλείνουμε επιλεγμένους καπετάνιους και τραπέζια πριν καν φτάσετε. Πείτε μας ημερομηνία και άτομα και σας στέλνουμε επιβεβαίωση στο WhatsApp.',
        meta: 'Αυξάνει τα έσοδα ανά επισκέπτη πριν την άφιξη'
      }
    },
    fr: {
      transfer: {
        short: 'Transfert privé aéroport ?',
        q: 'Proposez-vous un transfert privé depuis le port ou l’aéroport ?',
        a: 'Oui. Nous suivons votre vol ou ferry en direct et un chauffeur privé vous accueille à l’arrivée. Pour tout séjour direct de 4 nuits et plus, un transfert est offert.',
        meta: 'Avantage exclusif de réservation directe sans commission'
      },
      pool: {
        short: 'Piscine chauffée & vue mer ?',
        q: 'La piscine privée est-elle chauffée en mai ou octobre ?',
        a: 'Oui, la piscine privée peut être chauffée jusqu’à 28°C sur demande d’avril à octobre, avec vue panoramique sur la mer Égée et intimité totale.',
        meta: 'Réponse instantanée même tard le soir'
      },
      cancel: {
        short: 'Conditions d’annulation ?',
        q: 'Quelles sont les conditions d’annulation en direct ?',
        a: 'Les réservations directes bénéficient d’une annulation flexible jusqu’à 14 jours avant l’arrivée sans frais d’intermédiaire. Un acompte de 30 % confirme votre villa.',
        meta: 'Rassure immédiatement les voyageurs internationaux'
      },
      late: {
        short: 'Arrivée tardive 23h15 ?',
        q: 'Notre vol arrive à 23h15, l’enregistrement est-il possible ?',
        a: 'Bien sûr. Notre chauffeur vous attend à l’arrivée et votre pass digital permet une entrée fluide dans la villa, avec eau fraîche et vin local préparés.',
        meta: 'Zéro demande perdue hors horaires de réception'
      },
      boat: {
        short: 'Croisière catamaran ?',
        q: 'Pouvez-vous organiser une sortie privée en catamaran ?',
        a: 'Oui. Nous réservons des skippers locaux de confiance et vos restaurants avant votre séjour. Indiquez la date souhaitée pour confirmation sur WhatsApp.',
        meta: 'Génère des ventes additionnelles avant l’arrivée'
      }
    }
  };

  let lang = 'en';
  let activeTopic = 'transfer';

  const villaEl = document.getElementById('villa-type');
  const nightsEl = document.getElementById('nights');
  const guestsEl = document.getElementById('guests');
  const islandEl = document.getElementById('property-island');
  const transferEl = document.getElementById('include-transfer');

  const directTotalEl = document.getElementById('direct-total');
  const directNoteEl = document.getElementById('direct-note');
  const otaSavedEl = document.getElementById('ota-saved');
  const perkSummaryEl = document.getElementById('perk-summary');
  const directBtn = document.getElementById('direct-request-btn');
  const roiOneEl = document.getElementById('roi-one-booking');
  const roiOneSubEl = document.getElementById('roi-one-sub');
  const roiSeasonEl = document.getElementById('roi-season');

  const fmtEur = (n) => `€${Math.round(n).toLocaleString('en-US')}`;

  function updateQuote() {
    const villa = VILLAS[villaEl.value] || VILLAS.pool;
    const nights = Math.max(1, Math.min(21, parseInt(nightsEl.value || '5', 10) || 5));
    const guests = Math.max(1, Math.min(8, parseInt(guestsEl.value || '2', 10) || 2));
    const island = islandEl.value || 'Santorini (Imerovigli / Fira)';
    const includeTransfer = Boolean(transferEl && transferEl.checked);

    const total = villa.nightly * nights;
    const saved = Math.round(total * 0.17);
    const seasonSaved = saved * 20;

    directTotalEl.textContent = fmtEur(total);
    directNoteEl.textContent = `${villa.label} · ${nights} night${nights > 1 ? 's' : ''}, ${guests} guest${guests > 1 ? 's' : ''}`;
    otaSavedEl.textContent = `Saves ${fmtEur(saved)} OTA fee`;
    perkSummaryEl.textContent = includeTransfer
      ? 'Direct perk: Free port/airport transfer + best-rate lock'
      : 'Direct perk: Best-rate lock + priority early check-in';

    roiOneEl.textContent = fmtEur(saved);
    roiOneSubEl.textContent = `${nights} night${nights > 1 ? 's' : ''} at ${fmtEur(villa.nightly)}/night (17% OTA fee)`;
    roiSeasonEl.textContent = fmtEur(seasonSaved);

    const msg = encodeURIComponent(
      `Direct Villa Inquiry: ${villa.label} in ${island} for ${nights} nights (${guests} guests). Estimated direct total: ${fmtEur(total)}. Transfer perk: ${includeTransfer ? 'Yes' : 'No'}.`
    );
    directBtn.href = `mailto:vasilakisrafail@gmail.com?subject=${encodeURIComponent('Aegean Villa Direct Demo Inquiry')}&body=${msg}`;
  }

  function renderFaq() {
    const data = FAQ[lang] || FAQ.en;
    const item = data[activeTopic] || data.transfer;

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });
    document.querySelectorAll('.prompt-btn[data-topic]').forEach((btn) => {
      const t = btn.dataset.topic;
      btn.textContent = (data[t] && data[t].short) || '';
      btn.setAttribute('aria-pressed', t === activeTopic ? 'true' : 'false');
    });

    document.getElementById('guest-bubble').textContent = item.q;
    document.getElementById('ai-bubble').textContent = item.a;
    document.getElementById('ai-meta').textContent = item.meta;

    const handoff = document.getElementById('wa-handoff-link');
    if (handoff) {
      handoff.href = `mailto:vasilakisrafail@gmail.com?subject=${encodeURIComponent('Villa AI Concierge Handoff Demo')}&body=${encodeURIComponent(`Guest asked (${lang.toUpperCase()}): ${item.q}`)}`;
    }
  }

  function replyToCustomQuestion(raw) {
    const q = raw.toLowerCase();
    const guestEl = document.getElementById('guest-bubble');
    const aiEl = document.getElementById('ai-bubble');
    const metaEl = document.getElementById('ai-meta');

    let topic = null;
    if (/transfer|airport|port|ferry|driver|taxi|μεταφορ|λιμαν|αεροδρομ|πλοι/.test(q)) topic = 'transfer';
    else if (/pool|heat|view|sunset|πισιν|θερμ|θεα|piscine/.test(q)) topic = 'pool';
    else if (/cancel|refund|deposit|pay|ακυρ|προκαταβ|annul/.test(q)) topic = 'cancel';
    else if (/late|night|check.?in|22|23|αργ|tard/.test(q)) topic = 'late';
    else if (/boat|yacht|catamaran|dinner|restaurant|σκαφ|καταμαραν|croisi/.test(q)) topic = 'boat';

    guestEl.textContent = raw;
    if (topic) {
      activeTopic = topic;
      const item = FAQ[lang][topic];
      aiEl.textContent = item.a;
      metaEl.textContent = `Instant match (${lang.toUpperCase()}) · Ready to hand off to WhatsApp`;
      document.querySelectorAll('.prompt-btn[data-topic]').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.topic === topic ? 'true' : 'false');
      });
    } else if (/breakfast|food|πρωιν|petit/.test(q)) {
      aiEl.textContent = lang === 'el'
        ? 'Σερβίρεται καθημερινά α λα καρτ πρωινό με τοπικά προϊόντα στη βεράντα σας από 08:00 έως 11:00. Δωρεάν στις απευθείας κρατήσεις.'
        : lang === 'fr'
          ? 'Un petit-déjeuner à la carte avec des produits locaux est servi sur votre terrasse de 8h00 à 11h00, inclus pour toute réservation directe.'
          : 'A la carte breakfast with local island produce is served privately on your terrace from 08:00 to 11:00 — included on direct reservations.';
      metaEl.textContent = 'Custom demo answer · In production this reads your exact property guide';
    } else if (/park|car|auto|παρκ|αυτοκιν/.test(q)) {
      aiEl.textContent = lang === 'el'
        ? 'Υπάρχει δωρεάν ιδιωτικό parking στον χώρο μας, και μπορούμε να κανονίσουμε ενοικίαση αυτοκινήτου με παράδοση κατευθείαν στη βίλα.'
        : lang === 'fr'
          ? 'Un parking privé gratuit est disponible sur place, et nous pouvons livrer une voiture de location directement devant votre villa.'
          : 'Complimentary private parking is available on site, and we can arrange direct car delivery right to the villa gate before you arrive.';
      metaEl.textContent = 'Custom demo answer · Upsell opportunity forwarded to reception';
    } else {
      aiEl.textContent = lang === 'el'
        ? 'Πολύ καλή ερώτηση! Στο live σύστημα ο AI βοηθός εκπαιδεύεται στα δικά σας PDF/τιμές/πολιτικές ώστε να απαντάει ακριβώς — ή να στέλνει το αίτημα κατευθείαν στο WhatsApp της ρεσεψιόν.'
        : lang === 'fr'
          ? 'Excellente question ! En production, l’assistant est entraîné sur vos fiches villa, tarifs et règles afin de répondre avec précision ou transmettre directement sur WhatsApp.'
          : 'Great question. In the live version, this concierge is trained on your exact villa specs, seasonal rates, and policies — answering immediately or routing the guest straight to your WhatsApp.';
      metaEl.textContent = 'Fallback handoff · Never invents unverified prices or promises';
    }
  }

  [villaEl, nightsEl, guestsEl, islandEl, transferEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', updateQuote);
    el.addEventListener('change', updateQuote);
  });

  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang || 'en';
      renderFaq();
    });
  });

  document.querySelectorAll('.prompt-btn[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTopic = btn.dataset.topic || 'transfer';
      renderFaq();
    });
  });

  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      replyToCustomQuestion(val);
      chatInput.value = '';
    });
  }

  const preForm = document.getElementById('prearrival-form');
  if (preForm) {
    preForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guest-name').value.trim() || 'Claire & Thomas Bennett';
      const arr = document.getElementById('arrival-info').value.trim() || 'BA 680 · 21:40';
      const pref = document.getElementById('arrival-pref').value;
      document.getElementById('pass-title').textContent = `Arrival pass ready for ${name}`;
      document.getElementById('pass-body').textContent = `Ref: ${arr} · Requested: ${pref}. Sent directly to reception WhatsApp (demo preview).`;
    });
  }

  updateQuote();
  renderFaq();
})();
