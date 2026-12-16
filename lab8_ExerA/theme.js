document.addEventListener('DOMContentLoaded', function () {
  // Behavior 1: Automatically display the current year in the footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Behavior 2: Close the mobile navbar menu automatically when a link is tapped
  const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
  const navbarCollapse = document.getElementById('resortNav');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Behavior 3: Highlight the active navigation link as the user scrolls through sections
  const sections = document.querySelectorAll('header[id], section[id]');
  window.addEventListener('scroll', function () {
    let currentSectionId = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSectionId) {
        link.classList.add('active');
      }
    });
  });

  // Behavior 4: Close the "Today's Offer" modal smoothly when clicking "Book Now"
  const claimBtn = document.getElementById('claimOfferBtn');
  const offerModalEl = document.getElementById('offerModal');
  if (claimBtn && offerModalEl) {
    claimBtn.addEventListener('click', function () {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
    });
  }

  // Bootstrap 5 Custom Form Validation (Requirement 6)
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!bookingForm.checkValidity()) {
        event.stopPropagation();
        bookingForm.classList.add('was-validated');
      } else {
        bookingSuccess.classList.remove('d-none');
        bookingForm.reset();
        bookingForm.classList.remove('was-validated');
      }
    });
  }
});
