/* ==========================================
   SCRIPT.JS - INTERACTIVE FUTURISTIC LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 2. Animated Typing Effect
  const typingElement = document.getElementById('typingElement');
  const roles = ['Full Stack MERN Developer', 'Tech Enthusiast', 'Problem Solver'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Delete faster
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1500; // Pause at full string
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
  }
  
  if (typingElement) {
    typeEffect();
  }


  // 3. Scroll Progress and Back to Top
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTop');
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledVal = (windowScroll / height) * 100;
    
    // Update scroll progress bar
    if (scrollProgress) {
      scrollProgress.style.width = scrolledVal + '%';
    }

    // Toggle Back to Top button
    if (windowScroll > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }

    // Sticky Navbar shadow & spacing on scroll
    if (windowScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  // 4. Hamburger Navigation Toggle (Mobile)
  const navToggle = document.getElementById('navToggle');
  const navLinksList = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  if (navToggle && navLinksList) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinksList.classList.toggle('active');
    });

    // Close menu when clicking a link
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksList.classList.remove('active');
      });
    });
  }


  // 5. Active Link Tracker (Intersection Observer)
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    threshold: 0.25, // Activate when 25% is visible
    rootMargin: "-80px 0px 0px 0px" // Account for navbar height
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));


  // 6. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target); // Reveal once
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));


  // 7. Form Submission Handling with feedback
  const contactForm = document.getElementById('portfolioContactForm');
  const formFeedback = document.getElementById('formFeedbackMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

      // Simulate API call
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Success response
        formFeedback.textContent = "Thank you! Your message has been sent successfully.";
        formFeedback.className = "feedback-msg success";
        
        // Reset form
        contactForm.reset();

        // Clear message after 5 seconds
        setTimeout(() => {
          formFeedback.textContent = "";
        }, 5000);

      }, 1500);
    });
  }

});
