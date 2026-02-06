// ========== LOADER ==========
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderLinks = document.querySelectorAll('[data-loader]');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu-deroulant');

// Au chargement de la page - vérifier si on vient d'une navigation
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('loaderActive')) {
    sessionStorage.removeItem('loaderActive');
    
    // Positionner le loader visible immédiatement (sans transition)
    loader.classList.add('stay');
    loaderBar.style.width = '100%';
    
    // Attendre que la page soit prête puis faire sortir le loader
    setTimeout(() => {
      loader.classList.remove('stay');
      loader.classList.add('exit');
      
      // Nettoyer après l'animation
      setTimeout(() => {
        loader.classList.remove('exit');
        loaderBar.style.width = '0%';
      }, 700);
    }, 400);
  }
});

// Fonction pour afficher le loader
function showLoader(href, isInternal) {
  // Fermer le menu burger
  if (burger && menu) {
    burger.classList.remove('active');
    menu.classList.remove('active');
  }
  
  // Reset
  loader.classList.remove('stay', 'exit');
  loaderBar.style.width = '0%';
  
  // Forcer le reflow pour reset les transitions
  void loader.offsetWidth;
  
  // Démarrer l'animation d'entrée
  loader.classList.add('enter');
  
  // Attendre la fin de l'animation d'entrée (600ms)
  setTimeout(() => {
    // Animer la barre de chargement
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      loaderBar.style.width = progress + '%';
      
      if (progress >= 100) {
        clearInterval(interval);
        
        if (isInternal) {
          // Scroll vers la section (invisible car loader couvre l'écran)
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'auto' });
          }
          
          // Attendre un peu puis faire sortir le loader
          setTimeout(() => {
            loader.classList.remove('enter');
            loader.classList.add('exit');
            
            // Nettoyer après l'animation
            setTimeout(() => {
              loader.classList.remove('exit');
              loaderBar.style.width = '0%';
            }, 700);
          }, 300);
        } else {
          // Pour les liens externes - sauvegarder l'état et rediriger
          sessionStorage.setItem('loaderActive', 'true');
          window.location.href = href;
        }
      }
    }, 15);
  }, 600);
}

// Ajouter le loader à tous les éléments avec data-loader
loaderLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    const isInternal = href.startsWith('#');
    showLoader(href, isInternal);
  });
});

// ========== MENU BURGER ==========
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  menu.classList.toggle('active');
});

// Fermer le menu en cliquant ailleurs
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !menu.contains(e.target)) {
    burger.classList.remove('active');
    menu.classList.remove('active');
  }
});

// ========== SKILLS ANIMATION ==========
const skills = document.querySelectorAll('.skill');

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 200);
    }
  });
}, { threshold: 0.4 });

skills.forEach(skill => observer.observe(skill));