/* === ppt-to-study-kit 共享交互式 SVG 微课播放器（支持 file:// 与 ?export=1 帧级导出） === */
(function () {
  const DATA = window.LESSON_DATA;
  const subEl = document.getElementById('subtitle-text');
  if (!DATA) {
    if (subEl) subEl.textContent = '未找到 timeline-data.js，请先运行 build_audio.py';
    return;
  }

  const params = new URLSearchParams(location.search);
  const isExport = params.get('export') === '1';
  if (isExport) document.body.classList.add('export-mode');

  const viewport = document.getElementById('stage-viewport');
  const canvas = document.getElementById('stage-canvas');
  const chapterEl = document.getElementById('stage-chapter');
  const titleEl = document.getElementById('stage-title');
  const pageEl = document.getElementById('stage-page');
  const chaptersEl = document.getElementById('chapters');
  const scrubber = document.getElementById('scrubber');
  const timeNowEl = document.getElementById('time-now');
  const timeTotalEl = document.getElementById('time-total');
  const btnPlay = document.getElementById('btn-play');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnRestart = document.getElementById('btn-restart');
  const speedSel = document.getElementById('speed-sel');
  const btnSub = document.getElementById('btn-sub');
  const btnMute = document.getElementById('btn-mute');
  const sourceNoteEl = document.getElementById('source-note');
  const audio = document.getElementById('lesson-audio');

  if (sourceNoteEl) {
    sourceNoteEl.textContent = '来源与复核说明：' + (DATA.sourceNote || '') + ' 配音：edge-tts（' + (DATA.voice || '') + '，经符号读音词典转写）。';
  }

  const sceneEls = new Map();
  document.querySelectorAll('.scene[data-scene]').forEach((el) => {
    sceneEls.set(el.dataset.scene, el);
  });

  const total = DATA.totalDuration || 1;
  scrubber.min = '0';
  scrubber.max = String(total);
  scrubber.value = '0';
  timeTotalEl.textContent = fmt(total);

  function fitStage() {
    const w = isExport ? 1280 : viewport.clientWidth;
    canvas.style.setProperty('--stage-scale', String(w / 1280));
  }
  fitStage();
  if (!isExport && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(fitStage).observe(viewport);
  } else {
    window.addEventListener('resize', fitStage);
  }

  const chapBtns = [];
  DATA.scenes.forEach((sc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chap-btn';
    b.textContent = sc.chapter;
    b.addEventListener('click', () => seekTo(sc.start, true));
    chaptersEl.appendChild(b);
    chapBtns.push(b);
  });

  let audioReady = true;
  let fallbackPlaying = false;
  let virtualTime = 0;
  let lastTick = 0;
  let subVisible = true;
  let curSceneIdx = -1;

  audio.src = DATA.audioFile;
  audio.addEventListener('error', () => {
    audioReady = false;
    const st = document.getElementById('audio-status');
    if (st) st.textContent = '音频离线，已切换无声计时字幕模式';
  });

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function syncSlider(t) {
    scrubber.value = String(t);
    scrubber.style.setProperty('--attr-min', '0');
    scrubber.style.setProperty('--attr-max', String(total));
    scrubber.style.setProperty('--control-value', String(t));
    scrubber.setAttribute('aria-valuetext', fmt(t) + ' / ' + fmt(total));
    timeNowEl.textContent = fmt(t);
  }

  const TOKEN_RE = /(n\^\(2S\+1\)L_J|I=ac\^b|I_\{l\+b\}|λ_max|Δν_D|Δν_e|Δν_a|B_0|K_0|K_ij|k_ij|R_s|C_18|t_R1|t_R2|t_R|t_M|t'_R|W_1\/2|W_i|W_x|N_eff|N_y|H_min|H_x|u_opt|PI_i|A_HA|A_A|A_i|A_s|A_x|C_w|O_z|V_s|V_x|a_i|a_j|c_s|f_i|f_s|m_i|n_i|n_j|I_f|I_b|I_l|I_ij|I_A|I_x|I_0|C_0|c_0|c_x|c_i|b_0|N_i|N_0|g_i|g_0|A_ij|E_i|M_S|m_s|l_1|l_2|s_1|s_2|ν_ij|S_0|S_1|T_1|S_b)/g;
  function renderFormatted(el, text) {
    el.replaceChildren();
    const parts = String(text || '').split(TOKEN_RE);
    for (const p of parts) {
      if (!p) continue;
      if (p === 'n^(2S+1)L_J') {
        el.append('n');
        const sup = document.createElement('sup'); sup.textContent = '2S+1'; el.append(sup);
        el.append('L');
        const sub = document.createElement('sub'); sub.textContent = 'J'; el.append(sub);
      } else if (p === 'I=ac^b') {
        el.append('I=ac');
        const sup = document.createElement('sup'); sup.textContent = 'b'; el.append(sup);
      } else if (p === 'I_{l+b}') {
        el.append('I');
        const sub = document.createElement('sub'); sub.textContent = 'l+b'; el.append(sub);
      } else if (p.includes('_')) {
        const idx = p.indexOf('_');
        el.append(p.slice(0, idx));
        const sub = document.createElement('sub'); sub.textContent = p.slice(idx + 1); el.append(sub);
      } else {
        el.append(p);
      }
    }
  }

  function findStateAt(t) {
    const clamped = Math.max(0, Math.min(total, t));
    let sIdx = 0;
    for (let i = 0; i < DATA.scenes.length; i++) {
      if (clamped >= DATA.scenes[i].start) sIdx = i;
    }
    const scene = DATA.scenes[sIdx];
    let cue = scene.cues[0];
    for (const c of scene.cues) {
      if (clamped >= c.start) cue = c;
    }
    return { sIdx, scene, cue, t: clamped };
  }

  function renderAt(t) {
    const { sIdx, scene, cue, t: ct } = findStateAt(t);
    curSceneIdx = sIdx;
    chapterEl.textContent = scene.chapter;
    renderFormatted(titleEl, scene.title);
    pageEl.textContent = (sIdx + 1) + ' / ' + DATA.scenes.length;

    sceneEls.forEach((el, id) => {
      el.classList.toggle('active', id === scene.id);
    });

    const activeEl = sceneEls.get(scene.id);
    if (activeEl) {
      activeEl.querySelectorAll('.reveal').forEach((node) => {
        const minStep = Number(node.dataset.stepMin || 0);
        node.classList.toggle('on', cue.step >= minStep);
      });
      activeEl.querySelectorAll('[data-focus-id]').forEach((node) => {
        node.classList.toggle('focus-ring', Boolean(cue.focus && node.dataset.focusId === cue.focus));
      });
    }

    renderFormatted(subEl, cue.subtitle);
    chapBtns.forEach((b, i) => b.classList.toggle('active', i === sIdx));
    syncSlider(ct);

    if (typeof window.onLessonCue === 'function') {
      window.onLessonCue(scene, cue, ct);
    }
  }

  function isPlaying() {
    return audioReady ? (!audio.paused && !audio.ended) : fallbackPlaying;
  }

  function syncPlayBtn() {
    btnPlay.textContent = isPlaying() ? '⏸ 暂停' : '▶ 播放';
  }

  function seekTo(t, autoRenderOnly) {
    const clamped = Math.max(0, Math.min(total - 0.05, t));
    virtualTime = clamped;
    if (audioReady && !isExport) {
      try { audio.currentTime = clamped; } catch (_) {}
    }
    renderAt(clamped);
    if (!autoRenderOnly) syncPlayBtn();
  }

  function loop(now) {
    if (isPlaying()) {
      if (audioReady) {
        virtualTime = audio.currentTime;
      } else {
        const dt = (now - lastTick) / 1000 * Number(speedSel.value || 1);
        virtualTime = Math.min(total, virtualTime + dt);
        if (virtualTime >= total) fallbackPlaying = false;
      }
      renderAt(virtualTime);
      syncPlayBtn();
    }
    lastTick = now;
    requestAnimationFrame(loop);
  }

  function togglePlay() {
    if (isPlaying()) {
      if (audioReady) audio.pause();
      fallbackPlaying = false;
    } else {
      if (virtualTime >= total - 0.1) seekTo(0, true);
      if (audioReady) {
        audio.playbackRate = Number(speedSel.value || 1);
        audio.play().catch(() => {
          audioReady = false;
          fallbackPlaying = true;
        });
      } else {
        fallbackPlaying = true;
      }
    }
    syncPlayBtn();
  }

  btnPlay.addEventListener('click', togglePlay);
  btnRestart.addEventListener('click', () => { seekTo(0, true); if (!isPlaying()) togglePlay(); });
  btnPrev.addEventListener('click', () => seekTo(DATA.scenes[Math.max(0, curSceneIdx - 1)].start, true));
  btnNext.addEventListener('click', () => seekTo(DATA.scenes[Math.min(DATA.scenes.length - 1, curSceneIdx + 1)].start, true));
  speedSel.addEventListener('change', () => { audio.playbackRate = Number(speedSel.value || 1); });
  btnSub.addEventListener('click', () => {
    subVisible = !subVisible;
    canvas.classList.toggle('subtitle-hidden', !subVisible);
    btnSub.textContent = subVisible ? '字幕：开' : '字幕：关';
  });
  btnMute.addEventListener('click', () => {
    audio.muted = !audio.muted;
    btnMute.textContent = audio.muted ? '🔇 声音：关' : '🔊 声音：开';
  });
  scrubber.addEventListener('input', () => seekTo(Number(scrubber.value), true));
  audio.addEventListener('play', syncPlayBtn);
  audio.addEventListener('pause', syncPlayBtn);
  audio.addEventListener('ended', () => { renderAt(total); syncPlayBtn(); });

  document.addEventListener('keydown', (e) => {
    if (isExport) return;
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.code === 'ArrowLeft') { e.preventDefault(); btnPrev.click(); }
    else if (e.code === 'ArrowRight') { e.preventDefault(); btnNext.click(); }
  });

  window.__seekTo = (sec) => renderAt(Number(sec));
  window.__lessonDuration = total;

  renderAt(0);
  if (!isExport) {
    lastTick = performance.now();
    requestAnimationFrame(loop);
  }
})();
