function toggleMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('hidden');
  }
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

function filterNews(category) {
  const newsItems = document.querySelectorAll('.news-item');
  const buttons = document.querySelectorAll('button[onclick^="filterNews"]');
  
  buttons.forEach(btn => {
    btn.classList.remove('bg-[#2d5a27]', 'text-white');
    btn.classList.add('bg-gray-100', 'text-gray-700');
  });
  
  event.target.classList.remove('bg-gray-100', 'text-gray-700');
  event.target.classList.add('bg-[#2d5a27]', 'text-white');
  
  newsItems.forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    });
  }
  
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = this.querySelector('input[name="name"]').value;
      
      const successMessage = document.createElement('div');
      successMessage.className = 'mt-6 p-4 bg-green-100 text-green-700 rounded-lg text-center';
      successMessage.textContent = `感谢您的留言，${name}！我们会尽快与您联系。`;
      
      contactForm.appendChild(successMessage);
      
      contactForm.reset();
      
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    });
  }
  
  const mobileMenuLinks = document.querySelectorAll('#mobileMenu a');
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', function() {
      toggleMenu();
    });
  });
});