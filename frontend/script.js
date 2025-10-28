// Basic script to call backend API endpoints and show results in the page.
// Change the endpoint paths as needed to match your backend.
document.getElementById('load-summary').addEventListener('click', async function(){
  const el = document.getElementById('summary-content');
  el.textContent = 'Loading...';
  try {
    const res = await fetch('/api/summary');
    if (!res.ok) {
      el.textContent = 'Server returned ' + res.status + ' — make sure your backend is running and /api/summary exists.';
      return;
    }
    const data = await res.json();
    // Pretty-print JSON summary
    el.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
  } catch (err) {
    el.textContent = 'Error: ' + err.message + '. If your backend is on another origin, update fetch URL (and enable CORS).';
  }
});
