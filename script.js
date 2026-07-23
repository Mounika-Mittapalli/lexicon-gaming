// ---------- Word list ----------
// Curated 5-letter words used both as possible answers and accepted guesses.
const WORDS = [
  "ABOUT","ABOVE","ABUSE","ACTOR","ACUTE","ADMIT","ADOPT","ADULT","AFTER","AGAIN",
  "AGENT","AGREE","AHEAD","ALARM","ALBUM","ALERT","ALIKE","ALIVE","ALLOW","ALONE",
  "ALONG","ALTER","AMONG","ANGER","ANGLE","ANGRY","APART","APPLE","APPLY","ARENA",
  "ARGUE","ARISE","ARRAY","ASIDE","ASSET","AVOID","AWAKE","AWARD","AWARE","BADLY",
  "BAKER","BASIC","BEACH","BEGAN","BEGIN","BEING","BELOW","BENCH","BIRTH","BLACK",
  "BLAME","BLANK","BLAST","BLEND","BLESS","BLIND","BLOCK","BLOOD","BOARD","BOAST",
  "BONUS","BOOST","BOUND","BRAIN","BRAND","BRAVE","BREAD","BREAK","BRICK","BRIDE",
  "BRIEF","BRING","BROAD","BROKE","BROWN","BUILD","BUILT","BUYER","CABIN","CABLE",
  "CANDY","CARGO","CARRY","CATCH","CAUSE","CHAIN","CHAIR","CHALK","CHAOS","CHARM",
  "CHART","CHASE","CHEAP","CHECK","CHESS","CHEST","CHIEF","CHILD","CHOSE","CIVIL",
  "CLAIM","CLASS","CLEAN","CLEAR","CLICK","CLIFF","CLIMB","CLOCK","CLOSE","CLOUD",
  "COACH","COAST","COULD","COUNT","COURT","COVER","CRAFT","CRASH","CRAZY","CREAM",
  "CRIME","CROSS","CROWD","CROWN","CRUEL","CRUSH","CURVE","CYCLE","DAILY","DANCE",
  "DEALT","DEATH","DEBUT","DELAY","DEPTH","DIRTY","DOUBT","DOZEN","DRAFT","DRAMA",
  "DREAM","DRESS","DRIED","DRIFT","DRINK","DRIVE","DROVE","DYING","EAGER","EARLY",
  "EARTH","EIGHT","ELITE","EMPTY","ENJOY","ENTER","ENTRY","EQUAL","ERROR","EVENT",
  "EVERY","EXACT","EXIST","EXTRA","FAITH","FALSE","FAULT","FIBER","FIELD","FIFTH",
  "FIGHT","FINAL","FIRST","FIXED","FLAME","FLASH","FLEET","FLOOR","FLUID","FOCUS",
  "FORCE","FORTH","FOUND","FRAME","FRESH","FRONT","FROST","FRUIT","GHOST","GIANT",
  "GLASS","GLOBE","GLORY","GRACE","GRADE","GRAND","GRANT","GRAPH","GRASP","GRASS",
  "GREAT","GREEN","GRIEF","GRILL","GROSS","GROUP","GROWN","GUARD","GUESS","GUEST",
  "GUIDE","HAPPY","HARSH","HASTE","HEART","HEAVY","HONOR","HORSE","HOTEL","HOUSE",
  "HUMAN","HUMOR","IDEAL","IMAGE","INDEX","INNER","INPUT","ISSUE","IVORY","JOINT",
  "JUDGE","JUICE","KNIFE","KNOWN","LABEL","LARGE","LASER","LATER","LAUGH","LAYER",
  "LEARN","LEAST","LEAVE","LEGAL","LEMON","LEVEL","LIGHT","LIMIT","LOGIC","LOOSE",
  "LOWER","LOYAL","LUCKY","LUNCH","MAJOR","MAKER","MARCH","MATCH","MAYBE","MEDAL",
  "MEDIA","MERIT","METAL","MIGHT","MINOR","MINUS","MODEL","MORAL","MOTOR","MOUNT",
  "MOUSE","MOUTH","MOVIE","MUSIC","NAIVE","NAKED","NIGHT","NOBLE","NOISE","NORTH",
  "NOVEL","NURSE","OCCUR","OCEAN","OFFER","OFTEN","OPERA","ORBIT","ORDER","OTHER",
  "OUGHT","OUTER","OWNER","PAINT","PANEL","PAPER","PARTY","PATCH","PAUSE","PEACE",
  "PHASE","PHOTO","PIANO","PIECE","PILOT","PITCH","PIVOT","PLACE","PLAIN","PLANE",
  "PLANT","PLATE","POINT","POUND","POWER","PRESS","PRICE","PRIDE","PRIME","PRINT",
  "PRIOR","PRIZE","PROOF","PROUD","PROVE","QUEEN","QUERY","QUICK","QUIET","QUITE",
  "RADIO","RAISE","RANGE","RAPID","RATIO","REACH","READY","REALM","REBEL","REFER",
  "RELAX","REPLY","RIGHT","RIVAL","RIVER","ROBOT","ROUGH","ROUND","ROUTE","ROYAL",
  "RURAL","SCALE","SCENE","SCOPE","SCORE","SENSE","SERVE","SEVEN","SHADE","SHAPE",
  "SHARE","SHARP","SHEET","SHELF","SHIFT","SHINE","SHIRT","SHOCK","SHORE","SHORT",
  "SIGHT","SILLY","SINCE","SIXTH","SKILL","SLEEP","SLICE","SMALL","SMART","SMILE",
  "SMOKE","SOLAR","SOLID","SOLVE","SORRY","SOUND","SOUTH","SPACE","SPARE","SPARK",
  "SPEAK","SPEED","SPEND","SPENT","SPINE","SPIRE","SPLIT","SPOKE","SPORT","STAFF",
  "STAGE","STAKE","STAND","START","STATE","STEAM","STEEL","STEEP","STEER","STICK",
  "STIFF","STILL","STOCK","STONE","STORE","STORM","STORY","STOVE","STUDY","STUFF",
  "STYLE","SUGAR","SUPER","SWEET","TABLE","TAKEN","TASTE","TEACH","THANK","THEME",
  "THERE","THESE","THICK","THING","THINK","THIRD","THOSE","THREE","THROW","TIGER",
  "TIGHT","TITLE","TODAY","TOPIC","TOTAL","TOUCH","TOUGH","TOWER","TRACE","TRACK",
  "TRADE","TRAIL","TRAIN","TREAT","TREND","TRIAL","TRIBE","TRICK","TRIED","TRUCK",
  "TRULY","TRUST","TRUTH","TWICE","UNCLE","UNDUE","UNION","UNITY","UNTIL","UPPER",
  "UPSET","URBAN","USAGE","USUAL","VALID","VALUE","VIDEO","VIRUS","VISIT","VITAL",
  "VOCAL","VOICE","WASTE","WATCH","WATER","WHEEL","WHERE","WHICH","WHILE","WHITE",
  "WHOLE","WHOSE","WOMAN","WORLD","WORRY","WORSE","WORTH","WOULD","WOUND","WRITE",
  "WRONG","YIELD","YOUNG","YOUTH"
];

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;
const ANSWER = WORDS[Math.floor(Math.random() * WORDS.length)];

let currentRow = 0;
let currentGuess = "";
let gameOver = false;

const stats = {
  played: 0,
  wins: 0,
  streak: 0,
  bestStreak: 0,
  distribution: [0, 0, 0, 0, 0, 0]
};

// ---------- Board setup ----------
const boardEl = document.getElementById("board");
const messageEl = document.getElementById("message");

for (let r = 0; r < MAX_GUESSES; r++) {
  const row = document.createElement("div");
  row.className = "board-row";
  row.id = `row-${r}`;
  for (let c = 0; c < WORD_LENGTH; c++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.id = `tile-${r}-${c}`;
    tile.setAttribute("data-col", c);
    row.appendChild(tile);
  }
  boardEl.appendChild(row);
}

// ---------- Keyboard setup ----------
const KEY_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","BACK"]
];

const keyboardEl = document.getElementById("keyboard");
const keyState = {};

KEY_ROWS.forEach(rowKeys => {
  const row = document.createElement("div");
  row.className = "key-row";
  rowKeys.forEach(k => {
    const btn = document.createElement("button");
    btn.className = "key" + (k === "ENTER" || k === "BACK" ? " wide" : "");
    btn.textContent = k === "BACK" ? "⌫" : (k === "ENTER" ? "Enter" : k);
    btn.id = `key-${k}`;
    btn.addEventListener("click", () => handleKey(k));
    row.appendChild(btn);
  });
  keyboardEl.appendChild(row);
});

// ---------- Input handling ----------
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("play").classList.contains("is-active")) return;
  const k = e.key.toUpperCase();
  if (k === "ENTER") handleKey("ENTER");
  else if (k === "BACKSPACE") handleKey("BACK");
  else if (/^[A-Z]$/.test(k)) handleKey(k);
});

function handleKey(k) {
  if (gameOver) return;

  if (k === "ENTER") {
    submitGuess();
    return;
  }
  if (k === "BACK") {
    currentGuess = currentGuess.slice(0, -1);
    renderCurrentRow();
    return;
  }
  if (currentGuess.length < WORD_LENGTH) {
    currentGuess += k;
    renderCurrentRow();
  }
}

function renderCurrentRow() {
  for (let c = 0; c < WORD_LENGTH; c++) {
    const tile = document.getElementById(`tile-${currentRow}-${c}`);
    const letter = currentGuess[c] || "";
    tile.textContent = letter;
    tile.classList.toggle("filled", !!letter);
  }
}

function showMessage(text, isWin) {
  messageEl.textContent = text;
  messageEl.classList.toggle("is-win", !!isWin);
}

function shakeRow(r) {
  for (let c = 0; c < WORD_LENGTH; c++) {
    document.getElementById(`tile-${r}-${c}`).classList.add("shake");
  }
  setTimeout(() => {
    for (let c = 0; c < WORD_LENGTH; c++) {
      document.getElementById(`tile-${r}-${c}`).classList.remove("shake");
    }
  }, 350);
}

function submitGuess() {
  if (currentGuess.length !== WORD_LENGTH) {
    showMessage("Not enough letters", false);
    shakeRow(currentRow);
    return;
  }
  if (!WORDS.includes(currentGuess)) {
    showMessage("Not in word list", false);
    shakeRow(currentRow);
    return;
  }

  const result = evaluateGuess(currentGuess, ANSWER);
  paintRow(currentRow, currentGuess, result);
  updateKeyboard(currentGuess, result);

  if (currentGuess === ANSWER) {
    gameOver = true;
    showMessage("Solved!", true);
    recordResult(true, currentRow + 1);
  } else if (currentRow === MAX_GUESSES - 1) {
    gameOver = true;
    showMessage(`The word was ${ANSWER}`, false);
    recordResult(false, null);
  } else {
    showMessage("", false);
  }

  currentRow++;
  currentGuess = "";
}

function evaluateGuess(guess, answer) {
  const result = new Array(WORD_LENGTH).fill("absent");
  const answerLetters = answer.split("");
  const used = new Array(WORD_LENGTH).fill(false);

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answerLetters[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  }
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;
    const idx = answerLetters.findIndex((ch, j) => ch === guess[i] && !used[j]);
    if (idx !== -1) {
      result[i] = "present";
      used[idx] = true;
    }
  }
  return result;
}

function paintRow(r, guess, result) {
  for (let c = 0; c < WORD_LENGTH; c++) {
    const tile = document.getElementById(`tile-${r}-${c}`);
    setTimeout(() => {
      tile.classList.add("reveal", result[c]);
    }, c * 90);
  }
}

const KEY_PRIORITY = { absent: 0, present: 1, correct: 2 };

function updateKeyboard(guess, result) {
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letter = guess[i];
    const newState = result[i];
    const current = keyState[letter];
    if (!current || KEY_PRIORITY[newState] > KEY_PRIORITY[current]) {
      keyState[letter] = newState;
      const btn = document.getElementById(`key-${letter}`);
      if (btn) {
        btn.classList.remove("correct", "present", "absent");
        btn.classList.add(newState);
      }
    }
  }
}

// ---------- Stats (in-memory only, resets on reload) ----------
function recordResult(won, guessCount) {
  stats.played++;
  if (won) {
    stats.wins++;
    stats.streak++;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
    stats.distribution[guessCount - 1]++;
  } else {
    stats.streak = 0;
  }
  renderStats();
}

function renderStats() {
  document.getElementById("stat-played").textContent = stats.played;
  document.getElementById("stat-winpct").textContent =
    stats.played === 0 ? 0 : Math.round((stats.wins / stats.played) * 100);
  document.getElementById("stat-streak").textContent = stats.streak;
  document.getElementById("stat-best").textContent = stats.bestStreak;

  const distEl = document.getElementById("distribution");
  distEl.innerHTML = "";
  const maxVal = Math.max(1, ...stats.distribution);
  stats.distribution.forEach((count, i) => {
    const row = document.createElement("div");
    row.className = "dist-row";

    const label = document.createElement("span");
    label.className = "dist-label";
    label.textContent = i + 1;

    const wrap = document.createElement("div");
    wrap.className = "dist-bar-wrap";

    const bar = document.createElement("div");
    bar.className = "dist-bar";
    const isCurrentRow = gameOver && currentGuess === "" && (currentRow - 1) === i;
    if (isCurrentRow && stats.distribution[i] > 0) bar.classList.add("is-current");
    const pct = Math.max(8, (count / maxVal) * 100);
    bar.style.width = pct + "%";
    bar.textContent = count;

    wrap.appendChild(bar);
    row.appendChild(label);
    row.appendChild(wrap);
    distEl.appendChild(row);
  });
}

renderStats();

// ---------- Tabs ----------
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".panel");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    panels.forEach(p => p.classList.remove("is-active"));

    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(btn.dataset.tab).classList.add("is-active");
  });
});