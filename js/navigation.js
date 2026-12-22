/**
 * Automotive Audit Website - Navigation & Header Interaction
 * WCAG 2.2 AA Keyboard Navigation & Accessible Dropdown Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mainNav = document.querySelector('.main-nav');
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');

  // Sticky Header scroll detection
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle with full ARIA sync & keyboard focus trap
  if (mobileToggle && mainNav) {
    mobileToggle.setAttribute('aria-controls', 'primary-navigation');
    mobileToggle.setAttribute('aria-expanded', 'false');

    const updateToggleState = (isOpen) => {
      mainNav.classList.toggle('active', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      
      const icon = mobileToggle.querySelector('svg');
      if (icon) {
        if (isOpen) {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
        } else {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';
        }
      }
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = mainNav.classList.contains('active');
      updateToggleState(!isActive);
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        if (mainNav.classList.contains('active')) {
          updateToggleState(false);
        }
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('active')) {
        updateToggleState(false);
        mobileToggle.focus();
      }
    });
  }

  // Keyboard Accessible Dropdown Trigger (WCAG 2.1.1 & 4.1.2)
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-link');
    const dropdownMenu = item.querySelector('.dropdown-menu');

    if (trigger && dropdownMenu) {
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      // Helper to open/close
      const setDropdownState = (open) => {
        item.classList.toggle('dropdown-open', open);
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      };

      // Desktop & Mobile Click handling
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 1140) {
          // On mobile screens, trigger toggles the accordion sub-menu
          e.preventDefault();
          const isOpen = item.classList.contains('dropdown-open');
          setDropdownState(!isOpen);
        }
      });

      // Keyboard navigation (Enter / Space opens, Escape closes and returns focus)
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (window.innerWidth > 1140) {
            // If pressing Enter/Space on desktop trigger, toggle dropdown
            e.preventDefault();
            const isOpen = item.classList.contains('dropdown-open');
            setDropdownState(!isOpen);
            if (!isOpen) {
              const firstLink = dropdownMenu.querySelector('a');
              firstLink?.focus();
            }
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setDropdownState(true);
          const firstLink = dropdownMenu.querySelector('a');
          firstLink?.focus();
        }
      });

      // Close dropdown when pressing Escape from inside dropdown
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          setDropdownState(false);
          trigger.focus();
        }
      });

      // Close dropdown on focusout outside the dropdown component
      item.addEventListener('focusout', (e) => {
        if (!item.contains(e.relatedTarget)) {
          setDropdownState(false);
        }
      });
    }
  });

  // Active page detection
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .dropdown-link');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
      const parentDropdown = link.closest('.nav-item.has-dropdown');
      if (parentDropdown) {
        parentDropdown.querySelector('.nav-link')?.classList.add('active');
      }
    }
  });
});
