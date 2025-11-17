// active hamburger menu 
let menuIcon = document.querySelector(".menu-icon");
let navlist = document.querySelector(".navlist")
menuIcon.addEventListener("click",()=>{
    menuIcon.classList.toggle("active");
    navlist.classList.toggle("active");
    document.body.classList.toggle("open");
});

// remove navlist
navlist.addEventListener("click",()=>{
    navlist.classList.remove("active");
    menuIcon.classList.remove("active");
    document.body.classList.remove("open");
})



// rotate text js code 
let text = document.querySelector(".text p");

text.innerHTML = text.innerHTML.split("").map((char,i)=>
    `<b style="transform:rotate(${i * 6.3}deg")>${char}</b>`
).join("");


// switch between about buttons 

const buttons = document.querySelectorAll('.about-btn button');
const contents = document.querySelectorAll('.content');

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    contents.forEach(content => content.style.display = 'none');
    contents[index].style.display = 'block';
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});



// portfolio fillter 
// Commented out MixItUp initialization as there is no portfolio-gallery element
// var mixer = mixitup('.portfolio-gallery',{
//     selectors: {
//         target: '.portfolio-box'
//     },
//     animation: {
//         duration: 500
//     }
// });


// Initialize swiperjs 

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    autoplay:{
        delay:3000,
        disableOnInteraction:false,
    },

    breakpoints: {
        576:{
            slidesPerView:2,
            spaceBetween:10,
        },
        1200:{
            slidesPerView:3,
            spaceBetween:20,
        },
    }
  });



//   skill section (no longer using progress bars)

// Skills are now displayed with icons instead of progress bars
// The previous skill counter code has been removed


// side progress bar 

let calcScrollValue = ()=>{
    let scrollProgress = document.getElementById("progress");
    let pos = document.documentElement.scrollTop;

    let calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrollValue = Math.round((pos * 100)/calcHeight);
    
    if(pos > 100){
        scrollProgress.style.display = "grid";
    }else{
        scrollProgress.style.display = "none";
    }

    scrollProgress.addEventListener("click",()=>{
        document.documentElement.scrollTop = 0;
    });

    scrollProgress.style.background = `conic-gradient(#fff ${scrollValue}%,#e6006d ${scrollValue}%)`;
};

window.onscroll = calcScrollValue;
window.onload = calcScrollValue;


// active menu 

let menuLi = document.querySelectorAll("header ul li a");
let section = document.querySelectorAll('section');

function activeMenu(){
    let len = section.length;
    while(--len && window.scrollY + 97 < section[len].offsetTop){}
    menuLi.forEach(sec => sec.classList.remove("active"));
    menuLi[len].classList.add("active");
}
activeMenu();
window.addEventListener("scroll",activeMenu);

// scroll reveal

ScrollReveal({ 
    distance:"90px",
    duration:2000,
    delay:200,
    // reset: true ,
});


ScrollReveal().reveal('.hero-info,.main-text,.proposal,.heading', { origin: "top" });
ScrollReveal().reveal('.about-img,.fillter-buttons,.contact-info', { origin: "left" });
ScrollReveal().reveal('.about-content,.skills', { origin: "right" });
ScrollReveal().reveal('.allServices,.portfolio-gallery,.blog-box,footer,.img-hero', { origin: "bottom" });

// Mon Parcours Section JavaScript
// Initialize parcours section elements
const filterButtons = document.querySelectorAll('.filter-btn');
const parcoursItems = document.querySelectorAll('.parcours-item');
const totalCount = document.getElementById('total-count');
const academiqueCount = document.getElementById('academique-count');
const professionnelCount = document.getElementById('professionnel-count');
const playButtons = document.querySelectorAll('.play-button');

// Make sure the DOM is fully loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    // Initialize lazy loading for images and videos
    initLazyLoading();
    
    // Compter les éléments par catégorie
    function updateCounts() {
        const academiqueItems = document.querySelectorAll('.parcours-item.academique');
        const professionnelItems = document.querySelectorAll('.parcours-item.professionnel');
        
        if (totalCount) totalCount.textContent = parcoursItems.length;
        if (academiqueCount) academiqueCount.textContent = academiqueItems.length;
        if (professionnelCount) professionnelCount.textContent = professionnelItems.length;
    }

    // Initialize lazy loading for images and videos in parcours section
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            // Lazy load images
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const originalSrc = img.getAttribute('data-src');
                        if (originalSrc) {
                            img.src = originalSrc;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px', // Start loading 50px before entering viewport
                threshold: 0.01
            });

            // Lazy load videos
            const videoObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const video = entry.target;
                        const source = video.querySelector('source');
                        if (source) {
                            const originalSrc = source.getAttribute('data-src');
                            if (originalSrc) {
                                source.src = originalSrc;
                                source.removeAttribute('data-src');
                                video.load();
                            }
                        }
                        observer.unobserve(video);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            // Set up lazy loading for all images
            document.querySelectorAll('.parcours-item .item-image img[data-src]').forEach(img => {
                // Set a small placeholder or empty src initially
                img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
                imageObserver.observe(img);
            });

            // Set up lazy loading for all videos
            document.querySelectorAll('.parcours-item .item-image video source[data-src]').forEach(source => {
                videoObserver.observe(source.closest('video'));
            });
        } else {
            // Fallback for browsers that don't support IntersectionObserver
            // Load all images and videos immediately
            document.querySelectorAll('.parcours-item .item-image img[data-src]').forEach(img => {
                const originalSrc = img.getAttribute('data-src');
                if (originalSrc) {
                    img.src = originalSrc;
                    img.removeAttribute('data-src');
                }
            });

            document.querySelectorAll('.parcours-item .item-image video source[data-src]').forEach(source => {
                const originalSrc = source.getAttribute('data-src');
                if (originalSrc) {
                    source.src = originalSrc;
                    source.removeAttribute('data-src');
                    source.closest('video').load();
                }
            });
        }
    }

    // Fonction de filtrage
    function filterItems(category) {
        parcoursItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hidden');
                item.classList.add('show');
                item.style.display = 'block';
                // Animation d'apparition
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0) scale(1)';
                }, 50);
            } else {
                item.classList.add('hidden');
                item.classList.remove('show');
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px) scale(0.9)';
                // Masquer complètement après l'animation
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // Mettre à jour les compteurs après filtrage
        updateFilteredCounts(category);
    }

    // Fonction pour mettre à jour les compteurs selon le filtre actif
    function updateFilteredCounts(category) {
        const visibleItems = document.querySelectorAll('.parcours-item:not(.hidden)');
        const academiqueVisible = document.querySelectorAll('.parcours-item.academique:not(.hidden)');
        const professionnelVisible = document.querySelectorAll('.parcours-item.professionnel:not(.hidden)');
        
        if (totalCount) totalCount.textContent = visibleItems.length;
        if (academiqueCount) academiqueCount.textContent = academiqueVisible.length;
        if (professionnelCount) professionnelCount.textContent = professionnelVisible.length;
    }

    // Gestionnaire d'événements pour les boutons de filtre
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Obtenir la catégorie à filtrer
            const filterCategory = this.getAttribute('data-filter');
            
            // Afficher un message de filtrage temporaire
            showFilterMessage(filterCategory);
            
            // Appliquer le filtre avec un petit délai pour l'effet visuel
            setTimeout(() => {
                filterItems(filterCategory);
            }, 100);
        });
    });

    // Fonction pour afficher un message de filtrage
    function showFilterMessage(category) {
        const messages = {
            'all': 'Affichage de tous les éléments',
            'academique': 'Affichage des éléments académiques',
            'professionnel': 'Affichage des éléments professionnels'
        };
        
        // Créer ou mettre à jour le message
        let messageDiv = document.getElementById('filter-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.id = 'filter-message';
            messageDiv.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--gradient-color-bg);
                color: white;
                padding: 10px 20px;
                border-radius: 25px;
                font-weight: 500;
                z-index: 1001;
                transform: translateX(300px);
                transition: transform 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                font-size: 0.9rem;
                max-width: 250px;
                text-align: center;
            `;
            
            // Ajuster pour mobile
            if (window.innerWidth <= 768) {
                messageDiv.style.top = '80px';
                messageDiv.style.right = '10px';
                messageDiv.style.left = '10px';
                messageDiv.style.maxWidth = 'none';
                messageDiv.style.fontSize = '0.85rem';
                messageDiv.style.padding = '8px 15px';
                messageDiv.style.transform = 'translateY(-100px)';
            }
            document.body.appendChild(messageDiv);
        }
        
        messageDiv.textContent = messages[category];
        
        // Animation d'entrée
        setTimeout(() => {
            if (window.innerWidth <= 768) {
                messageDiv.style.transform = 'translateY(0)';
            } else {
                messageDiv.style.transform = 'translateX(0)';
            }
        }, 10);
        
        // Animation de sortie
        setTimeout(() => {
            if (window.innerWidth <= 768) {
                messageDiv.style.transform = 'translateY(-100px)';
            } else {
                messageDiv.style.transform = 'translateX(300px)';
            }
        }, 2000);
    }

    // Gestionnaire d'événements pour les boutons de lecture vidéo
    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const videoItem = this.closest('.video-item');
            const video = videoItem.querySelector('video');
            
            if (video) {
                if (video.paused) {
                    // Pause toutes les autres vidéos
                    document.querySelectorAll('.video-item video').forEach(v => {
                        if (v !== video) {
                            v.pause();
                            v.currentTime = 0;
                        }
                    });
                    
                    // Jouer la vidéo sélectionnée
                    video.play();
                    this.innerHTML = '<i class="bx bx-pause"></i>';
                } else {
                    video.pause();
                    this.innerHTML = '<i class="bx bx-play"></i>';
                }
            }
        });
    });

    // Gestionnaire d'événements pour les vidéos
    document.querySelectorAll('.video-item video').forEach(video => {
        video.addEventListener('ended', function() {
            const playButton = this.closest('.video-item').querySelector('.play-button');
            if (playButton) {
                playButton.innerHTML = '<i class="bx bx-play"></i>';
            }
        });

        video.addEventListener('pause', function() {
            const playButton = this.closest('.video-item').querySelector('.play-button');
            if (playButton && this.currentTime === this.duration) {
                playButton.innerHTML = '<i class="bx bx-play"></i>';
            }
        });
    });

    // Animation d'entrée pour les éléments
    parcoursItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
        
        // Add click event to open modal
        item.addEventListener('click', function(e) {
            // Prevent click from propagating to play button
            if (e.target.closest('.play-button')) return;
            
            openParcoursModal(this);
        });
    });

    // Initialiser les compteurs
    updateCounts();
    
    // Initialize modal functionality
    initParcoursModal();
    
    // Add zoom functionality
    const zoomBtn = document.getElementById('zoomBtn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', function() {
            const modalImg = document.getElementById('modalImg');
            const modalVideo = document.getElementById('modalVideo');
            
            // Check if we're viewing an image or video
            if (modalImg && modalImg.style.display !== 'none') {
                // Image zoom
                if (modalImg.classList.contains('zoomed')) {
                    modalImg.classList.remove('zoomed');
                    this.classList.remove('zoomed');
                    document.querySelector('.modal-content').classList.remove('zoomed');
                    // Remove exit button if it exists
                    const exitBtn = document.querySelector('.exit-fullscreen-btn');
                    if (exitBtn) exitBtn.remove();
                    this.innerHTML = '<i class="bx bx-fullscreen"></i>';
                } else {
                    modalImg.classList.add('zoomed');
                    this.classList.add('zoomed');
                    document.querySelector('.modal-content').classList.add('zoomed');
                    this.innerHTML = '<i class="bx bx-exit-fullscreen"></i>';
                    // Add exit button
                    addExitFullscreenButton();
                }
            } else if (modalVideo && modalVideo.style.display !== 'none') {
                // Video zoom
                if (modalVideo.classList.contains('zoomed')) {
                    modalVideo.classList.remove('zoomed');
                    this.classList.remove('zoomed');
                    document.querySelector('.modal-content').classList.remove('zoomed');
                    // Remove exit button if it exists
                    const exitBtn = document.querySelector('.exit-fullscreen-btn');
                    if (exitBtn) exitBtn.remove();
                    this.innerHTML = '<i class="bx bx-fullscreen"></i>';
                } else {
                    modalVideo.classList.add('zoomed');
                    this.classList.add('zoomed');
                    document.querySelector('.modal-content').classList.add('zoomed');
                    this.innerHTML = '<i class="bx bx-exit-fullscreen"></i>';
                    // Add exit button
                    addExitFullscreenButton();
                }
            }
        });
    }
});

// Function to initialize parcours modal functionality
function initParcoursModal() {
    const modal = document.getElementById('parcoursModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeParcoursModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeParcoursModal);
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            closeParcoursModal();
        }
    });
}

// Function to open parcours modal with item details
function openParcoursModal(item) {
    const modal = document.getElementById('parcoursModal');
    const modalImg = document.getElementById('modalImg');
    const modalVideo = document.getElementById('modalVideo');
    const modalVideoSource = document.getElementById('modalVideoSource');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalYear = document.getElementById('modalYear');
    const modalCategory = document.getElementById('modalCategory');
    const modalBadge = document.getElementById('modalBadge');
    
    if (!modal) return;
    
    // Get item data
    const title = item.querySelector('.item-content h4').textContent;
    const description = item.querySelector('.item-content p').textContent;
    const year = item.querySelector('.item-year').textContent;
    const category = item.getAttribute('data-category');
    const categoryText = item.querySelector('.category-badge').textContent;
    
    // Set modal content
    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = description;
    if (modalYear) modalYear.textContent = year;
    if (modalCategory) modalCategory.textContent = categoryText;
    
    // Set category badge
    if (modalBadge) {
        // Get translated category text if available
        const lang = window.languageManager ? window.languageManager.currentLanguage : 'fr';
        let translatedCategoryText = categoryText;
        
        if (lang === 'en') {
            if (category === 'academique') {
                translatedCategoryText = modalBadge.getAttribute('data-en-academique') || 'ACADEMIC';
            } else if (category === 'professionnel') {
                translatedCategoryText = modalBadge.getAttribute('data-en-professionnel') || 'PROFESSIONAL';
            }
        } else {
            if (category === 'academique') {
                translatedCategoryText = modalBadge.getAttribute('data-fr-academique') || 'ACADÉMIQUE';
            } else if (category === 'professionnel') {
                translatedCategoryText = modalBadge.getAttribute('data-fr-professionnel') || 'PROFESSIONNEL';
            }
        }
        
        modalBadge.textContent = translatedCategoryText;
        modalBadge.className = 'modal-badge ' + category;
    }
    
    // Handle image or video
    const videoElement = item.querySelector('video');
    const imageElement = item.querySelector('img');
            
    if (videoElement) {
        // Show video, hide image
        if (modalImg) modalImg.style.display = 'none';
        if (modalVideo) {
            modalVideo.style.display = 'block';
            const source = videoElement.querySelector('source');
            if (source && modalVideoSource) {
                modalVideoSource.src = source.src;
                modalVideo.load();
            }
        }
    } else if (imageElement) {
        // Show image, hide video
        if (modalImg) {
            modalImg.style.display = 'block';
            modalImg.src = imageElement.src;
            modalImg.alt = imageElement.alt;
        }
        if (modalVideo) modalVideo.style.display = 'none';
    }
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Function to add exit fullscreen button
function addExitFullscreenButton() {
    // Remove existing exit button if present
    const existingExitBtn = document.querySelector('.exit-fullscreen-btn');
    if (existingExitBtn) existingExitBtn.remove();
    
    // Create exit button
    const exitBtn = document.createElement('button');
    exitBtn.className = 'exit-fullscreen-btn';
    exitBtn.innerHTML = '<i class="bx bx-x"></i>';
    exitBtn.title = 'Exit fullscreen';
    
    // Add click event to exit fullscreen
    exitBtn.addEventListener('click', function() {
        exitFullscreenMode();
    });
    
    // Add to modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.appendChild(exitBtn);
    }
}

// Function to exit fullscreen mode
function exitFullscreenMode() {
    const modalImg = document.getElementById('modalImg');
    const modalVideo = document.getElementById('modalVideo');
    const zoomBtn = document.getElementById('zoomBtn');
    const exitBtn = document.querySelector('.exit-fullscreen-btn');
    
    // Remove zoom classes
    if (modalImg) modalImg.classList.remove('zoomed');
    if (modalVideo) modalVideo.classList.remove('zoomed');
    if (zoomBtn) {
        zoomBtn.classList.remove('zoomed');
        zoomBtn.innerHTML = '<i class="bx bx-fullscreen"></i>';
    }
    
    // Remove zoomed class from modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.classList.remove('zoomed');
    }
    
    // Remove exit button
    if (exitBtn) exitBtn.remove();
}

// Function to close parcours modal
function closeParcoursModal() {
    const modal = document.getElementById('parcoursModal');
    const modalVideo = document.getElementById('modalVideo');
    const modalImg = document.getElementById('modalImg');
    const zoomBtn = document.getElementById('zoomBtn');
    
    if (!modal) return;
    
    // Pause any playing video
    if (modalVideo) {
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
    
    // Reset zoom state
    if (modalImg) {
        modalImg.classList.remove('zoomed');
    }
    if (modalVideo) {
        modalVideo.classList.remove('zoomed');
    }
    if (zoomBtn) {
        zoomBtn.classList.remove('zoomed');
        zoomBtn.innerHTML = '<i class="bx bx-fullscreen"></i>';
    }
    // Remove zoomed class from modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.classList.remove('zoomed');
    }
    
    // Remove exit button if it exists
    const exitBtn = document.querySelector('.exit-fullscreen-btn');
    if (exitBtn) exitBtn.remove();
    
    // Hide modal
    modal.style.display = 'none';
    document.body.style.overflow = '';
}
