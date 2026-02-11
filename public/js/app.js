// State management
let currentUser = null;
let moodEntries = [];
let selectedMood = null;
let selectedTriggers = [];
let editingEntryId = null;
let moodChart = null;
let distributionChart = null;

// Mood emojis mapping
const moodEmojis = {
  1: '😢', 2: '😞', 3: '😐', 4: '🙂', 5: '😃',
  6: '😄', 7: '🤗', 8: '🥰', 9: '🌟', 10: '🎉'
};

// DOM elements
const loginPage = document.getElementById('loginPage');
const registerPage = document.getElementById('registerPage');
const dashboard = document.getElementById('dashboard');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  setupEventListeners();
});

// Check authentication
async function checkAuth() {
  try {
    const response = await fetch('/api/auth/me');
    if (response.ok) {
      const data = await response.json();
      currentUser = data.user;
      showDashboard();
    } else {
      showLogin();
    }
  } catch (error) {
    showLogin();
  }
}

// Show pages
function showLogin() {
  loginPage.classList.remove('hidden');
  registerPage.classList.add('hidden');
  dashboard.classList.add('hidden');
}

function showRegister() {
  loginPage.classList.add('hidden');
  registerPage.classList.remove('hidden');
  dashboard.classList.add('hidden');
}

function showDashboard() {
  loginPage.classList.add('hidden');
  registerPage.classList.add('hidden');
  dashboard.classList.remove('hidden');
  document.getElementById('userName').textContent = currentUser.nama;
  
  // Set user initial
  const initial = currentUser.nama.charAt(0).toUpperCase();
  const initialElement = document.getElementById('userInitial');
  if (initialElement) {
    initialElement.textContent = initial;
  }
  
  loadMoodEntries();
  loadAnalytics();
}

// Event listeners
function setupEventListeners() {
  // Auth
  document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    showRegister();
  });

  document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
  });

  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);

  // Tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;
      switchTab(tabName);
    });
  });

  // Mood selection
  document.querySelectorAll('#moodForm .mood-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('#moodForm .mood-option').forEach(o => {
        o.classList.remove('selected', 'border-pastel-red-500');
        o.classList.add('border-gray-200');
      });
      option.classList.remove('border-gray-200');
      option.classList.add('selected', 'border-pastel-red-500');
      selectedMood = parseInt(option.dataset.mood);
      document.getElementById('selectedMood').value = selectedMood;
    });
  });

  // Trigger selection
  document.querySelectorAll('#moodForm .trigger-option').forEach(option => {
    option.addEventListener('click', () => {
      option.classList.toggle('selected');
      const trigger = option.dataset.trigger;
      if (selectedTriggers.includes(trigger)) {
        selectedTriggers = selectedTriggers.filter(t => t !== trigger);
      } else {
        selectedTriggers.push(trigger);
      }
    });
  });

  // Edit modal mood selection
  document.querySelectorAll('#editMoodScale .mood-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('#editMoodScale .mood-option').forEach(o => {
        o.classList.remove('selected', 'border-pastel-red-500');
        o.classList.add('border-gray-200');
      });
      option.classList.remove('border-gray-200');
      option.classList.add('selected', 'border-pastel-red-500');
      document.getElementById('editSelectedMood').value = option.dataset.mood;
    });
  });

  // Edit modal trigger selection
  document.querySelectorAll('#editTriggersGrid .trigger-option').forEach(option => {
    option.addEventListener('click', () => {
      option.classList.toggle('selected');
    });
  });

  // Forms
  document.getElementById('moodForm').addEventListener('submit', handleMoodSubmit);
  document.getElementById('editMoodForm').addEventListener('submit', handleEditSubmit);

  // Modal
  document.getElementById('closeEditModal').addEventListener('click', closeEditModal);
  document.getElementById('editModal').addEventListener('click', (e) => {
    if (e.target.id === 'editModal') closeEditModal();
  });
}

// Auth handlers
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      currentUser = data.user;
      showDashboard();
    } else {
      showError('loginError', data.error);
    }
  } catch (error) {
    showError('loginError', 'Terjadi kesalahan saat login');
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const nama = document.getElementById('registerNama').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      currentUser = data.user;
      showDashboard();
    } else {
      showError('registerError', data.error);
    }
  } catch (error) {
    showError('registerError', 'Terjadi kesalahan saat registrasi');
  }
}

async function handleLogout() {
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
    currentUser = null;
    moodEntries = [];
    showLogin();
  } catch (error) {
    console.error('Logout error:', error);
  }
}

// Mood entry handlers
async function handleMoodSubmit(e) {
  e.preventDefault();

  if (!selectedMood) {
    alert('Pilih mood terlebih dahulu');
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  const catatan = document.getElementById('moodNote').value;

  try {
    const response = await fetch('/api/mood', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tanggal: today,
        mood_score: selectedMood,
        catatan,
        triggers: selectedTriggers
      })
    });

    if (response.ok) {
      // Reset form
      selectedMood = null;
      selectedTriggers = [];
      document.getElementById('moodNote').value = '';
      document.querySelectorAll('#moodForm .mood-option').forEach(o => {
        o.classList.remove('selected', 'border-pastel-red-500');
        o.classList.add('border-gray-200');
      });
      document.querySelectorAll('#moodForm .trigger-option').forEach(o => {
        o.classList.remove('selected');
      });

      // Reload data
      loadMoodEntries();
      loadAnalytics();
    } else {
      alert('Gagal menyimpan mood entry');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan');
  }
}

async function loadMoodEntries() {
  try {
    const response = await fetch('/api/mood');
    const data = await response.json();
    moodEntries = data.entries;
    renderJournalList();
    updateDashboardStats();
  } catch (error) {
    console.error('Error loading entries:', error);
  }
}

function renderJournalList() {
  const container = document.getElementById('journalList');

  if (moodEntries.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
          <span class="text-4xl opacity-40">📝</span>
        </div>
        <p class="text-sm text-gray-400">Belum ada jurnal. Mulai catat moodmu hari ini!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = moodEntries.map(entry => `
    <div class="glass-card rounded-2xl p-4 md:p-5 hover:shadow-md transition-all group">
      <div class="flex justify-between items-start mb-3 gap-3">
        <div class="flex-1">
          <p class="text-sm font-medium text-gray-900">${formatDate(entry.tanggal)}</p>
          <p class="text-xs text-gray-500 mt-0.5">${new Date(entry.tanggal).toLocaleDateString('id-ID', { weekday: 'long' })}</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-3xl">${moodEmojis[entry.mood_score]}</span>
          <span class="text-sm font-semibold text-gray-700">${entry.mood_score}/10</span>
        </div>
      </div>
      ${entry.triggers && entry.triggers.length > 0 ? `
        <div class="flex flex-wrap gap-1.5 mb-3">
          ${entry.triggers.map(t => `<span class="px-2.5 py-1 bg-pastel-red-50 text-pastel-red-700 rounded-lg text-xs font-medium">${t}</span>`).join('')}
        </div>
      ` : ''}
      ${entry.catatan ? `<p class="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-2">${entry.catatan}</p>` : ''}
      <div class="flex gap-2 pt-2 border-t border-gray-100">
        <button class="px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all" onclick="editEntry(${entry.id})">Edit</button>
        <button class="px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all" onclick="deleteEntry(${entry.id})">Hapus</button>
      </div>
    </div>
  `).join('');
}

async function editEntry(id) {
  try {
    const response = await fetch(`/api/mood/${id}`);
    const data = await response.json();
    const entry = data.entry;

    // Populate edit form
    document.getElementById('editEntryId').value = entry.id;
    document.getElementById('editEntryDate').value = entry.tanggal;
    document.getElementById('editSelectedMood').value = entry.mood_score;
    document.getElementById('editMoodNote').value = entry.catatan || '';

    // Select mood
    document.querySelectorAll('#editMoodScale .mood-option').forEach(option => {
      if (parseInt(option.dataset.mood) === entry.mood_score) {
        option.classList.remove('border-gray-200');
        option.classList.add('selected', 'border-pastel-red-500');
      } else {
        option.classList.remove('selected', 'border-pastel-red-500');
        option.classList.add('border-gray-200');
      }
    });

    // Select triggers
    document.querySelectorAll('#editTriggersGrid .trigger-option').forEach(option => {
      if (entry.triggers && entry.triggers.includes(option.dataset.trigger)) {
        option.classList.add('selected');
      } else {
        option.classList.remove('selected');
      }
    });

    // Show modal
    document.getElementById('editModal').classList.remove('hidden');
    document.getElementById('editModal').classList.add('flex');
  } catch (error) {
    console.error('Error loading entry:', error);
  }
}

async function handleEditSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('editEntryId').value;
  const tanggal = document.getElementById('editEntryDate').value;
  const mood_score = parseInt(document.getElementById('editSelectedMood').value);
  const catatan = document.getElementById('editMoodNote').value;

  // Get selected triggers
  const triggers = Array.from(document.querySelectorAll('#editTriggersGrid .trigger-option'))
    .filter(el => el.classList.contains('selected'))
    .map(el => el.dataset.trigger);

  try {
    const response = await fetch(`/api/mood/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tanggal, mood_score, catatan, triggers })
    });

    if (response.ok) {
      closeEditModal();
      loadMoodEntries();
      loadAnalytics();
    } else {
      alert('Gagal mengupdate entry');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan');
  }
}

async function deleteEntry(id) {
  if (!confirm('Yakin ingin menghapus jurnal ini?')) return;

  try {
    const response = await fetch(`/api/mood/${id}`, { method: 'DELETE' });
    if (response.ok) {
      loadMoodEntries();
      loadAnalytics();
    } else {
      alert('Gagal menghapus entry');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan');
  }
}

function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
  document.getElementById('editModal').classList.remove('flex');
}

// Dashboard
function updateDashboardStats() {
  document.getElementById('totalEntriesStat').textContent = moodEntries.length;

  if (moodEntries.length > 0) {
    const avgMood = moodEntries.reduce((sum, e) => sum + e.mood_score, 0) / moodEntries.length;
    document.getElementById('avgMoodStat').textContent = avgMood.toFixed(1);

    // Current month mood
    const now = new Date();
    const currentMonth = moodEntries.filter(e => {
      const entryDate = new Date(e.tanggal);
      return entryDate.getMonth() === now.getMonth() && entryDate.getFullYear() === now.getFullYear();
    });

    if (currentMonth.length > 0) {
      const monthAvg = currentMonth.reduce((sum, e) => sum + e.mood_score, 0) / currentMonth.length;
      document.getElementById('monthMoodStat').textContent = monthAvg.toFixed(1);
    } else {
      document.getElementById('monthMoodStat').textContent = '-';
    }
  }

  renderMoodChart();
  renderDistributionChart();
}

function renderMoodChart() {
  const ctx = document.getElementById('moodChart');
  
  // Get last 30 days
  const last30Days = moodEntries.slice(0, 30).reverse();
  const labels = last30Days.map(e => formatDate(e.tanggal));
  const data = last30Days.map(e => e.mood_score);

  if (moodChart) {
    moodChart.destroy();
  }

  moodChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Mood Score',
        data,
        borderColor: '#ff6b6b',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#ff6b6b',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 10,
          ticks: { stepSize: 1 }
        }
      }
    }
  });
}

function renderDistributionChart() {
  const ctx = document.getElementById('distributionChart');
  
  // Count mood scores
  const distribution = {};
  for (let i = 1; i <= 10; i++) distribution[i] = 0;
  
  moodEntries.forEach(e => {
    distribution[e.mood_score]++;
  });

  const labels = Object.keys(distribution).map(k => `${moodEmojis[k]} ${k}`);
  const data = Object.values(distribution);

  if (distributionChart) {
    distributionChart.destroy();
  }

  distributionChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Jumlah',
        data,
        backgroundColor: '#f783ac',
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 }
        }
      }
    }
  });
}

// Analytics
async function loadAnalytics() {
  try {
    const response = await fetch('/api/mood/stats/analytics');
    const data = await response.json();

    // Render insights
    const insightsList = document.getElementById('insightsList');
    insightsList.innerHTML = `
      <li class="p-4 bg-white rounded-2xl border border-gray-100"><span class="font-semibold text-gray-900">Rata-rata mood:</span> <span class="text-gray-600">${data.avgMood}/10</span></li>
      <li class="p-4 bg-white rounded-2xl border border-gray-100"><span class="font-semibold text-gray-900">Pattern:</span> <span class="text-gray-600">${data.insight}</span></li>
      ${data.topTriggers.length > 0 ? `
        <li class="p-4 bg-white rounded-2xl border border-gray-100"><span class="font-semibold text-gray-900">Pemicu terkuat:</span> <span class="text-gray-600">${data.topTriggers.map(t => `${t.nama_pemicu} (${t.count}x)`).join(', ')}</span></li>
      ` : ''}
    `;

    // Render coping tips
    const tipsList = document.getElementById('copingTipsList');
    if (data.copingTips.length > 0) {
      tipsList.innerHTML = data.copingTips.map(tip => `<li class="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100 text-gray-700 leading-relaxed text-sm">${tip}</li>`).join('');
    } else {
      tipsList.innerHTML = '<li class="p-4 bg-gray-50 rounded-2xl text-gray-500 text-sm">Terus catat moodmu untuk mendapatkan tips yang lebih personal!</li>';
    }
  } catch (error) {
    console.error('Error loading analytics:', error);
  }
}

// Tab switching
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab').forEach(tab => {
    if (tab.dataset.tab === tabName) {
      tab.classList.add('bg-gradient-to-r', 'from-pastel-red-500', 'to-pastel-pink-500', 'text-white');
      tab.classList.remove('text-gray-600', 'hover:bg-gray-50');
    } else {
      tab.classList.remove('bg-gradient-to-r', 'from-pastel-red-500', 'to-pastel-pink-500', 'text-white');
      tab.classList.add('text-gray-600', 'hover:bg-gray-50');
    }
  });

  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    if (content.id === tabName) {
      content.classList.remove('hidden');
    } else {
      content.classList.add('hidden');
    }
  });

  // Load data if needed
  if (tabName === 'analytics') {
    loadAnalytics();
  }
}

// Utilities
function showError(elementId, message) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.classList.remove('hidden');
  setTimeout(() => element.classList.add('hidden'), 5000);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
}
