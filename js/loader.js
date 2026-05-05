// js/loader.js
// ─────────────────────────────────────────────────────────────
// Fetches every HTML partial and injects it into its container.
// After ALL partials are loaded it fires the "partialsReady"
// event so main.js can safely query the fully-assembled DOM.
// ─────────────────────────────────────────────────────────────

function loadComponent(file, elementId) {
  return fetch(file)
    .then(function(res) {
      if (!res.ok) throw new Error('Failed to load ' + file + ' (' + res.status + ')');
      return res.text();
    })
    .then(function(html) {
      var el = document.getElementById(elementId);
      if (el) el.innerHTML = html;
    })
    .catch(function(err) {
      console.error(err);
    });

    
    
}




Promise.all([
  loadComponent('partials/navbar.html',       'navbar-container'),
  loadComponent('partials/hero.html',         'hero-container'),
  loadComponent('partials/why.html',          'why-container'),
  loadComponent('partials/process.html',      'process-container'),
  loadComponent('partials/products.html',     'products-container'),
  loadComponent('partials/testimonials.html', 'testimonials-container'),
  loadComponent('partials/about.html',        'about-container'),
  loadComponent('partials/contact.html',      'contact-container'),
  loadComponent('partials/footer.html',       'footer-container'),
]).then(function() {
  // Signal main.js that every partial is in the DOM
  document.dispatchEvent(new Event('partialsReady'));
});
