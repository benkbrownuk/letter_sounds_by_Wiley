let currentUser = null;
let lettersData = [];
let cvcData = [];

const app = document.getElementById("app");

// Diagnostic: Check if backend is reachable
async function checkBackendStatus() {
  try {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "test", password: "test" })
    });
    console.log("Backend is reachable. Status:", res.status);
  } catch (err) {
    console.warn("Backend unreachable:", err.message);
  }
}

// Check backend on page load
checkBackendStatus();

function renderLogin() {
  app.innerHTML = `
    <div class="card">
      <h1>Wiley Teaches Reading & Phonics</h1>
      <h2>Login / Register</h2>
      <input id="username" placeholder="Username"><br><br>
      <input id="password" type="password" placeholder="Password"><br><br>
      <label>Grade:</label><br>
      <select id="grade">
        <option value="K">Kindergarten</option>
        <option value="1">Grade 1</option>
        <option value="2">Grade 2</option>
        <option value="3">Grade 3</option>
        <option value="4">Grade 4</option>
        <option value="5">Grade 5</option>
      </select><br><br>
      <div class="button" onclick="handleRegister()">Register</div>
      <div class="button secondary" onclick="handleLogin()">Login</div>
    </div>
  `;
}

async function handleRegister() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const grade = document.getElementById("grade").value;
  if (!username || !password) {
    alert("Enter username and password.");
    return;
  }
  console.log("Attempting to register:", { username, grade });
  const res = await apiPost("/auth/register", { username, password, grade });
  console.log("Registration response:", res);
  if (res.error) {
    alert(res.error);
    return;
  }
  currentUser = res;
  renderHome();
}

async function handleLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  if (!username || !password) {
    alert("Enter username and password.");
    return;
  }
  console.log("Attempting to login:", { username });
  const res = await apiPost("/auth/login", { username, password });
  console.log("Login response:", res);
  if (res.error) {
    alert(res.error);
    return;
  }
  currentUser = res;
  renderHome();
}

function logout() {
  currentUser = null;
  renderLogin();
}

function renderHome() {
  app.innerHTML = `
    <div class="card">
      <h1>Hi, ${currentUser.username} (Grade ${currentUser.grade})</h1>
      <p>Select what you want to do:</p>
      <div>
        <div class="button" onclick="renderPlay()">Play</div>
        <div class="button" onclick="renderReports()">Reports</div>
        <div class="button secondary" onclick="logout()">Logout</div>
      </div>
    </div>
  `;
}

function renderPlay() {
  app.innerHTML = `
    <div class="card">
      <h2>Choose a mode</h2>
      <div class="button" onclick="startLetterSoundMatch()">Letters & Sounds</div>
      <div class="button" onclick="startCvcGame()">CVC Words</div>
      <div class="button" onclick="renderHome()">Back</div>
    </div>
  `;
}

function renderReports() {
  app.innerHTML = `
    <div class="card">
      <h2>Reports</h2>
      <p>Download your latest session report as a PDF.</p>
      <div class="button" onclick="downloadReport()">Download PDF</div>
      <div class="button secondary" onclick="renderHome()">Back</div>
    </div>
  `;
}

async function downloadReport() {
  const url = `http://localhost:8080/api/report/${currentUser.id}?studentName=${encodeURIComponent(currentUser.username)}&grade=${currentUser.grade}`;
  window.open(url, "_blank");
}

// LETTER SOUND MATCH

let currentLetterIndex = 0;

async function startLetterSoundMatch() {
  lettersData = await fetch("data/letters.json").then(r => r.json());
  currentLetterIndex = 0;
  showLetterSoundQuestion();
}

function showLetterSoundQuestion() {
  const letter = lettersData[currentLetterIndex];

  app.innerHTML = `
    <div class="card">
      <h2>Letter Sound Match</h2>
      <h1>${letter.letter}</h1>
      <div class="button" onclick="playLetterSound()">Play Sound 🔊</div>
      <div class="options-row" id="options"></div>
      <div class="button secondary" onclick="renderPlay()">Back</div>
    </div>
  `;

  const optionsDiv = document.getElementById("options");
  const options = [letter.letter];
  while (options.length < 3 && options.length < lettersData.length) {
    const rand = lettersData[Math.floor(Math.random() * lettersData.length)].letter;
    if (!options.includes(rand)) options.push(rand);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement("div");
    btn.className = "button";
    btn.textContent = opt;
    btn.onclick = () => checkLetterAnswer(opt, letter.letter);
    optionsDiv.appendChild(btn);
  });

  window._currentLetterSound = letter.audio_sound;
}

function playLetterSound() {
  if (window._currentLetterSound) {
    const audio = new Audio(window._currentLetterSound);
    audio.play();
  }
}

function checkLetterAnswer(selected, correct) {
  if (selected === correct) {
    alert("Great job!");
  } else {
    alert("Try again. The correct letter was " + correct);
  }
  currentLetterIndex = (currentLetterIndex + 1) % lettersData.length;
  showLetterSoundQuestion();
}

// SIMPLE CVC GAME

let currentCvcIndex = 0;

async function startCvcGame() {
  cvcData = await fetch("data/cvc_words.json").then(r => r.json());
  currentCvcIndex = 0;
  showCvcQuestion();
}

function showCvcQuestion() {
  const item = cvcData[currentCvcIndex];

  app.innerHTML = `
    <div class="card">
      <h2>CVC Blending</h2>
      <p>Listen to the sounds, then choose the word.</p>
      <div class="button" onclick="playCvcSegmented()">Play Segmented 🔊</div>
      <div class="button" onclick="playCvcBlended()">Play Word 🔊</div>
      <div class="options-row" id="cvc-options"></div>
      <div class="button secondary" onclick="renderPlay()">Back</div>
    </div>
  `;

  const optionsDiv = document.getElementById("cvc-options");
  const options = [item.word];
  while (options.length < 3 && options.length < cvcData.length) {
    const rand = cvcData[Math.floor(Math.random() * cvcData.length)].word;
    if (!options.includes(rand)) options.push(rand);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement("div");
    btn.className = "button";
    btn.textContent = opt;
    btn.onclick = () => checkCvcAnswer(opt, item.word);
    optionsDiv.appendChild(btn);
  });

  window._currentCvc = item;
}

function playCvcSegmented() {
  const item = window._currentCvc;
  if (!item) return;
  // For now, just use TTS to say the word slowly; you can swap to phoneme-based later
  speak(item.word.split("").join(" "));
}

function playCvcBlended() {
  const item = window._currentCvc;
  if (!item) return;
  playBlendedWord(item.word);
}

function checkCvcAnswer(selected, correct) {
  if (selected === correct) {
    alert("Nice blending!");
  } else {
    alert("Not quite. The word was " + correct);
  }
  currentCvcIndex = (currentCvcIndex + 1) % cvcData.length;
  showCvcQuestion();
}

// INITIAL RENDER
renderLogin();
