// Gestionnaire de médias avec sidebar de filtrage
class MediaManager {
    constructor() {
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMediaItems();
        this.updateStats();
    }

    setupEventListeners() {
        // Écouteurs pour les boutons de filtre
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.currentTarget.getAttribute('data-filter');
                this.setFilter(filter);
            });
        });

        // Animation d'entrée pour les cartes avec Intersection Observer
        this.observeMediaCards();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Mettre à jour les boutons actifs
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');

        // Filtrer les éléments
        this.filterMediaItems();
        this.updateStats();
    }

    filterMediaItems() {
        const mediaItems = document.querySelectorAll('.media-item');
        const emptyState = document.getElementById('emptyState');
        let visibleCount = 0;

        // Utiliser requestAnimationFrame pour de meilleures performances
        requestAnimationFrame(() => {
            mediaItems.forEach(item => {
                const category = item.getAttribute('data-category');
                const shouldShow = this.currentFilter === 'all' || category === this.currentFilter;
                
                if (shouldShow) {
                    item.classList.remove('hidden');
                    item.style.display = 'block';
                    // Animation d'apparition avec requestAnimationFrame
                    requestAnimationFrame(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    });
                    visibleCount++;
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                        item.style.display = 'none';
                    }, 150); // Réduire le délai pour une réponse plus rapide
                }
            });

            // Afficher l'état vide si aucun élément visible
            if (emptyState) {
                if (visibleCount === 0) {
                    emptyState.style.display = 'block';
                } else {
                    emptyState.style.display = 'none';
                }
            }
        });
    }

    loadMediaItems() {
        // Ajouter des styles d'animation initiaux
        const mediaItems = document.querySelectorAll('.media-item');
        mediaItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.3s ease';
            
            // Animation d'entrée échelonnée avec requestAnimationFrame
            requestAnimationFrame(() => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 30); // Réduire le délai pour une animation plus rapide
            });
        });
    }

    updateStats() {
        const mediaItems = document.querySelectorAll('.media-item');
        const totalItems = mediaItems.length;
        const academicItems = document.querySelectorAll('.media-item[data-category="academique"]').length;
        const professionalItems = document.querySelectorAll('.media-item[data-category="professionnel"]').length;

        // Animer les compteurs
        this.animateCounter('totalItems', totalItems);
        this.animateCounter('academicItems', academicItems);
        this.animateCounter('professionalItems', professionalItems);
    }

    animateCounter(elementId, targetValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startValue = 0;
        const duration = 800; // Réduire la durée pour une animation plus rapide
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Fonction d'easing
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    observeMediaCards() {
        // Observer pour les animations au scroll avec améliorations de performance
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        requestAnimationFrame(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        });
                        // Arrêter d'observer cet élément une fois qu'il est visible
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            document.querySelectorAll('.media-card').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                observer.observe(card);
            });
        } else {
            // Fallback pour les anciens navigateurs
            document.querySelectorAll('.media-card').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            });
        }
    }

}

// Fonctions globales pour la modal
function openMediaModal(src, type, title) {
    const modal = document.getElementById('mediaModal');
    const modalMedia = document.getElementById('modalMedia');
    const modalTitle = document.getElementById('modalTitle');
    
    modalTitle.textContent = title;
    
    if (type === 'image') {
        modalMedia.innerHTML = `<img src="${src}" alt="${title}" loading="lazy">`;
    } else if (type === 'video') {
        modalMedia.innerHTML = `
            <video controls autoplay preload="metadata">
                <source src="${src}" type="video/mp4">
                Votre navigateur ne supporte pas la vidéo.
            </video>`;
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeMediaModal() {
    const modal = document.getElementById('mediaModal');
    const modalMedia = document.getElementById('modalMedia');
    
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    modalMedia.innerHTML = '';
}

// Fermer la modal en cliquant à l'extérieur
window.onclick = function(event) {
    const modal = document.getElementById('mediaModal');
    if (event.target === modal) {
        closeMediaModal();
    }
}

// Fermer la modal avec la touche Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMediaModal();
    }
});

// Initialiser le gestionnaire de médias quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.mediaManager = new MediaManager();
    
    // Intégration avec le système de traduction
    if (window.languageManager) {
        // Mettre à jour les traductions des éléments de la sidebar
        const originalSetLanguage = window.languageManager.setLanguage.bind(window.languageManager);
        window.languageManager.setLanguage = function(lang) {
            originalSetLanguage(lang);
            
            // Mettre à jour les textes des boutons de filtre
            document.querySelectorAll('.filter-btn span').forEach(span => {
                const btn = span.closest('.filter-btn');
                const key = btn.getAttribute('data-filter');
                
                if (key === 'all') {
                    span.textContent = lang === 'fr' ? 'Tout afficher' : 'Show All';
                } else if (key === 'academique') {
                    span.textContent = lang === 'fr' ? 'Académique' : 'Academic';
                } else if (key === 'professionnel') {
                    span.textContent = lang === 'fr' ? 'Professionnel' : 'Professional';
                }
            });
            
            // Mettre à jour les badges
            document.querySelectorAll('.media-badge').forEach(badge => {
                if (badge.classList.contains('academic')) {
                    badge.textContent = lang === 'fr' ? 'Académique' : 'Academic';
                } else if (badge.classList.contains('professional')) {
                    badge.textContent = lang === 'fr' ? 'Professionnel' : 'Professional';
                }
            });
        };
    }
});