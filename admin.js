// Default Admin Credentials (Can change on first login)
const ADMIN_USER_KEY = 'buildwise_admin';
const ADMIN_DEFAULT = { username: 'admin', password: 'buildwise2025' };
if (!localStorage.getItem(ADMIN_USER_KEY)) {
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(ADMIN_DEFAULT));
}

// Section Elements
const loginSection = document.getElementById('admin-login-section');
const dashboardSection = document.getElementById('admin-dashboard');
const loginForm = document.getElementById('admin-login-form');
const loginError = document.getElementById('login-error-msg');
const logoutBtn = document.getElementById('logout-btn');

// LOGIN LOGIC
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('admin-username').value.trim();
  const password = document.getElementById('admin-password').value;
  const adminCreds = JSON.parse(localStorage.getItem(ADMIN_USER_KEY));
  if (username === adminCreds.username && password === adminCreds.password) {
    sessionStorage.setItem('bw_isAdmin', 'true');
    showDashboard();
  } else {
    loginError.style.display = 'block';
    setTimeout(() => { loginError.style.display = 'none'; }, 2500);
  }
});

// Show dashboard if already logged in
if (sessionStorage.getItem('bw_isAdmin') === 'true') {
  showDashboard();
}
function showDashboard() {
  loginSection.style.display = 'none';
  dashboardSection.style.display = '';
  loadContacts();
  loadReviews();
}
if (logoutBtn) {
  logoutBtn.onclick = () => {
    sessionStorage.removeItem('bw_isAdmin');
    location.reload();
  };
}
// -------------
// CONTACTS CRUD
// -------------
function getContacts() {
  return JSON.parse(localStorage.getItem('buildwise_contacts') || '[]');
}
function setContacts(arr) {
  localStorage.setItem('buildwise_contacts', JSON.stringify(arr));
}
function loadContacts() {
  const tbody = document.querySelector('#messages-table tbody');
  tbody.innerHTML = '';
  let contacts = getContacts();
  if (contacts.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No messages found.</td></tr>';
    return;
  }
  contacts.forEach((msg, idx) => {
    let tr = document.createElement('tr');
    tr.innerHTML = `<td>${msg.name}</td><td>${msg.email}</td><td>${msg.message}</td><td>${formatDate(msg.created)}</td><td><button class="action-btn delete" data-del="${idx}">Delete</button></td>`;
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('.action-btn.delete').forEach(btn => {
    btn.onclick = function() {
      let idx = +this.getAttribute('data-del');
      let c = getContacts();
      c.splice(idx, 1);
      setContacts(c);
      loadContacts();
    }
  });
}
// -------------
// REVIEWS CRUD
// -------------
function getReviews() {
  return JSON.parse(localStorage.getItem('buildwise_reviews') || '[]');
}
function setReviews(arr) {
  localStorage.setItem('buildwise_reviews', JSON.stringify(arr));
}
function loadReviews() {
  const tbody = document.querySelector('#reviews-table tbody');
  tbody.innerHTML = '';
  let reviews = getReviews();
  let pending = reviews.filter(r => r.status !== 'approved');
  if (pending.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No reviews pending approval.</td></tr>';
    return;
  }
  pending.slice().reverse().forEach((r, idx) => {
    let tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.name}</td><td>${r.message}</td><td>${formatDate(r.created)}</td><td>${r.status}</td><td><button class="action-btn approve" data-app="${r.created}">Approve</button><button class="action-btn delete" data-del="${r.created}">Delete</button></td>`;
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('.action-btn.approve').forEach(btn => {
    btn.onclick = function() {
      let t = +this.getAttribute('data-app');
      let all = getReviews();
      let idx = all.findIndex(r => r.created === t);
      if (idx > -1) {
        all[idx].status = 'approved';
        setReviews(all);
        loadReviews();
      }
    }
  });
  tbody.querySelectorAll('.action-btn.delete').forEach(btn => {
    btn.onclick = function() {
      let t = +this.getAttribute('data-del');
      let all = getReviews();
      let idx = all.findIndex(r => r.created === t);
      if (idx > -1) {
        all.splice(idx, 1);
        setReviews(all);
        loadReviews();
      }
    }
  });
}
function formatDate(ts) {
  let d = new Date(ts);
  return d.toLocaleString();
}
