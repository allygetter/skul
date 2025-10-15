const passwordInput = document.getElementById('adminPassword');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');
const dashboard = document.getElementById('dashboard');
const loginSection = document.getElementById('login-section');
const messageTable = document.getElementById('messageTable');

// Simple password protection
const ADMIN_PASSWORD = "Benuru@2025";  // Change later for security

loginBtn.addEventListener('click', () => {
  if (passwordInput.value === ADMIN_PASSWORD) {
    loginSection.style.display = "none";
    dashboard.style.display = "block";
    fetchMessages();
  } else {
    loginError.textContent = "❌ Incorrect password!";
  }
});

async function fetchMessages() {
  try {
    const res = await fetch('http://localhost:5000/api/contacts');
    const data = await res.json();

    messageTable.innerHTML = "";
    data.forEach(msg => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${msg.name}</td>
        <td>${msg.email}</td>
        <td>${msg.message}</td>
        <td><button onclick="deleteMessage('${msg._id}')">🗑️ Delete</button></td>
      `;
      messageTable.appendChild(row);
    });
  } catch (err) {
    console.error(err);
  }
}

async function deleteMessage(id) {
  if (confirm("Are you sure you want to delete this message?")) {
    await fetch(`http://localhost:5000/api/contacts/${id}`, { method: 'DELETE' });
    fetchMessages();
  }
}
