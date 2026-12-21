/**
 * quiz-hub.js
 * 《分析化学I-2（仪器分析）》复习站共享测验与进度引擎（纯原生 JS，零外部依赖）
 * 独立 localStorage 前缀：ac_review_v1_
 * 支持题型：single / multi / tf / fill（填空自核） / short（主观 rubric 自评）
 * 支持扩展字段：images（本地相对图）、table（谱图峰数据表）、sourceNote、verified
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.QuizHub = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const PREFIX = 'ac_review_v1_';

  function getStore(storage) {
    if (storage) return storage;
    try {
      if (typeof localStorage !== 'undefined') return localStorage;
    } catch (_) {}
    const mem = new Map();
    return {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => mem.set(k, String(v)),
      removeItem: (k) => mem.delete(k),
    };
  }

  function readJson(storage, key, fallback) {
    try {
      const raw = getStore(storage).getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(storage, key, val) {
    try {
      getStore(storage).setItem(PREFIX + key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 1) 章节已读打卡
  function markChapterRead(chapterId, read = true, storage) {
    const map = readJson(storage, 'chapters_read', {});
    if (read) map[chapterId] = { read: true, at: Date.now() };
    else delete map[chapterId];
    writeJson(storage, 'chapters_read', map);
    return map;
  }

  function getReadChapters(storage) {
    return readJson(storage, 'chapters_read', {});
  }

  // tf 归一化兜底：布尔/符号/中英文统一归一为 A(正确)/B(错误)
  function normTf(v) {
    if (v === true) return 'A';
    if (v === false) return 'B';
    const s = String(v ?? '').trim().toUpperCase();
    if (['TRUE', 'T', '√', '✓', '对', '正确', 'YES', 'Y'].includes(s)) return 'A';
    if (['FALSE', 'F', '×', '✗', '错', '错误', 'NO', 'N'].includes(s)) return 'B';
    return s;
  }

  // 2) 客观题判分（single / tf / multi 全匹配；tf 支持布尔/符号/中英文归一化兜底）
  function gradeObjective(q, userAnswer) {
    if (!q) return { correct: false, status: 'wrong' };
    if (q.type === 'multi') {
      const expected = Array.isArray(q.answer) ? [...new Set(q.answer.map((v) => String(v).trim().toUpperCase()))].sort() : [];
      const actual = Array.isArray(userAnswer) ? [...new Set(userAnswer.map((v) => String(v).trim().toUpperCase()))].sort() : [];
      const ok = expected.length > 0 && expected.length === actual.length && expected.every((v, i) => v === actual[i]);
      return { correct: ok, status: ok ? 'correct' : 'wrong' };
    }
    if (q.type === 'tf') {
      const exp = normTf(q.answer);
      const act = normTf(userAnswer);
      const ok = Boolean(exp) && exp === act;
      return { correct: ok, status: ok ? 'correct' : 'wrong' };
    }
    const exp = String(q.answer ?? '').trim().toUpperCase();
    const act = String(userAnswer ?? '').trim().toUpperCase();
    const ok = Boolean(exp) && exp === act;
    return { correct: ok, status: ok ? 'correct' : 'wrong' };
  }

  // 3) 错题本读写与消错（存完整题目快照，obj/map 结构）
  function getWrongBook(storage) {
    return readJson(storage, 'wrongbook', {});
  }

  function addWrongSnapshot(q, userAnswer, reason = '', storage) {
    if (!q || !q.id) return getWrongBook(storage);
    const book = getWrongBook(storage);
    book[q.id] = {
      ...q,
      lastUserAnswer: userAnswer,
      lastReason: reason || q.lastReason || '',
      updatedAt: Date.now(),
    };
    writeJson(storage, 'wrongbook', book);
    return book;
  }

  function removeWrongById(id, storage) {
    const book = getWrongBook(storage);
    if (book[id]) {
      delete book[id];
      writeJson(storage, 'wrongbook', book);
    }
    return book;
  }

  function clearWrongBook(storage) {
    writeJson(storage, 'wrongbook', {});
    return {};
  }

  // 4) 测验成绩记录（保留最高分 bestPct）与薄弱率统计
  function saveQuizResult(quizId, summary, storage) {
    const all = readJson(storage, 'quiz_scores', {});
    const prev = all[quizId];
    const bestPct = prev && typeof prev.bestPct === 'number'
      ? Math.max(prev.bestPct, summary.pct ?? 0)
      : (summary.pct ?? 0);
    all[quizId] = { ...summary, bestPct, at: Date.now() };
    writeJson(storage, 'quiz_scores', all);
    return all;
  }

  function getQuizScores(storage) {
    return readJson(storage, 'quiz_scores', {});
  }

  function computeWeaknessByLecture(questions, resultsById) {
    const stats = {};
    for (const q of questions) {
      const r = resultsById ? resultsById[q.id] : undefined;
      // 跳过尚未人工自评的 fill/short 主观题，避免未客观判分时永久算错虚高薄弱率
      if ((q.type === 'short' || q.type === 'fill') && (!r || typeof r.correct !== 'boolean')) continue;
      const lec = q.lecture || q.chapter || '综合';
      if (!stats[lec]) stats[lec] = { total: 0, wrong: 0 };
      stats[lec].total += 1;
      if (!r || !r.correct) stats[lec].wrong += 1;
    }
    return Object.entries(stats)
      .map(([lecture, s]) => ({
        lecture,
        total: s.total,
        wrong: s.wrong,
        wrongRate: s.total ? Math.round((s.wrong / s.total) * 100) : 0,
      }))
      .sort((a, b) => b.wrongRate - a.wrongRate);
  }

  function renderSpecTable(rows) {
    if (!Array.isArray(rows) || !rows.length) return '';
    const trs = rows.map((r) => {
      const isBase = String(r[1] ?? '').trim() === '100';
      return `<tr${isBase ? ' class="base-peak"' : ''}><td>${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td></tr>`;
    }).join('');
    return `<table class="spec-table"><thead><tr><th>m/z</th><th>相对强度 / %</th></tr></thead><tbody>${trs}</tbody></table>`;
  }

  function renderRubricHtml(rubric) {
    if (!Array.isArray(rubric) || !rubric.length) return '';
    const lis = rubric.map((r) => {
      if (typeof r === 'string') return `<li>${escapeHtml(r)}</li>`;
      const pt = escapeHtml(r.point || '');
      const wt = r.weight ? `（${escapeHtml(r.weight)}）` : '';
      return `<li>${pt}${wt}</li>`;
    }).join('');
    return `<ul>${lis}</ul>`;
  }

  // 5) 浏览器端 DOM 渲染器
  function mountQuiz({
    containerId = 'quiz-root',
    quizId = 'default',
    questions = [],
    mode = 'practice', // 'practice' | 'exam'
    durationMinutes = 30,
    onComplete = null,
  }) {
    if (typeof document === 'undefined') return null;
    const rootEl = document.getElementById(containerId);
    if (!rootEl) return null;
    if (typeof rootEl.__acCleanup === 'function') rootEl.__acCleanup();

    const answers = {};
    const manualRatings = {}; // id -> 'mastered' | 'partial' | 'miss'
    let submitted = false;
    let timerId = null;
    let remainSec = Math.max(1, Number(durationMinutes) || 30) * 60;

    const toolbar = document.createElement('div');
    toolbar.className = 'quiz-toolbar no-print';
    const statusEl = document.createElement('div');
    statusEl.innerHTML = `<strong>${mode === 'exam' ? '⏱️ 计时模考' : '📝 练习模式'}</strong>（共 ${questions.length} 题）`;
    const timerEl = document.createElement('span');
    timerEl.style.cssText = 'margin-left:10px;font-weight:700;color:#7c4d35;';
    if (mode === 'exam') statusEl.appendChild(timerEl);

    const btnWrap = document.createElement('div');
    btnWrap.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary';
    submitBtn.type = 'button';
    submitBtn.textContent = '✅ 交卷批改 / 对答案';
    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn';
    resetBtn.type = 'button';
    resetBtn.textContent = '↺ 重做本卷';
    btnWrap.append(submitBtn, resetBtn);
    toolbar.append(statusEl, btnWrap);

    const summaryEl = document.createElement('div');
    summaryEl.style.display = 'none';
    summaryEl.className = 'tldr';

    const listEl = document.createElement('div');
    rootEl.innerHTML = '';
    rootEl.append(toolbar, summaryEl, listEl);

    if (mode === 'exam') {
      const updateClock = () => {
        const m = Math.floor(remainSec / 60);
        const s = remainSec % 60;
        timerEl.textContent = `剩余 ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      };
      updateClock();
      timerId = setInterval(() => {
        remainSec -= 1;
        updateClock();
        if (remainSec <= 0) {
          clearInterval(timerId);
          doSubmit();
        }
      }, 1000);
    }

    function typeLabelOf(t) {
      if (t === 'multi') return '多选';
      if (t === 'tf') return '判断';
      if (t === 'fill') return '填空自核';
      if (t === 'short') return '简答/谱图';
      return '单选';
    }

    function renderQuestions() {
      listEl.innerHTML = '';
      questions.forEach((q, idx) => {
        const card = document.createElement('div');
        card.className = 'q-card';
        card.dataset.qid = q.id;

        const head = document.createElement('div');
        head.className = 'q-head';
        const meta = document.createElement('div');
        meta.className = 'q-meta';
        meta.innerHTML = `<span>${idx + 1}. [${typeLabelOf(q.type)}]</span>`;
        if (q.badge) meta.innerHTML += `<span class="tag-freq">${escapeHtml(q.badge)}</span>`;
        if (q.verified === 'pending-review') {
          meta.innerHTML += `<span class="tag-pending" title="该题标准答案已依据课件推演，待人工或双席终审复核">待复核</span>`;
        } else if (q.verified === 'double-checked') {
          meta.innerHTML += `<span class="tag-verified" title="该题已通过双席独立化学核验，并完成课件出处与排版精度修订">双席已复核</span>`;
        }
        if (q.lecture || q.chapter) {
          meta.innerHTML += `<span class="tag-info">${escapeHtml(q.lecture || q.chapter)}</span>`;
        }
        head.appendChild(meta);
        card.appendChild(head);

        const qText = document.createElement('div');
        qText.innerHTML = q.q;
        card.appendChild(qText);

        // 谱图数据表
        if (Array.isArray(q.table) && q.table.length) {
          const tblWrap = document.createElement('div');
          tblWrap.innerHTML = renderSpecTable(q.table);
          card.appendChild(tblWrap);
        }

        // 本地相对路径图片
        if (Array.isArray(q.images) && q.images.length) {
          const imgBox = document.createElement('div');
          imgBox.className = 'q-images';
          q.images.forEach((src, ii) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = `题目 ${idx + 1} 图示 ${ii + 1}`;
            img.loading = 'lazy';
            imgBox.appendChild(img);
          });
          card.appendChild(imgBox);
        }

        if (q.type === 'fill') {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'q-fill-input';
          inp.placeholder = '先写下你的填空答案，交卷后对照核验并自评...';
          inp.value = answers[q.id] || '';
          inp.addEventListener('input', () => { answers[q.id] = inp.value; });
          card.appendChild(inp);
        } else if (q.type === 'short') {
          const ta = document.createElement('textarea');
          ta.className = 'q-textarea';
          ta.placeholder = '先写出分析思路/要点/结构式，交卷后对照评分标准自评...';
          ta.value = answers[q.id] || '';
          ta.addEventListener('input', () => { answers[q.id] = ta.value; });
          card.appendChild(ta);
        } else {
          const opts = q.type === 'tf' && !q.options ? ['A. 正确', 'B. 错误'] : (q.options || []);
          opts.forEach((optText, oi) => {
            const letter = String.fromCharCode(65 + oi);
            const label = document.createElement('label');
            label.className = 'option';
            const inp = document.createElement('input');
            inp.type = q.type === 'multi' ? 'checkbox' : 'radio';
            inp.name = `q_${q.id}`;
            inp.value = letter;
            const cur = answers[q.id];
            inp.checked = q.type === 'multi' ? Array.isArray(cur) && cur.includes(letter) : cur === letter;
            inp.addEventListener('change', () => {
              if (q.type === 'multi') {
                const s = new Set(Array.isArray(answers[q.id]) ? answers[q.id] : []);
                if (inp.checked) s.add(letter);
                else s.delete(letter);
                answers[q.id] = [...s].sort();
              } else {
                answers[q.id] = letter;
              }
            });
            const span = document.createElement('span');
            span.textContent = /^[A-F][\.、\s]/.test(optText) ? optText : `${letter}. ${optText}`;
            label.append(inp, span);
            card.appendChild(label);
          });
        }

        const resBox = document.createElement('div');
        resBox.className = 'result-box';
        resBox.style.display = 'none';
        card.appendChild(resBox);
        listEl.appendChild(card);
      });
    }

    let lastResultsById = null;
    let lastObjSummary = null;

    function refreshSummary() {
      if (!lastObjSummary || !lastResultsById) return;
      const { okCount, objTotal, pct } = lastObjSummary;
      const weak = computeWeaknessByLecture(questions, lastResultsById);
      const weakHtml = mode === 'exam' && weak.length
        ? `<div class="weak-table"><strong>按章节薄弱率：</strong>${weak.map((w) => `${w.lecture}(${w.wrong}/${w.total}, ${w.wrongRate}%)`).join(' ｜ ')}</div>`
        : '';
      summaryEl.style.display = 'block';
      summaryEl.innerHTML = objTotal
        ? `<strong>客观题得分：${okCount} / ${objTotal}（${pct}%）</strong>（填空与主观题请对照下方参考答案点击自评）${weakHtml}`
        : `<strong>已展开全部参考答案，请逐题自评并同步错题本。</strong>${weakHtml}`;
      return weak;
    }

    function bindSelfRateBar(card, resBox, q) {
      const bar = document.createElement('div');
      bar.className = 'self-rate-bar no-print';
      [
        { k: 'mastered', label: '✅ 写对了 / 已掌握（移出错题）', cls: 'btn-ok' },
        { k: 'partial', label: '⚠️ 漏要点（进错题本）', cls: 'btn-warn' },
        { k: 'miss', label: '❌ 不会 / 答错（进错题本）', cls: 'btn-bad' },
      ].forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn ${b.cls}`;
        btn.textContent = b.label;
        btn.addEventListener('click', () => {
          manualRatings[q.id] = b.k;
          card.classList.remove('correct', 'partial', 'wrong');
          if (b.k === 'mastered') {
            card.classList.add('correct');
            removeWrongById(q.id);
            if (lastResultsById) lastResultsById[q.id] = { correct: true, rated: true };
          } else {
            card.classList.add(b.k === 'partial' ? 'partial' : 'wrong');
            addWrongSnapshot(q, answers[q.id] || '', b.k);
            if (lastResultsById) lastResultsById[q.id] = { correct: false, rated: true };
          }
          refreshSummary();
        });
        bar.appendChild(btn);
      });
      resBox.appendChild(bar);
    }

    function doSubmit() {
      if (submitted) return;
      submitted = true;
      if (timerId) clearInterval(timerId);

      const resultsById = {};
      let okCount = 0;

      questions.forEach((q) => {
        const card = listEl.querySelector(`[data-qid="${q.id}"]`);
        const resBox = card.querySelector('.result-box');
        resBox.style.display = 'block';
        const refHtml = q.refUrl ? ` <a href="${escapeHtml(q.refUrl)}">[${escapeHtml(q.refLabel || '回看讲义')}]</a>` : '';
        const noteHtml = q.sourceNote ? `<div class="source-note">※ 来源备注：${escapeHtml(q.sourceNote)}</div>` : '';

        if (q.type === 'short' || q.type === 'fill') {
          card.classList.add('partial');
          resultsById[q.id] = { correct: null, rated: false };
          const ansStr = Array.isArray(q.answer) ? q.answer.join('；') : (q.answer || '');
          const rubricHtml = renderRubricHtml(q.rubric);
          const expHtml = q.explanation ? `<div style="margin-top:4px;"><strong>解析：</strong>${escapeHtml(q.explanation)}</div>` : '';
          resBox.innerHTML = `<div class="rubric-box"><strong>参考答案：</strong><span>${escapeHtml(ansStr)}</span>${rubricHtml}${expHtml}${refHtml}${noteHtml}</div>`;
          bindSelfRateBar(card, resBox, q);
        } else {
          const g = gradeObjective(q, answers[q.id]);
          resultsById[q.id] = g;
          if (g.correct) {
            okCount += 1;
            card.classList.add('correct');
          } else {
            card.classList.add('wrong');
            addWrongSnapshot(q, answers[q.id] ?? null, 'objective_wrong');
          }
          const ansText = Array.isArray(q.answer) ? q.answer.join('') : q.answer;
          resBox.innerHTML = `<strong>${g.correct ? '✅ 正确' : `❌ 错误（正确答案：${escapeHtml(ansText)}）`}</strong>：${escapeHtml(q.explanation || '')}${refHtml}${noteHtml}`;
        }
      });

      const objTotal = questions.filter((q) => q.type !== 'short' && q.type !== 'fill').length;
      const pct = objTotal ? Math.round((okCount / objTotal) * 100) : 0;
      lastResultsById = resultsById;
      lastObjSummary = { okCount, objTotal, pct };
      const weak = refreshSummary() || [];

      saveQuizResult(quizId, { ok: okCount, total: objTotal, pct }, undefined);
      if (typeof onComplete === 'function') onComplete({ okCount, objTotal, pct, weak });
    }

    submitBtn.addEventListener('click', doSubmit);
    resetBtn.addEventListener('click', () => {
      if (timerId) clearInterval(timerId);
      submitted = false;
      lastResultsById = null;
      lastObjSummary = null;
      remainSec = Math.max(1, Number(durationMinutes) || 30) * 60;
      Object.keys(answers).forEach((k) => delete answers[k]);
      Object.keys(manualRatings).forEach((k) => delete manualRatings[k]);
      summaryEl.style.display = 'none';
      renderQuestions();
    });

    const cleanup = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };
    rootEl.__acCleanup = cleanup;

    renderQuestions();
    return { doSubmit, cleanup };
  }

  function renderQuiz(rootOrId, opts = {}) {
    const containerId = typeof rootOrId === 'string' ? rootOrId : (rootOrId && rootOrId.id) || 'quiz-root';
    return mountQuiz({ ...opts, containerId });
  }

  return {
    PREFIX,
    markChapterRead,
    getReadChapters,
    gradeObjective,
    normTf,
    getWrongBook,
    addWrongSnapshot,
    removeWrongById,
    clearWrongBook,
    saveQuizResult,
    getQuizScores,
    computeWeaknessByLecture,
    mountQuiz,
    renderQuiz,
  };
});
