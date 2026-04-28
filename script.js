// Good Thoughts — Terminal Typing Effect

(async function () {
  const thoughtEl = document.getElementById('thought-text');
  const cursorEl = document.getElementById('cursor');
  const dateEl = document.getElementById('thought-date');
  const promptEl = document.querySelector('.prompt');

  // ASCII cat faces — rotates with each thought
  const faces = [
    '(=^.^=)',
    '(=^-^=)',
    '(=^o^=)',
    '(=^w^=)',
    '(=^·^=)',
    '(=^ω^=)',
  ];

  function randomFace() {
    return faces[Math.floor(Math.random() * faces.length)];
  }

  // Load thoughts
  let thoughts = [];
  try {
    const res = await fetch('thoughts.json');
    thoughts = await res.json();
  } catch (e) {
    thoughtEl.textContent = 'Error loading thoughts...';
    return;
  }

  if (thoughts.length === 0) {
    thoughtEl.textContent = 'No thoughts yet...';
    return;
  }

  // Pick a random thought
  const thought = thoughts[Math.floor(Math.random() * thoughts.length)];

  // Typing effect
  const text = thought.text;
  const speed = 35; // ms per character
  let i = 0;

  function typeNext() {
    if (i < text.length) {
      // Handle emoji (multi-byte characters)
      const char = text[i];
      thoughtEl.textContent += char;
      i++;

      // Vary speed slightly for natural feel
      const variance = Math.random() * 30 - 15;
      // Pause longer on punctuation
      const delay = ['.', ',', '—', ':'].includes(char)
        ? speed * 4
        : speed + variance;

      setTimeout(typeNext, delay);
    } else {
      // Typing complete — show date
      dateEl.textContent = `// ${thought.date}`;
      dateEl.classList.add('visible');

      // After a pause, cycle to next thought
      setTimeout(() => {
        fadeOutAndNext();
      }, 8000);
    }
  }

  function fadeOutAndNext() {
    // Clear and type a new thought
    thoughtEl.style.opacity = '0';
    dateEl.classList.remove('visible');

    setTimeout(() => {
      thoughtEl.textContent = '';
      thoughtEl.style.opacity = '1';

      // New face for new thought
      promptEl.textContent = `${randomFace()} cait:~$`;

      // Pick a different thought
      const nextThought = thoughts[Math.floor(Math.random() * thoughts.length)];
      typeThought(nextThought);
    }, 600);
  }

  function typeThought(t) {
    const text = t.text;
    let idx = 0;

    function typeChar() {
      if (idx < text.length) {
        thoughtEl.textContent += text[idx];
        idx++;

        const variance = Math.random() * 30 - 15;
        const delay = ['.', ',', '—', ':'].includes(text[idx - 1])
          ? speed * 4
          : speed + variance;

        setTimeout(typeChar, delay);
      } else {
        dateEl.textContent = `// ${t.date}`;
        dateEl.classList.add('visible');

        setTimeout(() => {
          fadeOutAndNext();
        }, 8000);
      }
    }

    typeChar();
  }

  // Start typing the first thought
  typeNext();
})();
