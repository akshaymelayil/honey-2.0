function loadComponent(file, elementId) {
  return fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(elementId).innerHTML = html;
    });
}

// Load only what you need
Promise.all([
  loadComponent('partials/navbar.html', 'navbar-container'),
  loadComponent('partials/footer.html', 'footer-container')
]);