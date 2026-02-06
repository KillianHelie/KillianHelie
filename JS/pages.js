// ========== LOADER ==========
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderLinks = document.querySelectorAll('[data-loader]');

window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('loaderActive')) {
    sessionStorage.removeItem('loaderActive');
    
    loader.classList.add('stay');
    loaderBar.style.width = '100%';
    
    setTimeout(() => {
      loader.classList.remove('stay');
      loader.classList.add('exit');
      
      setTimeout(() => {
        loader.classList.remove('exit');
        loaderBar.style.width = '0%';
      }, 700);
    }, 400);
  }
});

function showLoader(href) {
  loader.classList.remove('stay', 'exit');
  loaderBar.style.width = '0%';
  
  void loader.offsetWidth;
  
  loader.classList.add('enter');
  
  setTimeout(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      loaderBar.style.width = progress + '%';
      
      if (progress >= 100) {
        clearInterval(interval);
        sessionStorage.setItem('loaderActive', 'true');
        window.location.href = href;
      }
    }, 15);
  }, 600);
}

loaderLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    showLoader(href);
  });
});

// ========== MODAL AVEC IMAGE, YOUTUBE OU WEBSITE ==========
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalMedia = document.getElementById('modal-media');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const projectCards = document.querySelectorAll('.project-card');

if (modal && modalClose && modalMedia) {
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title');
      const description = card.getAttribute('data-description');
      const type = card.getAttribute('data-type');
      const media = card.getAttribute('data-media');
      const url = card.getAttribute('data-url');
      
      modalTitle.textContent = title;
      modalText.textContent = description;
      
      // Vider le contenu précédent
      modalMedia.innerHTML = '';
      
      if (type === 'youtube' && media) {
        // Créer un conteneur avec miniature + bouton play
        const container = document.createElement('div');
        container.className = 'youtube-container';
        
        // Miniature
        const thumbnail = document.createElement('img');
        thumbnail.src = `https://img.youtube.com/vi/${media}/maxresdefault.jpg`;
        thumbnail.alt = title;
        
        // Bouton play
        const playBtn = document.createElement('a');
        playBtn.href = `https://www.youtube.com/watch?v=${media}`;
        playBtn.target = '_blank';
        playBtn.className = 'youtube-play-btn';
        playBtn.innerHTML = '▶';
        
        // Texte
        const text = document.createElement('span');
        text.className = 'youtube-text';
        text.textContent = 'Voir sur YouTube';
        
        container.appendChild(thumbnail);
        container.appendChild(playBtn);
        container.appendChild(text);
        modalMedia.appendChild(container);
        
      } else if (type === 'website' && media && url) {
        // Créer un conteneur pour site web
        const container = document.createElement('div');
        container.className = 'website-container';
        
        // Image du site
        const thumbnail = document.createElement('img');
        thumbnail.src = media;
        thumbnail.alt = title;
        
        // Bouton visiter
        const visitBtn = document.createElement('a');
        visitBtn.href = url;
        visitBtn.target = '_blank';
        visitBtn.className = 'website-visit-btn';
        visitBtn.innerHTML = '🌐 Visiter le site';
        
        // Texte
        const text = document.createElement('span');
        text.className = 'website-text';
        text.textContent = 'Ouvrir dans un nouvel onglet';
        
        container.appendChild(thumbnail);
        container.appendChild(visitBtn);
        container.appendChild(text);
        modalMedia.appendChild(container);
        
      } else if (type === 'image' && media) {
        // Créer une image
        const img = document.createElement('img');
        img.src = media;
        img.alt = title;
        modalMedia.appendChild(img);
        
      } else {
        // Pas de média
        modalMedia.innerHTML = '<div style="color: #888; font-size: 24px;">Pas de média</div>';
      }
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}