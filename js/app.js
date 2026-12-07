document.addEventListener('DOMContentLoaded', function () {
    // project filters and search
    const cards = Array.from(document.querySelectorAll('.project-item'));
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const searchBox = document.getElementById('projectSearch');
    const resultCount = document.getElementById('resultCount');
    const noResults = document.getElementById('noResults');
    let selectedCategory = 'all';
  
    function updateProjects() {
      const query = searchBox.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(function (card) {
        const categoryMatches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
        const searchMatches = card.dataset.search.includes(query);
        const show = categoryMatches && searchMatches;
        card.classList.toggle('d-none', !show);
        if (show) visible += 1;
      });
      resultCount.textContent = 'Showing ' + visible + ' project' + (visible === 1 ? '' : 's');
      noResults.classList.toggle('d-none', visible !== 0);
    }
  
    if (searchBox) {
      filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
          selectedCategory = button.dataset.filter;
          filterButtons.forEach(function (otherButton) {
            const active = otherButton === button;
            otherButton.classList.toggle('active', active);
            otherButton.classList.toggle('btn-dark', active);
            otherButton.classList.toggle('btn-outline-dark', !active);
            otherButton.setAttribute('aria-pressed', String(active));
          });
          updateProjects();
        });
      });
      searchBox.addEventListener('input', updateProjects);
      document.getElementById('resetFilters').addEventListener('click', function () {
        searchBox.value = '';
        filterButtons[0].click();
        searchBox.focus();
      });
    }
  
    // bootstrap modal, using card's data attributes
    const modal = document.getElementById('projectModal');
    if (modal) {
      modal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        if (!button) return;
        document.getElementById('projectModalTitle').textContent = button.dataset.title;
        document.getElementById('projectModalDescription').textContent = button.dataset.description;
        document.getElementById('projectModalRegion').textContent = button.dataset.region;
      });
    }
  
    // contact form validation and message
    const form = document.getElementById('contactForm');
  
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const feedback = document.getElementById('formSuccess');
        feedback.classList.add('d-none');
        form.classList.add('was-validated');
  
        if (!form.checkValidity()) {
          const firstInvalid = form.querySelector(':invalid');
          if (firstInvalid) firstInvalid.focus();
          return;
        }
  
        const values = new FormData(form);
        const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
        feedback.textContent = 'Thanks, ' + firstName +
          '! Your message passed validation. No email was sent (feature must be implemented).';
        feedback.classList.remove('d-none');
        form.reset();
        form.classList.remove('was-validated');
        feedback.focus();
      });
    }
  });