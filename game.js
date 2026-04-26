'use strict';

/* ══════════════════════════════════════════════════════
   FAMILY FEUD — game.js
   Main game window. Syncs state to localStorage so the
   host.html window can read it and send commands back.
══════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────
//  SURVEY DATA  (built-in defaults; host editor can override via localStorage)
// ─────────────────────────────────────────────────────

const DEFAULT_SURVEYS = [
  {
    question: "Name something you find in a kitchen.",
    answers: [
      { text: "Refrigerator",    points: 38 },
      { text: "Stove / Oven",    points: 27 },
      { text: "Microwave",       points: 14 },
      { text: "Sink",            points: 10 },
      { text: "Toaster",         points: 7  },
      { text: "Cutting Board",   points: 4  },
    ],
  },
  {
    question: "Name something people do on their lunch break.",
    answers: [
      { text: "Eat / Get food",  points: 46 },
      { text: "Check phone",     points: 21 },
      { text: "Take a walk",     points: 16 },
      { text: "Sleep / Nap",     points: 11 },
      { text: "Shop online",     points: 6  },
    ],
  },
  {
    question: "Name a reason someone might be late to work.",
    answers: [
      { text: "Traffic",          points: 48 },
      { text: "Overslept",        points: 26 },
      { text: "Bad weather",      points: 13 },
      { text: "Car trouble",      points: 8  },
      { text: "Sick child",       points: 3  },
      { text: "Forgot something", points: 2  },
    ],
  },
  {
    question: "Name something you take to the beach.",
    answers: [
      { text: "Towel",           points: 36 },
      { text: "Sunscreen",       points: 28 },
      { text: "Umbrella",        points: 18 },
      { text: "Cooler / Food",   points: 10 },
      { text: "Beach Chair",     points: 5  },
      { text: "Sunglasses",      points: 3  },
    ],
  },
  {
    question: "Name a popular board game.",
    answers: [
      { text: "Monopoly",         points: 44 },
      { text: "Scrabble",         points: 21 },
      { text: "Clue",             points: 15 },
      { text: "Chess",            points: 11 },
      { text: "Sorry!",           points: 6  },
      { text: "The Game of Life", points: 3  },
    ],
  },
  {
    question: "Name something you find in a bedroom.",
    answers: [
      { text: "Bed",     points: 52 },
      { text: "Dresser", points: 20 },
      { text: "Pillow",  points: 15 },
      { text: "Lamp",    points: 8  },
      { text: "Mirror",  points: 5  },
    ],
  },
  {
    question: "Name something people do on a Sunday.",
    answers: [
      { text: "Go to church",    points: 34 },
      { text: "Watch TV",        points: 28 },
      { text: "Sleep in",        points: 20 },
      { text: "Cook / Eat out",  points: 11 },
      { text: "Do laundry",      points: 7  },
    ],
  },
  {
    question: "Name a popular fast food restaurant.",
    answers: [
      { text: "McDonald's",  points: 47 },
      { text: "Burger King", points: 21 },
      { text: "Wendy's",     points: 17 },
      { text: "Taco Bell",   points: 9  },
      { text: "Chick-fil-A", points: 6  },
    ],
  },
  {
    question: "Name something that needs batteries.",
    answers: [
      { text: "Remote control",  points: 38 },
      { text: "Flashlight",      points: 26 },
      { text: "Smoke detector",  points: 16 },
      { text: "Toy",             points: 12 },
      { text: "Clock",           points: 8  },
    ],
  },
  {
    question: "Name something you see at a wedding.",
    answers: [
      { text: "Flowers",       points: 35 },
      { text: "Wedding cake",  points: 28 },
      { text: "Wedding dress", points: 22 },
      { text: "Ring",          points: 11 },
      { text: "Photographer",  points: 4  },
    ],
  },
];

// ─────────────────────────────────────────────────────
//  FAST MONEY SURVEY DATA  (5 questions for the bonus round)
// ─────────────────────────────────────────────────────

const DEFAULT_FAST_MONEY_SURVEYS = [
  {
    question: "Name something you find in a doctor's waiting room.",
    answers: [
      { text: "Magazines",       points: 42 },
      { text: "Chairs",          points: 28 },
      { text: "Other Patients",  points: 16 },
      { text: "TV",              points: 9  },
      { text: "Receptionist",    points: 5  },
    ],
  },
  {
    question: "Name something people lose all the time.",
    answers: [
      { text: "Keys",    points: 48 },
      { text: "Phone",   points: 24 },
      { text: "Wallet",  points: 15 },
      { text: "Glasses", points: 9  },
      { text: "Remote",  points: 4  },
    ],
  },
  {
    question: "Name a reason someone can't sleep at night.",
    answers: [
      { text: "Stress / Worry", points: 38 },
      { text: "Noise",          points: 27 },
      { text: "Too Hot",        points: 18 },
      { text: "Caffeine",       points: 11 },
      { text: "Phone",          points: 6  },
    ],
  },
  {
    question: "Name something people do to celebrate a birthday.",
    answers: [
      { text: "Eat cake",          points: 44 },
      { text: "Party / Go out",    points: 26 },
      { text: "Open gifts",        points: 18 },
      { text: "Blow out candles",  points: 9  },
      { text: "Call family",       points: 3  },
    ],
  },
  {
    question: "Name something you'd see at a zoo.",
    answers: [
      { text: "Lions / Big cats", points: 38 },
      { text: "Elephants",        points: 28 },
      { text: "Monkeys",          points: 20 },
      { text: "Giraffes",         points: 10 },
      { text: "Penguins",         points: 4  },
    ],
  },
];

// Active surveys
let SURVEYS             = DEFAULT_SURVEYS;
let FAST_MONEY_SURVEYS  = DEFAULT_FAST_MONEY_SURVEYS;

function loadSurveys() {
  try {
    const stored = localStorage.getItem('ff_surveys');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return DEFAULT_SURVEYS;
}

// ─────────────────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────────────────

const STATE = {
  LOBBY:           'lobby',
  SETUP:           'setup',
  ROUND_INTRO:     'round-intro',
  PLAYING:         'playing',
  STEAL:           'steal',
  ROUND_OVER:      'round-over',
  FAST_MONEY:      'fast-money',
  FAST_MONEY_OVER: 'fast-money-over',
  GAME_OVER:       'game-over',
};

const game = {
  state: STATE.LOBBY,
  teams: [
    { name: 'Team 1', score: 0 },
    { name: 'Team 2', score: 0 },
  ],
  activeTeam: 0,
  currentRound: 0,
  strikes: 0,
  roundPoints: 0,
  revealedAnswers: new Set(),
  surveySaysShown: false,
  // Timer (used in both regular play and fast money)
  timerSeconds: 30,
  timerActive: false,
  // Fast Money
  fastMoney: {
    phase: 1,          // 1 = Player 1, 2 = Player 2
    winningTeam: 0,
    p1Answers: [null, null, null, null, null],  // null | -1 (no match) | answer index
    p2Answers: [null, null, null, null, null],
    p1Points:  [0, 0, 0, 0, 0],
    p2Points:  [0, 0, 0, 0, 0],
  },
};

// ─────────────────────────────────────────────────────
//  AUDIO ENGINE  (Web Audio API — synthesized, no files)
// ─────────────────────────────────────────────────────

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function makeTone(ctx, type, freq, startOffset, duration, gainPeak, freqEnd) {
  const osc  = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = type;
  const t0 = ctx.currentTime + startOffset;
  osc.frequency.setValueAtTime(freq, t0);
  if (freqEnd !== undefined) {
    osc.frequency.linearRampToValueAtTime(freqEnd, t0 + duration);
  }
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

function playSound(type) {
  try {
    const ctx = getAudioCtx();
    switch (type) {
      case 'correct':
        makeTone(ctx, 'sine', 880,  0,    0.18, 0.38);
        makeTone(ctx, 'sine', 1320, 0.10, 0.22, 0.30);
        break;
      case 'wrong': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
        osc.type = 'sawtooth'; filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, ctx.currentTime);
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.28, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.52);
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.58);
        break;
      }
      case 'strike3':
        makeTone(ctx, 'square', 200, 0,    0.14, 0.40);
        makeTone(ctx, 'square', 160, 0.15, 0.14, 0.40);
        makeTone(ctx, 'square', 110, 0.30, 0.32, 0.40);
        break;
      case 'fanfare':
        [523, 659, 784, 988, 1047].forEach(function(freq, i) {
          makeTone(ctx, 'triangle', freq, i * 0.11, 0.28, 0.38);
        });
        makeTone(ctx, 'triangle', 1047, 0.55, 0.45, 0.28);
        break;
      case 'tick':
        makeTone(ctx, 'sine', 440, 0, 0.025, 0.09);
        break;
      case 'tick-urgent':
        makeTone(ctx, 'sine', 660, 0, 0.04, 0.18);
        break;
    }
  } catch (_) {}
}

// ─────────────────────────────────────────────────────
//  TIMER
// ─────────────────────────────────────────────────────

let timerInterval = null;

function startTimer() {
  if (game.timerActive) return;
  game.timerActive = true;
  timerInterval = setInterval(tickTimer, 1000);
  updateTimerDisplay();
  syncState();
}

function pauseTimer() {
  if (!game.timerActive && timerInterval === null) return;
  game.timerActive = false;
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerDisplay();
  syncState();
}

function resetTimer(seconds) {
  pauseTimer();
  if (seconds !== undefined && seconds !== null) {
    game.timerSeconds = seconds;
  } else {
    // default based on context
    if (game.state === STATE.FAST_MONEY) {
      game.timerSeconds = game.fastMoney.phase === 1 ? 20 : 25;
    } else {
      game.timerSeconds = 30;
    }
  }
  updateTimerDisplay();
  syncState();
}

function tickTimer() {
  if (game.timerSeconds > 0) {
    game.timerSeconds--;
    updateTimerDisplay();
    syncState();
    if (game.timerSeconds <= 5 && game.timerSeconds > 0) {
      playSound('tick-urgent');
    }
    if (game.timerSeconds === 0) {
      pauseTimer();
    }
  }
}

function updateTimerDisplay() {
  // Update game screen timer
  const el = $('game-timer');
  if (el) {
    el.textContent = game.timerSeconds;
    el.classList.toggle('timer-warning',  game.timerSeconds <= 10 && game.timerSeconds > 0 && game.timerActive);
    el.classList.toggle('timer-expired',  game.timerSeconds === 0);
    el.classList.toggle('timer-running',  game.timerActive && game.timerSeconds > 0);
  }
  // Update fast money screen timer
  const fmEl = $('fm-timer');
  if (fmEl) {
    fmEl.textContent = game.timerSeconds;
    fmEl.classList.toggle('timer-warning', game.timerSeconds <= 10 && game.timerSeconds > 0 && game.timerActive);
    fmEl.classList.toggle('timer-expired', game.timerSeconds === 0);
    fmEl.classList.toggle('timer-running', game.timerActive && game.timerSeconds > 0);
  }
}

// ─────────────────────────────────────────────────────
//  LOCALSTORAGE SYNC
// ─────────────────────────────────────────────────────

function syncState() {
  try {
    localStorage.setItem('ff_state', JSON.stringify({
      state:          game.state,
      teams:          game.teams,
      activeTeam:     game.activeTeam,
      currentRound:   game.currentRound,
      strikes:        game.strikes,
      roundPoints:    game.roundPoints,
      revealedAnswers: Array.from(game.revealedAnswers),
      totalRounds:    SURVEYS.length,
      surveys:        SURVEYS,
      timerSeconds:   game.timerSeconds,
      timerActive:    game.timerActive,
      fastMoney:      game.fastMoney,
      fastMoneySurveys: FAST_MONEY_SURVEYS,
      ts:             Date.now(),
    }));
  } catch (_) {}
}

function openHostWindow() {
  syncState();
  const w = window.open(
    'host.html', 'FamilyFeudHost',
    'width=390,height=730,resizable=yes,scrollbars=yes,menubar=no,toolbar=no,location=no'
  );
  if (!w) {
    alert('Please allow pop-ups for this page so the host controls window can open.');
  }
}

function handleStorageEvent(e) {
  if (e.key === 'ff_command' && e.newValue) {
    try {
      const parsed = JSON.parse(e.newValue);
      handleCommand(parsed.cmd, parsed.args || []);
    } catch (_) {}
  }
  if (e.key === 'ff_sync_request') {
    syncState();
  }
  if (e.key === 'ff_surveys') {
    SURVEYS = loadSurveys();
    syncState();
  }
}

function handleCommand(cmd, args) {
  switch (cmd) {
    case 'revealAnswer':  revealAnswer(args[0]);  break;
    case 'addStrike':     addStrike();            break;
    case 'clearStrikes':  clearStrikes();         break;
    case 'resolveSteal':  resolveSteal(args[0]);  break;
    case 'setActiveTeam': setActiveTeam(args[0]); break;
    case 'awardEndRound':
      if (game.state === STATE.PLAYING || game.state === STATE.STEAL) {
        awardRoundPoints(game.activeTeam);
      }
      break;
    case 'nextRound':
      if (game.state === STATE.ROUND_OVER) nextRound();
      break;
    case 'endGame':
      endGame();
      break;
    case 'setScore':
      game.teams[args[0]].score = args[1];
      updateScoreDisplay(args[0]);
      syncState();
      break;
    case 'resetGame':
      resetGame();
      break;
    case 'resetSurveys':
      localStorage.removeItem('ff_surveys');
      SURVEYS = DEFAULT_SURVEYS;
      syncState();
      break;
    // Timer commands
    case 'startTimer':  startTimer();           break;
    case 'pauseTimer':  pauseTimer();           break;
    case 'resetTimer':  resetTimer(args[0]);    break;
    // Fast Money commands
    case 'startFastMoney':
      if (game.state === STATE.ROUND_OVER) startFastMoney();
      break;
    case 'fmAwardAnswer':
      revealFastMoneyAnswer(args[0], args[1], args[2]);
      break;
    case 'fmNoMatch':
      noFastMoneyMatch(args[0], args[1]);
      break;
    case 'fmSwitchPhase':
      switchFastMoneyPhase();
      break;
    case 'endFastMoney':
      endFastMoney();
      break;
    case 'proceedFromFastMoney':
      if (game.state === STATE.FAST_MONEY_OVER) endGame();
      break;
  }
}

// ─────────────────────────────────────────────────────
//  DOM HELPERS
// ─────────────────────────────────────────────────────

function $(id) { return document.getElementById(id); }

function transitionTo(newState) {
  game.state = newState;
  document.body.className = 'state-' + newState;
  syncState();
}

function showOverlay(id, duration) {
  const el = $(id);
  el.classList.remove('hidden');
  el.classList.add('visible');
  if (duration) setTimeout(function() { hideOverlay(id); }, duration);
}

function hideOverlay(id) {
  const el = $(id);
  el.classList.remove('visible');
  el.classList.add('hidden');
}

function showNotification(msg, duration) {
  $('notification-text').textContent = msg;
  showOverlay('overlay-notification', duration || 2200);
}

function animateScoreCount(el, from, to, duration) {
  const ms   = duration || 850;
  const t0   = performance.now();
  const diff = to - from;
  let lastTick = -1;

  function step(now) {
    const elapsed  = now - t0;
    const progress = Math.min(elapsed / ms, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + diff * eased);

    if (diff > 10) {
      const tickIdx = Math.floor(elapsed / 100);
      if (tickIdx !== lastTick) { lastTick = tickIdx; playSound('tick'); }
    }

    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = to;
  }
  requestAnimationFrame(step);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─────────────────────────────────────────────────────
//  BOARD RENDERING
// ─────────────────────────────────────────────────────

function renderBoard(roundIndex) {
  const survey = SURVEYS[roundIndex];
  const board  = $('survey-board');
  board.innerHTML = '';

  survey.answers.forEach(function(answer, i) {
    const tile = document.createElement('div');
    tile.className = 'answer-tile';
    tile.id = 'tile-' + i;
    tile.innerHTML =
      '<div class="tile-inner">' +
        '<div class="tile-front"><span class="tile-number">' + (i + 1) + '</span></div>' +
        '<div class="tile-back">' +
          '<span class="tile-answer-text">' + escapeHtml(answer.text) + '</span>' +
          '<span class="tile-points">' + answer.points + '</span>' +
        '</div>' +
      '</div>';
    board.appendChild(tile);
  });

  $('board-question-text').textContent = survey.question;
}

function updateStrikeDisplay() {
  for (let i = 0; i < 3; i++) {
    $('strike-' + i).classList.toggle('active', i < game.strikes);
  }
}

function updateScoreDisplay(teamIndex, animate) {
  const el = $('team-score-' + teamIndex);
  const newScore = game.teams[teamIndex].score;
  if (animate) {
    animateScoreCount(el, parseInt(el.textContent) || 0, newScore);
  } else {
    el.textContent = newScore;
  }
}

function setActiveTeam(index) {
  game.activeTeam = index;
  document.querySelectorAll('.team-panel').forEach(function(el, i) {
    el.classList.toggle('active', i === index);
  });
  syncState();
}

// ─────────────────────────────────────────────────────
//  GAMEPLAY
// ─────────────────────────────────────────────────────

function revealAnswer(answerIndex) {
  if (game.revealedAnswers.has(answerIndex)) return;
  if (game.state !== STATE.PLAYING && game.state !== STATE.STEAL) return;

  if (!game.surveySaysShown) {
    game.surveySaysShown = true;
    showOverlay('overlay-survey-says', 2000);
  }

  const answer = SURVEYS[game.currentRound].answers[answerIndex];
  game.revealedAnswers.add(answerIndex);

  // Round 2 (index 1) doubles all points
  const multiplier = game.currentRound === 1 ? 2 : 1;
  game.roundPoints += answer.points * multiplier;

  const tile = $('tile-' + answerIndex);
  if (tile) tile.classList.add('revealed');

  $('round-points-total').textContent = game.roundPoints;
  playSound('correct');
  syncState();

  if (checkRoundComplete()) {
    setTimeout(function() { awardRoundPoints(game.activeTeam); }, 900);
  }
}

function checkRoundComplete() {
  return game.revealedAnswers.size === SURVEYS[game.currentRound].answers.length;
}

function addStrike() {
  if (game.state !== STATE.PLAYING) return;
  game.strikes++;
  updateStrikeDisplay();
  syncState();

  if (game.strikes >= 3) {
    playSound('strike3');
    setTimeout(startSteal, 700);
  } else {
    playSound('wrong');
  }
}

function clearStrikes() {
  game.strikes = 0;
  updateStrikeDisplay();
  syncState();
}

function startSteal() {
  transitionTo(STATE.STEAL);
  const stealTeam = game.teams[1 - game.activeTeam];
  $('board-question-text').textContent = 'STEAL — ' + stealTeam.name.toUpperCase();
  showNotification('PASS TO ' + stealTeam.name.toUpperCase() + '!', 2500);
}

function resolveSteal(wasCorrect) {
  awardRoundPoints(wasCorrect ? 1 - game.activeTeam : game.activeTeam);
}

function awardRoundPoints(teamIndex) {
  game.teams[teamIndex].score += game.roundPoints;
  playSound('fanfare');
  updateScoreDisplay(teamIndex, true);
  syncState();
  setTimeout(function() { showRoundOver(teamIndex); }, 1400);
}

function showRoundOver(winnerTeamIndex) {
  pauseTimer();
  transitionTo(STATE.ROUND_OVER);
  const isLastRnd = game.currentRound >= SURVEYS.length - 1;

  $('round-winner-text').textContent = game.teams[winnerTeamIndex].name + ' wins the round!';
  $('round-points-text').textContent = game.roundPoints + ' POINTS AWARDED';
  $('ro-team0-name').textContent     = game.teams[0].name;
  $('ro-team0-score').textContent    = game.teams[0].score;
  $('ro-team1-name').textContent     = game.teams[1].name;
  $('ro-team1-score').textContent    = game.teams[1].score;

  $('btn-ro-next').style.display = isLastRnd ? 'none' : '';
  $('btn-ro-end').style.display  = isLastRnd ? '' : 'none';
  if (isLastRnd) {
    $('btn-ro-end').textContent = 'FAST MONEY ►';
  }
}

function nextRound() {
  game.currentRound++;
  startRound(game.currentRound);
}

function startRound(roundIndex) {
  SURVEYS = loadSurveys();
  game.strikes         = 0;
  game.roundPoints     = 0;
  game.revealedAnswers = new Set();
  game.surveySaysShown = false;
  game.activeTeam      = roundIndex % 2;

  // Reset timer for new round
  resetTimer(30);

  transitionTo(STATE.ROUND_INTRO);
  $('round-intro-number').textContent    = roundIndex + 1;
  $('round-intro-question').textContent  = SURVEYS[roundIndex].question;
  $('current-round-display').textContent = roundIndex + 1;
  $('round-points-total').textContent    = '0';

  // Show double points badge on round 2
  const doubleBadge = $('double-points-badge');
  if (doubleBadge) doubleBadge.style.display = roundIndex === 1 ? '' : 'none';

  // Show in-game double points indicator
  const doubleGameBadge = $('game-double-badge');
  if (doubleGameBadge) doubleGameBadge.style.display = roundIndex === 1 ? '' : 'none';

  setTimeout(function() {
    transitionTo(STATE.PLAYING);
    renderBoard(roundIndex);
    updateStrikeDisplay();
    setActiveTeam(game.activeTeam);
    updateScoreDisplay(0);
    updateScoreDisplay(1);
  }, 3000);
}

function endGame() {
  pauseTimer();
  transitionTo(STATE.GAME_OVER);
  const s0    = game.teams[0].score;
  const s1    = game.teams[1].score;
  const isTie = s0 === s1;

  $('go-winner-name').textContent = isTie ? "IT'S A TIE!" : game.teams[s0 >= s1 ? 0 : 1].name;
  $('go-team0-name').textContent  = game.teams[0].name;
  $('go-team0-score').textContent = s0;
  $('go-team1-name').textContent  = game.teams[1].name;
  $('go-team1-score').textContent = s1;

  if (!isTie) playSound('fanfare');
}

function resetGame() {
  pauseTimer();
  game.teams           = [{ name: 'Team 1', score: 0 }, { name: 'Team 2', score: 0 }];
  game.activeTeam      = 0;
  game.currentRound    = 0;
  game.strikes         = 0;
  game.roundPoints     = 0;
  game.revealedAnswers = new Set();
  game.surveySaysShown = false;
  game.timerSeconds    = 30;
  game.timerActive     = false;
  game.fastMoney       = {
    phase: 1, winningTeam: 0,
    p1Answers: [null, null, null, null, null],
    p2Answers: [null, null, null, null, null],
    p1Points:  [0, 0, 0, 0, 0],
    p2Points:  [0, 0, 0, 0, 0],
  };
  $('input-team1').value = '';
  $('input-team2').value = '';
  transitionTo(STATE.LOBBY);
}

// ─────────────────────────────────────────────────────
//  FAST MONEY
// ─────────────────────────────────────────────────────

function startFastMoney() {
  pauseTimer();
  // Determine which team plays (higher score wins; tie = team 0)
  const s0 = game.teams[0].score;
  const s1 = game.teams[1].score;
  game.fastMoney = {
    phase: 1,
    winningTeam: s1 > s0 ? 1 : 0,
    p1Answers: [null, null, null, null, null],
    p2Answers: [null, null, null, null, null],
    p1Points:  [0, 0, 0, 0, 0],
    p2Points:  [0, 0, 0, 0, 0],
  };

  game.timerSeconds = 20;
  updateTimerDisplay();

  transitionTo(STATE.FAST_MONEY);
  renderFastMoney();

  const teamName = game.teams[game.fastMoney.winningTeam].name;
  $('fm-team-name').textContent   = teamName.toUpperCase();
  $('fm-phase-label').textContent = 'PLAYER 1 — ' + teamName.toUpperCase();
  $('fm-combined-score').textContent = '0';
}

function renderFastMoney() {
  const container = $('fm-questions');
  container.innerHTML = '';

  FAST_MONEY_SURVEYS.forEach(function(survey, qIdx) {
    const row = document.createElement('div');
    row.className = 'fm-row';

    const numEl = document.createElement('div');
    numEl.className = 'fm-row-num';
    numEl.textContent = qIdx + 1;

    const qEl = document.createElement('div');
    qEl.className = 'fm-row-question';
    qEl.textContent = survey.question;

    const p1Cell = document.createElement('div');
    p1Cell.className = 'fm-answer-cell';
    p1Cell.appendChild(buildFmTile('p1', qIdx));

    const p2Cell = document.createElement('div');
    p2Cell.className = 'fm-answer-cell';
    p2Cell.appendChild(buildFmTile('p2', qIdx));

    row.appendChild(numEl);
    row.appendChild(qEl);
    row.appendChild(p1Cell);
    row.appendChild(p2Cell);
    container.appendChild(row);
  });
}

function buildFmTile(player, qIdx) {
  const tile = document.createElement('div');
  tile.className = 'fm-tile';
  tile.id = 'fm-tile-' + player + '-' + qIdx;
  tile.innerHTML =
    '<div class="fm-tile-inner">' +
      '<div class="fm-tile-front"><span class="fm-tile-qmark">?</span></div>' +
      '<div class="fm-tile-back">' +
        '<span class="fm-tile-answer-text" id="fm-ans-text-' + player + '-' + qIdx + '"></span>' +
        '<span class="fm-tile-pts" id="fm-ans-pts-' + player + '-' + qIdx + '"></span>' +
      '</div>' +
    '</div>';
  return tile;
}

function revealFastMoneyAnswer(qIdx, playerNum, answerIdx) {
  if (game.state !== STATE.FAST_MONEY) return;
  const fm = game.fastMoney;

  // Block duplicate: if P2 tries to use an answer P1 already got
  if (playerNum === 2 && fm.p1Answers[qIdx] === answerIdx) return;

  const answer  = FAST_MONEY_SURVEYS[qIdx].answers[answerIdx];
  const player  = playerNum === 1 ? 'p1' : 'p2';
  const answers = playerNum === 1 ? fm.p1Answers : fm.p2Answers;
  const points  = playerNum === 1 ? fm.p1Points  : fm.p2Points;

  if (answers[qIdx] !== null) return; // already answered

  answers[qIdx] = answerIdx;
  points[qIdx]  = answer.points;

  const textEl = $('fm-ans-text-' + player + '-' + qIdx);
  const ptsEl  = $('fm-ans-pts-'  + player + '-' + qIdx);
  if (textEl) textEl.textContent = answer.text;
  if (ptsEl)  ptsEl.textContent  = answer.points;

  const tile = $('fm-tile-' + player + '-' + qIdx);
  if (tile) tile.classList.add('revealed');

  playSound('correct');
  updateFastMoneyScore();
  syncState();
}

function noFastMoneyMatch(qIdx, playerNum) {
  if (game.state !== STATE.FAST_MONEY) return;
  const fm      = game.fastMoney;
  const player  = playerNum === 1 ? 'p1' : 'p2';
  const answers = playerNum === 1 ? fm.p1Answers : fm.p2Answers;

  if (answers[qIdx] !== null) return;

  answers[qIdx] = -1; // no match

  const textEl = $('fm-ans-text-' + player + '-' + qIdx);
  const ptsEl  = $('fm-ans-pts-'  + player + '-' + qIdx);
  if (textEl) textEl.textContent = 'NO MATCH';
  if (ptsEl)  ptsEl.textContent  = '0';

  const tile = $('fm-tile-' + player + '-' + qIdx);
  if (tile) tile.classList.add('revealed', 'no-match');

  playSound('wrong');
  syncState();
}

function updateFastMoneyScore() {
  const fm    = game.fastMoney;
  const total = fm.p1Points.reduce(function(s, v) { return s + v; }, 0) +
                fm.p2Points.reduce(function(s, v) { return s + v; }, 0);
  const el = $('fm-combined-score');
  if (el) el.textContent = total;
}

function switchFastMoneyPhase() {
  if (game.state !== STATE.FAST_MONEY) return;
  pauseTimer();
  game.fastMoney.phase = 2;
  game.timerSeconds    = 25;
  updateTimerDisplay();

  const teamName = game.teams[game.fastMoney.winningTeam].name;
  const label = $('fm-phase-label');
  if (label) label.textContent = 'PLAYER 2 — ' + teamName.toUpperCase();

  showNotification('PLAYER 2 — ' + teamName.toUpperCase() + '!', 2000);
  syncState();
}

function endFastMoney() {
  if (game.state !== STATE.FAST_MONEY) return;
  pauseTimer();

  const fm    = game.fastMoney;
  const total = fm.p1Points.reduce(function(s, v) { return s + v; }, 0) +
                fm.p2Points.reduce(function(s, v) { return s + v; }, 0);
  const won   = total >= 200;

  if (won) {
    game.teams[fm.winningTeam].score += 200;
    playSound('fanfare');
  }

  transitionTo(STATE.FAST_MONEY_OVER);

  const teamName = game.teams[fm.winningTeam].name;
  $('fmo-team-name').textContent  = teamName;
  $('fmo-combined-score').textContent = total + ' POINTS';
  $('fmo-result-text').textContent = won
    ? '✅ 200 REACHED! +200 BONUS ADDED!'
    : '❌ Did not reach 200 — no bonus.';
  $('fmo-result-text').className = 'fmo-result-text ' + (won ? 'fmo-win' : 'fmo-lose');

  syncState();
}

// ─────────────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────────────

function startGame() {
  const t1 = $('input-team1').value.trim() || 'Team 1';
  const t2 = $('input-team2').value.trim() || 'Team 2';
  game.teams[0].name = t1; game.teams[0].score = 0;
  game.teams[1].name = t2; game.teams[1].score = 0;
  game.currentRound  = 0;
  $('team-name-0').textContent = t1;
  $('team-name-1').textContent = t2;
  startRound(0);
}

function init() {
  SURVEYS = loadSurveys();

  // Lobby
  $('btn-start').addEventListener('click', function() {
    getAudioCtx();
    transitionTo(STATE.SETUP);
    setTimeout(function() { $('input-team1').focus(); }, 80);
  });

  // Setup
  $('btn-play').addEventListener('click', startGame);
  $('btn-back-lobby').addEventListener('click', function() { transitionTo(STATE.LOBBY); });
  $('input-team1').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') $('input-team2').focus();
  });
  $('input-team2').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') startGame();
  });

  // Open host window button
  $('btn-open-host').addEventListener('click', openHostWindow);

  // Round over screen buttons
  $('btn-ro-next').addEventListener('click', nextRound);
  $('btn-ro-end').addEventListener('click', function() {
    if (game.currentRound >= SURVEYS.length - 1) {
      startFastMoney();
    } else {
      endGame();
    }
  });

  // Fast Money Over
  $('btn-fmo-end').addEventListener('click', endGame);

  // Game over
  $('btn-play-again').addEventListener('click', resetGame);

  // Listen for commands from the host window
  window.addEventListener('storage', handleStorageEvent);

  transitionTo(STATE.LOBBY);
}

document.addEventListener('DOMContentLoaded', init);
