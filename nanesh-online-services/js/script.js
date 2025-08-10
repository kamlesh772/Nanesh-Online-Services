
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = '';
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim(),
    timestamp: new Date().toISOString()
  };

  if (!CONFIG.WEB_APP_URL || CONFIG.WEB_APP_URL === 'REPLACE_WITH_YOUR_WEB_APP_URL') {
    status.textContent = 'ERROR: Web app URL not configured. Edit index.html and set CONFIG.WEB_APP_URL.';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    return;
  }

  try {
    const res = await fetch(CONFIG.WEB_APP_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok && data.status === 'success') {
      status.textContent = 'Message sent — thank you!';
      form.reset();
    } else {
      status.textContent = 'Failed to send. Try again later.';
    }
  } catch (err) {
    console.error(err);
    status.textContent = 'Network error. Check web app URL & deployment.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});
