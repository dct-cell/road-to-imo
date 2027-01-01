const Growth = (() => {
  'use strict';
  const talents = {
    insight: {
      zh: '慧根', en: 'Insight',
      descZh: '理解规律更快，逻辑和记忆随年级增长得更快。',
      descEn: 'Start stronger in reasoning and memory, and develop both faster.'
    },
    focus: {
      zh: '专注', en: 'Concentration',
      descZh: '专注力和速度提升更快，训练消耗的精力更少。',
      descEn: 'Build concentration and speed faster. Training costs less energy.'
    },
    creativity: {
      zh: '创造', en: 'Imagination',
      descZh: '更容易想到新方法，也更善于把思路写成证明。',
      descEn: 'Find new approaches and develop the writing skills to explain them.'
    },
    wealth: {
      zh: '家境', en: 'Family budget',
      descZh: '每学年获得 6–12 点预算，可用于课程和批改。',
      descEn: 'Receive 6–12 credits per year for lessons and feedback.'
    },
    luck: {
      zh: '考运', en: 'Exam luck',
      descZh: '每点增加 4% 的临场好运概率，不消耗主动特技用的灵感。',
      descEn: 'Each point adds a 4% chance of a lucky break per problem. It does not spend an inspiration token.'
    }
  };
  const keys = Object.keys(talents);
  const subjects = ['A', 'N', 'G', 'C'];
  const abilities = ['logic', 'focus', 'creativity', 'writing', 'speed', 'memory'];
  const attrs = new Set([...subjects, ...abilities, 'cash', 'energy', 'bond', 'confidence']);
  const clamp = (n, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));
  const whole = (n, lo, hi, fallback) =>
    Number.isFinite(n) ? clamp(Math.round(n), lo, hi) : fallback;
  const age = grade => 5 + whole(grade, 1, 12, 1);
  const valid = (t,role=0) => role ? Cast.valid(t,role) : !!t && keys.every(k => Number.isInteger(t[k]) && t[k] >= 0 && t[k] <= 5)
    && keys.reduce((n, k) => n + t[k], 0) === 15;
  const income = p => 6 + Math.round(1.2 * p.talents.wealth);

  // Balanced practice in each completed grade. Columns follow abilities then subjects.
  const tracks = [
    [1,1,1,0,2,1, 3,1,1,2],
    [2,2,1,2,2,1, 3,3,3,3],
    [3,2,2,3,2,2, 4,4,4,3],
    [3,2,2,3,2,2, 4,4,4,4]
  ];
  function initial(t, school = 1, grade = 1, prep = 1, preview = false, role = 0) {
    const ok = valid(t,role) || (preview && t && keys.every(k => Number.isInteger(t[k]) && t[k]>=0 && t[k]<=5));
    const allocation = Object.fromEntries(keys.map(k => [k, ok ? t[k] : 3]));
    const { insight, focus, creativity } = allocation;
    const p = {
      grade: 1, age: 6, talents: allocation, school: whole(school, 0, 2, 1),
      energy: 100, cash: 0, bond: 4, confidence: 54,
      logic: 5 + 2 * insight, memory: 8 + insight,
      focus: 6 + 2 * focus, speed: 6 + focus,
      creativity: 6 + 2 * creativity, writing: 3 + creativity,
      A: 4, N: 3, G: 3, C: 4
    };
    const target = whole(grade,1,12,1), background=whole(prep,0,2,1);
    for (let g=1;g<target;g++){
      const gains = tracks[Math.floor((g-1)/3)];
      if (background) {
        const plan = {};
        [...abilities,...subjects].forEach((k,i)=>{
          const value=gains[i];
          const extra=background===2 ? Math.floor(value/2)+(value%2 && g%2===0?1:0) : 0;
          plan[k]=value+extra;
        });
        apply(p,plan);
      }
      year(p);
    }
    // New classmates, one year's allowance, no residual fatigue or saved money.
    p.cash = income(p);p.energy=100;p.bond=4;p.confidence=54;
    return p;
  }

  // Story effects are literal; report only what was actually applied.
  function apply(p, effect) {
    const delta = {};
    for (const [k, v] of Object.entries(effect || {})) {
      if (!attrs.has(k) || !Number.isFinite(v)) continue;
      const before = p[k];
      const after = clamp(before + Math.round(v), 0, k === 'cash' ? 12 : 100);
      if (before !== after) {
        p[k] = after;
        delta[k] = after - before;
      }
    }
    return delta;
  }

  // Annual gains are larger in the middle grades. Cumulative rounding
  // keeps every talent point useful even for a one-point difference.
  function year(p) {
    if (p.grade >= 12) return {};
    const g = ++p.grade;
    p.age = age(g);
    const t = p.talents;
    const bonus = (n, period) => Math.floor((g - 1) * n / period) - Math.floor((g - 2) * n / period);
    const core = g >= 5 && g <= 9 ? 3 : 2;
    const subject = g >= 4 && g <= 10 ? 2 : 1;
    const gains = {
      energy: 100 - p.energy, cash: income(p),
      confidence: Math.round((58 - p.confidence) / 4),
      logic: core + bonus(t.insight, 4),
      memory: 2 + bonus(t.insight, 6),
      focus: core + bonus(t.focus, 4),
      speed: 2 + bonus(t.focus, 6),
      creativity: core + bonus(t.creativity, 4),
      writing: (g >= 6 ? 3 : 2) + bonus(t.creativity, 6),
      A: subject, N: subject, G: subject, C: subject
    };
    // School alone contributes less after a skill reaches an advanced level.
    for (const k of abilities) gains[k] = Math.max(1,
      gains[k] - +(p[k] >= 58) - Math.max(0, p[k] - 77));
    return { grade: 1, age: 1, ...apply(p, gains) };
  }

  function scalePractice(p,sub,effect){
    // Repetition yields less once a subject is far ahead of the grade.
    if (effect[sub]) {
      const first = Math.min(10 + 6 * p.grade, 56), second = Math.min(18 + 6 * p.grade, 80);
      effect[sub] = Math.max(1, effect[sub] - +(p[sub] >= first) - Math.max(0, p[sub] - second + 1));
    }
    for (const k of abilities) if (effect[k] > 1 && p[k] >= 56) effect[k]--;
    return effect;
  }
  function train(p, action, sub) {
    if (!subjects.includes(sub)) sub = 'A';
    const solo = +(p.school === 0), club = +(p.school === 1), team = +(p.school === 2);
    const costs = {
      study:  { energy: -11, [sub]: 3 + solo, logic: 2, memory: 1 },
      peer:   { energy: -9, [sub]: 2 + club, bond: 3 + 2 * club, creativity: 1, writing: 1 },
      mock:   { energy: -16, [sub]: 2 + team, speed: 2 + team, focus: 2 },
      rest:   { energy: 34, confidence: 3 },
      video:  { energy: -5, [sub]: 1 + solo, memory: 2, creativity: 1 },
      online: { energy: -12, cash: -1, [sub]: 4, focus: 2, creativity: 2 },
      letter: { energy: -7, cash: -1, [sub]: 2, writing: 2, logic: 1 },
      coach:  { energy: -14, cash: -2, [sub]: 5, logic: 1, writing: 1, confidence: 1 }
    };
    if (!Object.hasOwn(costs, action)) throw new RangeError('Unknown training action');
    const effect = costs[action];
    if(typeof localPracticeAdjustment==="function")localPracticeAdjustment(p, action, sub, effect);
    if (action === 'coach') {
      // The tutor picks one weakness to work on alongside the written solution.
      const weakest = abilities.reduce((a, b) => p[b] < p[a] ? b : a);
      effect[weakest] = (effect[weakest] || 0) + 1;
    }
    if (effect.energy < 0) effect.energy += p.talents.focus - 3;
    if (p.cash + (effect.cash || 0) < 0) return { ok: false, reason: 'cash' };
    scalePractice(p,sub,effect);
    if(typeof Cast!=="undefined"&&p.stats)Cast.apply(p,action,sub,effect);
    if (p.energy + effect.energy < 0) return { ok: false, reason: 'energy' };
    return { ok: true, delta: apply(p, effect) };
  }

  function skill(p, sub, kind = 'p') {
    const subject = subjects.includes(sub) ? p[sub] : subjects.reduce((n, k) => n + p[k], 0) / 4;
    // Proofs reward reasoning and exposition; short answers reward recall and speed.
    const weights = kind === 'q' || kind === 'v' ? [20, 16, 8, 4, 28, 24] : [28, 13, 24, 25, 4, 6];
    const general = abilities.reduce((n, k, i) => n + p[k] * weights[i], 0) / 100;
    return Math.round(0.44 * subject + 0.56 * general);
  }

  // Short-answer ratings and proof stars use different scales. Anchor the
  // curves near the old tier centers, with room for the hardest problems.
  const shortChallenge = [[300,5],[650,9],[975,16],[1250,23],[1535,30],[1760,37],
    [2005,45],[2200,53],[2395,61],[2900,69],[3510,76]];
  const proofChallenge = [[1,10],[1.5,14.5],[2,21.5],[2.5,28.5],[3,35.5],[3.5,42.5],
    [4,50],[4.5,58.5],[5,66.5],[5.5,74.5],[6.5,80]];
  function challengeFor(question, quick, fallback) {
    const rating = quick ? question.r : question.d;
    if (question.group === 'young' || !Number.isFinite(rating) || rating <= 0) return fallback;
    const curve = quick ? shortChallenge : proofChallenge;
    if (rating <= curve[0][0]) return curve[0][1];
    for (let i = 1; i < curve.length; i++) {
      const [end, high] = curve[i];
      if (rating > end) continue;
      const [start, low] = curve[i - 1];
      return low + (high - low) * (rating - start) / (end - start);
    }
    return curve[curve.length - 1][1];
  }

  // Draw once per question and persist the result. Never change a card's answer key.
  function lens(p, question, rng = Math.random) {
    const { level, sub, kind, difficulty } = question;
    const tier = whole(level, 1, 5, 1);
    const d = Number.isFinite(difficulty) && difficulty > 0 ? clamp(difficulty, 1, 7) : tier;
    const quick = kind === 'q' || kind === 'v';
    const challenge = challengeFor(question, quick,
      9 + (tier - 1) * 14 + 3 * (d - tier) + (quick ? 0 : 4) + 2 * Math.max(0, tier - 3));
    const condition = (p.energy - 65) / 12 + (p.confidence - 55) / 12 + p.bond / 30;
    const lucky = rng() < p.talents.luck * 0.04;
    const variation = (rng() - 0.5) * 8;
    const score = clamp(Math.round(52 + (skill(p, sub, kind) - challenge) * 1.1
      + condition + variation + (lucky ? 11 : 0)));
    const correct = score < 54 ? 1 : score < 72 || (quick && tier === 1) ? 2 : 3;
    const slots = score < 23 ? 7 : score < 38 ? 6 : score < 58 ? 5
      : quick && tier === 1 && score >= 75 ? 3 : 4;
    const pace = 1.35 - 0.0056 * score - 0.0016 * p.speed - (lucky ? 0.03 : 0);
    // A primary-school paper can have just one question. It must always fit.
    const upper = p.grade <= 6 && tier <= 2 ? 0.98 : 1.35;
    const costFactor = Math.round(100 * clamp(pace, 0.6, upper)) / 100;
    return { score, correct, slots, costFactor, lucky };
  }

  return { talents, valid, initial, age, income, apply, year, train, scalePractice, skill, lens };
})();
