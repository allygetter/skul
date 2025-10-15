/* ========================================
   BENURU GROUP OF SCHOOLS FRONTEND SCRIPT
   ======================================== */

// Adjust this depending on where your backend runs
const API_BASE = 'http://localhost:8080/api';

/**
 * Load Announcements
 * ------------------
 * Fetches the list of announcements from the backend
 * and displays them inside the #annList container.
 */
async function loadAnnouncements() {
  const listContainer = document.getElementById('annList');

  try {
    const response = await fetch(`${API_BASE}/announcements`);

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const announcements = await response.json();

    if (announcements.length === 0) {
      listContainer.innerHTML = '<p>No announcements at the moment.</p>';
      return;
    }

    // Render announcements
    listContainer.innerHTML = announcements
      .map(a => `
        <article>
          <h3>${escapeHtml(a.title)}</h3>
          <p>${escapeHtml(a.body)}</p>
        </article>
      `)
      .join('');

  } catch (error) {
    console.error('Error loading announcements:', error);
    listContainer.innerHTML = '<p>⚠️ Failed to load announcements. Please try again later.</p>';
  }
}

/**
 * Escape HTML
 * -----------
 * Simple function to prevent HTML injection.
 */
function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Contact Form Submission
 * -----------------------
 * Sends contact form data to backend /api/contact endpoint.
 */
document.getElementById('contactForm').addEventListener('submit', async (event) => {
  event.preventDefault();

  const form = event.target;
  const resultDiv = document.getElementById('contactResult');

  // Collect form data
  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  // Basic validation
  if (!data.name || !data.email || !data.message) {
    resultDiv.textContent = '⚠️ Please fill in all fields.';
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    resultDiv.textContent = result.message || '✅ Message sent successfully!';
    resultDiv.style.color = 'green';
    form.reset();
  } catch (error) {
    console.error('Contact form error:', error);
    resultDiv.textContent = '❌ Failed to send message. Please try again later.';
    resultDiv.style.color = 'red';
  }
});

/**
 * Initialize page on load
 */
document.addEventListener('DOMContentLoaded', () => {
  loadAnnouncements();
});
