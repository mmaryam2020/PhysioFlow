// PhysioFlow — Refined & Audited
const exerciseLibrary = [
  { id: 1, title: 'Dead Bug',             image: 'assets/dead_bug.png',            category: 'Lower Back & Core' },
  { id: 2, title: 'Bird-Dog',             image: 'assets/bird_dog.png',            category: 'Lower Back & Core' },
  { id: 3, title: 'Glute Bridge',         image: 'assets/glute_bridge.png',        category: 'Lower Back & Core' },
  { id: 4, title: 'Pelvic Tilts',         image: 'assets/pelvic_tilt.png',         category: 'Lower Back & Core' },
  { id: 5, title: 'Clamshells',           image: 'assets/clamshell.png',           category: 'Hip & Glute' },
  { id: 6, title: 'Side-Lying Abduction', image: 'assets/side_lying_abduction.png',category: 'Hip & Glute' },
  { id: 7, title: 'Ankle Pumps',          image: 'assets/ankle_pumps.png',         category: 'Ankle & Foot' },
  { id: 8, title: "Child's Pose",         image: 'assets/childs_pose.png',         category: 'Mobility' },
];

const CATEGORIES = ['All', 'Lower Back & Core', 'Hip & Glute', 'Ankle & Foot', 'Mobility'];
let activeCategory = 'All';

// State
let state = JSON.parse(localStorage.getItem('physioFlowState_v3')) || {
  currentView: 'dashboard',
  role: 'patient', // 'patient' or 'physio'
  draftProgram: [],
  currentProgram: null,
  activeWorkout: null,
  stats: { totalMinutes: 0, sessions: 0, streak: 0, totalExercises: 0, weeklySessions: 0, monthlySessions: 0, lastCompletionDate: null },
  settings: { reminderTime: '' }
};

let timerInterval = null;
let currentTimerSeconds = 0;
let isTimerPaused = false;

const save = () => localStorage.setItem('physioFlowState_v3', JSON.stringify(state));

// Rendering
window.render = () => {
  const app = document.getElementById('app');
  if (!app) return;
  
  app.innerHTML = '';
  switch (state.currentView) {
    case 'dashboard': renderDashboard(); break;
    case 'builder':   renderBuilder();   break;
    case 'configuration': renderConfiguration(); break;
    case 'workout':   renderWorkout();   break;
    case 'settings':  renderSettings();  break;
    default: renderDashboard();
  }
  save();
};

const header = (left, title) => `
  <header class="app-header">
    <div style="display:flex; align-items:center; gap:16px;">
      ${left}
      <h1>${title}</h1>
    </div>
    <div class="role-badge">${state.role === 'physio' ? 'CLINICIAN' : 'PATIENT'}</div>
  </header>
`;

const nav = (active) => `
  <nav class="bottom-nav glass-card" style="bottom: 20px; width: calc(100% - 40px); border-radius: 99px; max-width: 440px;">
    <div class="nav-item ${active==='home'?'active':''}" onclick="window.goToView('dashboard')">
      <div class="nav-label">Home</div>
    </div>
    ${state.role === 'physio' ? `
    <div class="nav-item ${active==='physio'?'active':''}" onclick="window.goToView('builder')">
      <div class="nav-label">Library</div>
    </div>
    ` : ''}
    <div class="nav-item ${active==='settings'?'active':''}" onclick="window.goToView('settings')">
      <div class="nav-label">Settings</div>
    </div>
  </nav>
`;

function renderDashboard() {
  document.getElementById('app').innerHTML = `
    ${header('', 'PhysioFlow')}
    <div class="content">
      <div class="card glass-card" style="margin-top:20px; background: linear-gradient(135deg, rgba(46, 139, 87, 0.1), rgba(255, 255, 255, 0.7)); border: 1px solid rgba(46, 139, 87, 0.2);">
        <h2 style="font-family: 'Outfit', sans-serif; font-size: 24px; margin-bottom: 4px;">Good ${new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, Andres</h2>
        <p style="font-size:14px; color: var(--text-muted);">Ready for your recovery session today?</p>
      </div>

      <h3>Activity Overview</h3>
      <div class="stats-row">
        <div class="stat-widget glass-card">
          <div class="stat-value">${state.stats.sessions}</div>
          <div class="stat-label">TOTAL</div>
        </div>
        <div class="stat-widget glass-card">
          <div class="stat-value">${state.stats.streak}d</div>
          <div class="stat-label">STREAK</div>
        </div>
        <div class="stat-widget glass-card">
          <div class="stat-value">${state.stats.totalMinutes}m</div>
          <div class="stat-label">TIME</div>
        </div>
      </div>
      ${state.stats.lastCompletionDate ? `
      <div style="text-align:center; margin-top:12px; font-size:12px; color:var(--text-muted);">
        Last session: ${new Date(state.stats.lastCompletionDate).toLocaleDateString()}
      </div>
      ` : ''}

      <h3>My Program</h3>
      ${state.currentProgram ? `
        <div class="card">
          <h2 style="font-size:18px; margin-bottom:4px;">${state.currentProgram.name}</h2>
          <p style="color:var(--text-muted); font-size:13px; margin-bottom:16px;">${state.currentProgram.exercises.length} exercises</p>
          <button class="btn-primary" onclick="window.startWorkout()">Start Program</button>
        </div>
      ` : `
        <div class="card" style="text-align:center; padding:40px 20px;">
          <p style="color:var(--text-muted); margin-bottom:16px;">No program assigned.</p>
          ${state.role === 'physio' ? '<button class="btn-primary" onclick="window.goToView(\'builder\')">Build Program</button>' : ''}
        </div>
      `}
      
      <div style="margin-top:40px; text-align:center;">
        <button onclick="window.toggleRole()" style="background:none; border:none; color:var(--text-muted); font-size:12px; text-decoration:underline; cursor:pointer;">
          Switch to ${state.role==='patient'?'Physio':'Patient'}
        </button>
      </div>
    </div>
    ${nav('home')}
  `;
}

function renderSettings() {
  document.getElementById('app').innerHTML = `
    ${header('', 'Settings')}
    <div class="content">
      <div class="card" style="margin-top:20px;">
        <h3 style="margin-top:0;">Daily Reminder</h3>
        <p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">Set a time to be reminded to do your exercises. (Local device only)</p>
        <input type="time" id="reminder-time" value="${state.settings.reminderTime}" style="padding:10px; border:1px solid var(--outline-variant); border-radius:8px; width:100%; margin-bottom:16px;">
        <button class="btn-primary" onclick="window.saveReminder()">Save Reminder</button>
      </div>
    </div>
    ${nav('settings')}
  `;
}

function renderBuilder() {
  const filtered = activeCategory === 'All' ? exerciseLibrary : exerciseLibrary.filter(e => e.category === activeCategory);
  
  document.getElementById('app').innerHTML = `
    ${header('', 'Library')}
    <div class="content">
      <h3 style="margin-top:20px;">Body Area</h3>
      <div class="category-grid">
        ${CATEGORIES.map(cat => `
          <div class="chip ${activeCategory===cat?'active':''}" onclick="window.setCategory('${cat}')">${cat}</div>
        `).join('')}
      </div>

      <h3>Exercises</h3>
      <div style="margin-bottom:120px;">
        ${filtered.map(ex => {
          const isSelected = state.draftProgram.some(i => i.id === ex.id);
          return `
            <div class="exercise-item card ${isSelected ? 'selected' : ''}" onclick="window.toggleSelection(${ex.id})" style="padding: 16px; display: flex; align-items: center; gap: 16px; margin-bottom: 12px; border-radius: var(--radius-md);">
              <div class="exercise-thumb" style="width: 80px; height: 80px; border-radius: var(--radius-sm);"><img src="${ex.image}"></div>
              <div style="flex:1;">
                <div style="font-family: 'Outfit', sans-serif; font-weight:600; font-size: 16px;">${ex.title}</div>
                <div style="font-size:12px; color:var(--text-muted);">${ex.category}</div>
              </div>
              <div style="width:24px; height:24px; border-radius:50%; border:2px solid var(--outline-variant); display:flex; align-items:center; justify-content:center; background:${isSelected ? 'var(--sage)' : 'transparent'}; border-color:${isSelected ? 'var(--sage)' : 'var(--outline-variant)'}">
                ${isSelected ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${state.draftProgram.length > 0 ? `
        <div class="floating-actions">
          <button class="btn-primary" onclick="window.goToView('configuration')">Configure ${state.draftProgram.length} ${state.draftProgram.length === 1 ? 'Exercise' : 'Exercises'}</button>
        </div>
      ` : ''}
    </div>
    ${nav('physio')}
  `;
}

function renderConfiguration() {
  document.getElementById('app').innerHTML = `
    ${header('<button class="icon-btn" onclick="window.goToView(\'builder\')" style="font-size:24px;">←</button>', 'Configure')}
    <div class="content" style="padding-bottom:120px;">
      <div class="card" style="margin-top:20px;">
        <label style="font-size:12px; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Program Name</label>
        <input type="text" id="prog-name" value="Daily Recovery" style="width:100%; padding:8px 0; border:none; border-bottom:2px solid var(--sage-light); font-size:18px; font-weight:700; outline:none; margin-top:8px;">
      </div>

      ${state.draftProgram.map((item, idx) => {
        const ex = exerciseLibrary.find(e => e.id === item.id);
        return `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h4 style="font-size:16px; margin:0;">${idx+1}. ${ex.title}</h4>
              <div style="display:flex; gap:8px;">
                ${idx > 0 ? `<button onclick="window.moveExercise(${idx}, -1)" style="border:none;background:var(--sage-surface);border-radius:4px;padding:4px 8px;cursor:pointer;">↑</button>` : ''}
                ${idx < state.draftProgram.length - 1 ? `<button onclick="window.moveExercise(${idx}, 1)" style="border:none;background:var(--sage-surface);border-radius:4px;padding:4px 8px;cursor:pointer;">↓</button>` : ''}
                <button onclick="window.removeExercise(${idx})" style="border:none;background:#fee2e2;color:#ef4444;border-radius:4px;padding:4px 8px;cursor:pointer;">✕</button>
              </div>
            </div>
            
            <div style="margin-bottom:12px;">
              <label style="font-size:11px; font-weight:600;">Type</label>
              <select onchange="window.updateDraft(${idx}, 'type', this.value); window.render();" style="width:100%; padding:8px; border-radius:6px; border:1px solid var(--outline-variant); margin-top:4px;">
                <option value="reps" ${item.type === 'reps' ? 'selected' : ''}>Reps Based</option>
                <option value="time" ${item.type === 'time' ? 'selected' : ''}>Time Based (Hold)</option>
              </select>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
              <div>
                <label style="font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Sets</label>
                <input type="number" value="${item.sets}" onchange="window.updateDraft(${idx}, 'sets', this.value)" style="width:100%; padding:10px; border:1px solid var(--outline-variant); border-radius:8px; font-weight:700; font-size:16px; text-align:center; margin-top:4px; outline:none;">
              </div>
              <div>
                <label style="font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">${item.type === 'time' ? 'Hold Time (s)' : 'Reps'}</label>
                <input type="number" value="${item.type === 'time' ? item.holdTime : item.reps}" onchange="window.updateDraft(${idx}, '${item.type === 'time' ? 'holdTime' : 'reps'}', this.value)" style="width:100%; padding:10px; border:1px solid var(--outline-variant); border-radius:8px; font-weight:700; font-size:16px; text-align:center; margin-top:4px; outline:none;">
              </div>
            </div>
            
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
              <div>
                <label style="font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Rest (s)</label>
                <input type="number" value="${item.restTime}" onchange="window.updateDraft(${idx}, 'restTime', this.value)" style="width:100%; padding:10px; border:1px solid var(--outline-variant); border-radius:8px; font-weight:700; font-size:16px; text-align:center; margin-top:4px; outline:none;">
              </div>
              <div>
                <label style="font-size:10px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Notes</label>
                <input type="text" placeholder="Optional notes" value="${item.notes}" onchange="window.updateDraft(${idx}, 'notes', this.value)" style="width:100%; padding:10px; border:1px solid var(--outline-variant); border-radius:8px; font-size:14px; margin-top:4px; outline:none;">
              </div>
            </div>
          </div>
        `;
      }).join('')}

      <div class="floating-actions" style="bottom: 20px;">
        <button class="btn-primary" onclick="window.saveProgram()">Save Program</button>
      </div>
    </div>
  `;
}

function renderWorkout() {
  const w = state.activeWorkout;
  const current = w.exercises[w.index];
  const ex = exerciseLibrary.find(e => e.id === current.id);
  
  if (w.phase === 'rest') {
    document.getElementById('app').innerHTML = `
      <div class="rest-screen">
        <div class="content">
          <h2 style="font-size:32px; margin-bottom:16px;">Rest</h2>
          <div class="rest-timer-value">${currentTimerSeconds}</div>
          <div class="rest-label">Next up: ${w.set < current.sets ? 'Next Set' : 'Next Exercise'}</div>
          
          <div style="display:flex; gap:16px; width:100%; max-width:300px;">
             <button class="btn-primary btn-rest-secondary" onclick="window.toggleTimer()">${isTimerPaused ? 'Resume' : 'Pause'}</button>
             <button class="btn-primary btn-rest-primary" onclick="window.skipRest()">Skip Rest</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const isTimeBased = current.type === 'time';

  document.getElementById('app').innerHTML = `
    <div class="workout-screen">
      <button class="icon-btn" onclick="window.endWorkout()" style="position:absolute; top:20px; left:20px; font-size:24px; z-index:100;">✕</button>
      
      <div class="exercise-display-card workout-header-image">
        <img src="${ex.image}">
      </div>

      <div class="content" style="padding-top:24px; display:flex; flex-direction:column; align-items:center; flex:1;">
        <h2 class="workout-title">${ex.title}</h2>
        <div class="workout-subtitle">Set ${w.set} of ${current.sets}</div>
        ${current.notes ? `<div class="workout-notes-chip">${current.notes}</div>` : ''}

        ${isTimeBased ? `
          <div class="workout-reps">${currentTimerSeconds}</div>
          <div class="workout-reps-label">SECONDS LEFT</div>
        ` : `
          <div class="workout-reps">${current.reps}</div>
          <div class="workout-reps-label">REPS</div>
        `}

        <div class="workout-controls">
          ${isTimeBased ? `
             <button class="btn-secondary" onclick="window.toggleTimer()" style="flex:1;">${isTimerPaused ? 'Resume' : 'Pause'}</button>
             <button class="btn-primary" onclick="window.completeSet()" style="flex:1;">Complete</button>
          ` : `
             <button class="btn-primary" onclick="window.completeSet()" style="flex:1;">Complete Set</button>
          `}
        </div>
      </div>
    </div>
  `;
}

// Functions
window.goToView = (v) => { state.currentView = v; window.render(); };
window.setCategory = (c) => { activeCategory = c; window.render(); };
window.toggleSelection = (id) => {
  const idx = state.draftProgram.findIndex(i => i.id === id);
  if (idx > -1) {
    state.draftProgram.splice(idx, 1);
  } else {
    state.draftProgram.push({ id, type: 'reps', sets: 3, reps: 10, holdTime: 30, restTime: 30, notes: '' });
  }
  window.render();
};
window.updateDraft = (i, k, v) => { 
  if (k === 'type' || k === 'notes') {
    state.draftProgram[i][k] = v; 
  } else {
    state.draftProgram[i][k] = parseInt(v) || 0; 
  }
};
window.removeExercise = (i) => { state.draftProgram.splice(i, 1); window.render(); };
window.moveExercise = (i, dir) => {
  const item = state.draftProgram.splice(i, 1)[0];
  state.draftProgram.splice(i + dir, 0, item);
  window.render();
};

window.saveProgram = () => {
  const nameInput = document.getElementById('prog-name');
  state.currentProgram = { name: nameInput ? nameInput.value : 'My Program', exercises: [...state.draftProgram] };
  state.draftProgram = [];
  state.currentView = 'dashboard';
  window.render();
};

window.saveReminder = () => {
  state.settings.reminderTime = document.getElementById('reminder-time').value;
  alert('Reminder saved! (Note: Local browser notification feature is simulated)');
  window.render();
};

window.startWorkout = () => {
  if (!state.currentProgram || state.currentProgram.exercises.length === 0) return;
  state.activeWorkout = { 
    name: state.currentProgram.name, 
    exercises: state.currentProgram.exercises, 
    index: 0, 
    set: 1, 
    phase: 'active',
    startTime: Date.now() 
  };
  state.currentView = 'workout';
  setupTimerForPhase();
  window.render();
};

function setupTimerForPhase() {
  const w = state.activeWorkout;
  const current = w.exercises[w.index];
  
  if (timerInterval) clearInterval(timerInterval);
  
  if (w.phase === 'rest') {
    currentTimerSeconds = current.restTime;
    isTimerPaused = false;
    if (currentTimerSeconds > 0) {
      startInterval();
    } else {
      window.skipRest();
    }
  } else if (w.phase === 'active' && current.type === 'time') {
    currentTimerSeconds = current.holdTime;
    isTimerPaused = false;
    startInterval();
  }
}

function startInterval() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!isTimerPaused) {
      if (currentTimerSeconds > 0) {
        currentTimerSeconds--;
        window.render();
      } else {
        clearInterval(timerInterval);
        if (state.activeWorkout.phase === 'rest') {
          window.skipRest();
        } else {
          // Time based exercise finished
        }
      }
    }
  }, 1000);
}

window.toggleTimer = () => {
  isTimerPaused = !isTimerPaused;
  window.render();
};

window.completeSet = () => {
  if (timerInterval) clearInterval(timerInterval);
  state.stats.totalExercises++;
  
  const w = state.activeWorkout;
  const current = w.exercises[w.index];
  
  // Decide what's next: rest or done
  if (w.set < current.sets || w.index < w.exercises.length - 1) {
    if (current.restTime > 0) {
      w.phase = 'rest';
      setupTimerForPhase();
      window.render();
    } else {
      window.skipRest();
    }
  } else {
    finishWorkout();
  }
};

window.skipRest = () => {
  if (timerInterval) clearInterval(timerInterval);
  const w = state.activeWorkout;
  const current = w.exercises[w.index];
  
  if (w.set < current.sets) {
    w.set++;
    w.phase = 'active';
  } else if (w.index < w.exercises.length - 1) {
    w.index++;
    w.set = 1;
    w.phase = 'active';
  } else {
    finishWorkout();
    return;
  }
  setupTimerForPhase();
  window.render();
};

function finishWorkout() {
  if (timerInterval) clearInterval(timerInterval);
  
  const now = new Date();
  const durationMinutes = Math.round((Date.now() - state.activeWorkout.startTime) / 60000);
  
  state.stats.sessions++;
  state.stats.weeklySessions++;
  state.stats.monthlySessions++;
  state.stats.totalMinutes += durationMinutes || 1; // At least 1 min
  
  // Streak Logic
  if (state.stats.lastCompletionDate) {
    const lastDate = new Date(state.stats.lastCompletionDate);
    const diffDays = Math.floor((now - lastDate.setHours(0,0,0,0)) / 86400000);
    
    if (diffDays === 1) {
      state.stats.streak++;
    } else if (diffDays > 1) {
      state.stats.streak = 1;
    }
    // If diffDays === 0, streak stays same (already worked out today)
  } else {
    state.stats.streak = 1;
  }
  
  state.stats.lastCompletionDate = now.toISOString();
  state.currentView = 'dashboard';
  state.activeWorkout = null;
  window.render();
}

window.toggleRole = () => { state.role = state.role==='patient'?'physio':'patient'; window.render(); };
window.endWorkout = () => { 
  if(confirm('End session? Your progress for this session will be lost.')){ 
    if (timerInterval) clearInterval(timerInterval);
    state.activeWorkout = null;
    state.currentView='dashboard'; 
    window.render(); 
  } 
};

window.render();
