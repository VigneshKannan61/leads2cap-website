/* Leads2Cap Interactive Workflow Controller */
document.addEventListener('DOMContentLoaded', () => {
  const DURATIONS = [4000, 10000, 6000, 7000]; // 27s total
  const TOTAL = DURATIONS.reduce((a, b) => a + b, 0);

  document.querySelectorAll('[data-wf-demo]').forEach((root) => {
    const scenarioKey = root.getAttribute('data-workflow-scenario');
    const scenario = scenarioKey && window.LEADS2CAP_WORKFLOW_SCENARIOS && window.LEADS2CAP_WORKFLOW_SCENARIOS[scenarioKey];

    const stepBtns = Array.from(root.querySelectorAll('[data-wf-step]'));
    const panels = Array.from(root.querySelectorAll('[data-wf-panel]'));
    const playBtn = root.querySelector('[data-wf-play]');
    const replayBtn = root.querySelector('[data-wf-replay]');
    const progressEl = root.querySelector('[data-wf-progress]');

    if (!stepBtns.length || !panels.length) return;

    if (scenario) {
      stepBtns.forEach((btn, i) => {
        if (!scenario.steps[i]) return;
        const t = btn.querySelector('.l2c-workflow-step-title');
        const d = btn.querySelector('.l2c-workflow-step-description');
        if (t) t.textContent = scenario.steps[i].title;
        if (d) d.textContent = scenario.steps[i].desc;
      });

      // Hydrate Panel 0 (Incoming Call)
      if (panels[0]) {
        const h3 = panels[0].querySelector('h3');
        const ps = panels[0].querySelectorAll('p');
        if (h3) h3.textContent = scenario.business;
        if (ps[0]) {
          ps[0].textContent = '';
          const strong = document.createElement('strong');
          strong.textContent = scenario.caller;
          ps[0].appendChild(strong);
          ps[0].appendChild(document.createTextNode(` \u00B7 ${scenario.phone}`));
        }
      }

      // Hydrate Panel 1 (Chat)
      if (panels[1] && scenario.chat) {
        const chatWrap = panels[1].querySelector('.l2c-chat');
        if (chatWrap) {
          chatWrap.textContent = '';
          scenario.chat.forEach((msg) => {
            const b = document.createElement('div');
            b.className = 'l2c-bubble';
            const st = document.createElement('strong');
            st.textContent = msg.speaker;
            b.appendChild(st);
            b.appendChild(document.createTextNode(msg.text));
            chatWrap.appendChild(b);
          });
        }
      }

      // Hydrate Panel 2 (Inquiry Saved)
      if (panels[2] && scenario.fields) {
        const badge = panels[2].querySelector('.l2c-badge-pending');
        if (badge) badge.textContent = scenario.inquiryBadge;
        const dl = panels[2].querySelector('.l2c-dl');
        if (dl) {
          dl.textContent = '';
          scenario.fields.forEach((f) => {
            const item = document.createElement('div');
            item.className = 'l2c-dl-item';
            const dt = document.createElement('dt');
            dt.textContent = f.label;
            const dd = document.createElement('dd');
            dd.textContent = f.value;
            item.appendChild(dt);
            item.appendChild(dd);
            dl.appendChild(item);
          });
        }
      }

      // Hydrate Panel 3 (Outcomes)
      if (panels[3] && scenario.outcomes) {
        const ul = panels[3].querySelector('.l2c-outcome-list');
        if (ul) {
          ul.textContent = '';
          scenario.outcomes.forEach((o) => {
            const li = document.createElement('li');
            const s1 = document.createElement('span');
            s1.textContent = o.text;
            li.appendChild(s1);
            if (o.badge) {
              const b = document.createElement('span');
              b.className = 'l2c-badge-pending';
              b.textContent = o.badge;
              li.appendChild(b);
            } else {
              const chk = document.createElement('span');
              chk.style.color = '#C5A059';
              chk.textContent = '\u2713';
              li.appendChild(chk);
            }
            ul.appendChild(li);
          });
        }
      }
    }

    let current = 0;
    let isPlaying = false;
    let manualPaused = false;
    let hasAutoStarted = false;
    let completed = false;
    let rafId = null;
    let stepStart = 0;
    let elapsedInStep = 0;

    const showStep = (idx) => {
      current = idx;
      stepBtns.forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((p, i) => {
        p.classList.toggle('is-active', i === idx);
      });
    };

    const updateProgress = (pct) => {
      if (progressEl) progressEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };

    const setPlayLabel = () => {
      if (!playBtn) return;
      playBtn.textContent = isPlaying ? 'Pause' : 'Play';
      playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now) => {
      if (!isPlaying) return;
      elapsedInStep = now - stepStart;
      const stepDur = DURATIONS[current];
      const prior = DURATIONS.slice(0, current).reduce((a, b) => a + b, 0);
      updateProgress(((prior + Math.min(elapsedInStep, stepDur)) / TOTAL) * 100);

      if (elapsedInStep >= stepDur) {
        if (current < stepBtns.length - 1) {
          showStep(current + 1);
          stepStart = now;
          elapsedInStep = 0;
        } else {
          isPlaying = false;
          completed = true;
          setPlayLabel();
          updateProgress(100);
          stopLoop();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const startPlay = () => {
      if (completed) {
        completed = false;
        elapsedInStep = 0;
        showStep(0);
      }
      isPlaying = true;
      manualPaused = false;
      setPlayLabel();
      stepStart = performance.now() - elapsedInStep;
      stopLoop();
      rafId = requestAnimationFrame(tick);
    };

    const pausePlay = (isManual) => {
      isPlaying = false;
      if (isManual) manualPaused = true;
      setPlayLabel();
      stopLoop();
    };

    // 1. Attach manual listeners FIRST
    stepBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        pausePlay(true);
        completed = false;
        elapsedInStep = 0;
        showStep(idx);
        const prior = DURATIONS.slice(0, idx + 1).reduce((a, b) => a + b, 0);
        updateProgress((prior / TOTAL) * 100);
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (isPlaying) pausePlay(true);
        else startPlay();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        completed = false;
        elapsedInStep = 0;
        showStep(0);
        updateProgress(0);
        startPlay();
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isPlaying) {
        pausePlay(false);
      }
    });

    // 2. Viewport auto-start & pause
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!hasAutoStarted && !manualPaused) {
                hasAutoStarted = true;
                startPlay();
              }
            } else if (isPlaying) {
              pausePlay(false);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(root);
    }

    showStep(0);
    setPlayLabel();
  });
});
