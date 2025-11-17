// Système de traduction pour le portfolio
class LanguageManager {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                // Navigation
                'nav-home': 'Accueil',
                'nav-about': 'À propos',
                'nav-projects': 'Projets Réalisés',
                'nav-services': 'Services',
                'nav-skills': 'Compétences',
                
                // Section Home
                'welcome': 'Bienvenue dans mon monde',
                'greeting': 'Salut je suis Yassine',
                'title': 'Développeur Fullstack',
                'intro-p1': 'Passionné par l\'innovation technologique, je suis un développeur Full Stack expert, capable de concevoir et de build des applications web complètes, performantes et centrées sur l\'expérience utilisateur.',
                'intro-p2': 'Grâce à ma maîtrise approfondie du front-end et du back-end, j\'apporte des solutions robustes, scalables et orientées résultats.',
                'intro-p3': 'Aujourd\'hui, j\'enrichis mon expertise étape par étape dans les domaines DevOps, Cloud Computing, Réseaux informatiques et Project Management, afin de devenir un ingénieur complet capable de gérer l\'ensemble du cycle de vie d\'un produit : conception, développement, déploiement, optimisation et maintenance.',
                'intro-p4': 'J\'ai réalisé plusieurs projets efficaces et modernes, tout en me maintenant constamment à jour avec les dernières technologies, bonnes pratiques et architectures logicielles.',
                
                // Section About
                'about-title': 'À propos de moi',
                'about-subtitle': '5 ans d\'expérience en développement digital.',
                'about-p1': 'Avec cinq ans d\'expérience dans le développement digital, je conçois et développe non seulement des sites web, mais aussi des systèmes complets de gestion commerciale, robustes, sécurisés et parfaitement adaptés aux besoins métiers.',
                'about-p2': 'Mon expertise couvre aussi bien le frontend, où je crée des interfaces modernes et intuitives, que le backend, où je mets en place des architectures fiables, scalables et performantes.',
                'about-p3': 'Grâce à cette polyvalence, j\'ai pu réaliser plusieurs plateformes complexes intégrant gestion, automatisation, statistiques, sécurité et optimisation du flux de travail, tout en garantissant une expérience utilisateur fluide et professionnelle.',
                
                // Projets
                'projects-title': 'Projets Réalisés',
                'projects-subtitle': 'DÉCOUVREZ MES RÉALISATIONS PROFESSIONNELLES',
                'btn-read-more': 'Lire plus',
                
                // Parcours
                'parcours-title': 'Mon Parcours',
                'parcours-subtitle': 'ACADÉMIQUE ET PROFESSIONNEL',
                
                // Services
                'services-title': 'Mes Services',
                'services-subtitle': 'CE QUE JE PEUX FAIRE POUR VOUS',
                'service1-title': 'Développement Web Fullstack & Solutions Digitales',
                'service2-title': 'Systèmes Embarqués & Industrial IoT',
                'service3-title': 'DevOps & Cloud',
                'service4-title': 'Formations & Consulting',
                
                // Compétences
                'skills-title': 'Mes compétences',
                'skills-subtitle': 'Technologies avec lesquelles j\'ai travaillé',
                'skills-help': 'Laissez-moi vous aider'
            },
            en: {
                // Navigation
                'nav-home': 'Home',
                'nav-about': 'About',
                'nav-projects': 'Projects',
                'nav-services': 'Services',
                'nav-skills': 'Skills',
                
                // Section Home
                'welcome': 'Welcome to my world',
                'greeting': 'Hi I\'m Yassine',
                'title': 'Fullstack Developer',
                'intro-p1': 'Passionate about technological innovation, I am an expert Full Stack developer, capable of designing and building complete, high-performance web applications centered on user experience.',
                'intro-p2': 'Thanks to my deep mastery of front-end and back-end, I provide robust, scalable and results-oriented solutions.',
                'intro-p3': 'Today, I am enriching my expertise step by step in DevOps, Cloud Computing, Computer Networks and Project Management, in order to become a complete engineer capable of managing the entire product lifecycle: design, development, deployment, optimization and maintenance.',
                'intro-p4': 'I have completed several efficient and modern projects, while constantly staying up to date with the latest technologies, best practices and software architectures.',
                
                // Section About
                'about-title': 'About me',
                'about-subtitle': '5 years of experience in digital development.',
                'about-p1': 'With five years of experience in digital development, I design and develop not only websites, but also complete business management systems, robust, secure and perfectly adapted to business needs.',
                'about-p2': 'My expertise covers both the frontend, where I create modern and intuitive interfaces, and the backend, where I implement reliable, scalable and high-performance architectures.',
                'about-p3': 'Thanks to this versatility, I have been able to create several complex platforms integrating management, automation, statistics, security and workflow optimization, while ensuring a smooth and professional user experience.',
                
                // Projets
                'projects-title': 'Projects',
                'projects-subtitle': 'DISCOVER MY PROFESSIONAL ACHIEVEMENTS',
                'btn-read-more': 'Read More',
                
                // Parcours
                'parcours-title': 'My Journey',
                'parcours-subtitle': 'ACADEMIC AND PROFESSIONAL',
                
                // Services
                'services-title': 'My Services',
                'services-subtitle': 'WHAT I CAN DO FOR YOU',
                'service1-title': 'Fullstack Web Development & Digital Solutions',
                'service2-title': 'Embedded Systems & Industrial IoT',
                'service3-title': 'DevOps & Cloud',
                'service4-title': 'Training & Consulting',
                
                // Compétences
                'skills-title': 'My Skills',
                'skills-subtitle': 'Technologies I\'ve worked with',
                'skills-help': 'Let me help you'
            }
        };
        
        this.init();
    }
    
    init() {
        const langBtn = document.getElementById('langBtn');
        if (langBtn) {
            langBtn.addEventListener('click', () => this.toggleLanguage());
        }
        
        // Charger la langue sauvegardée ou français par défaut
        const savedLang = localStorage.getItem('portfolio-language') || 'fr';
        this.setLanguage(savedLang);
    }
    
    toggleLanguage() {
        const newLang = this.currentLanguage === 'fr' ? 'en' : 'fr';
        this.setLanguage(newLang);
    }
    
    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('portfolio-language', lang);
        
        // Mettre à jour le bouton avec les drapeaux
        const flagIcon = document.getElementById('flagIcon');
        if (flagIcon) {
            flagIcon.src = lang === 'fr' ? 'https://flagcdn.com/w40/fr.png' : 'https://flagcdn.com/w40/gb.png';
            flagIcon.alt = lang === 'fr' ? 'Français' : 'English';
        }
        
        // Mettre à jour tous les éléments avec data-fr et data-en
        this.updateElementsWithDataAttributes();
        
        // Mettre à jour les éléments avec des IDs spécifiques
        this.updateSpecificElements();
    }
    
    updateElementsWithDataAttributes() {
        const elements = document.querySelectorAll('[data-fr][data-en]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${this.currentLanguage}`);
            if (text) {
                element.textContent = text;
            }
        });
        
        // Update title attributes
        const titleElements = document.querySelectorAll('[data-fr-title][data-en-title]');
        titleElements.forEach(element => {
            const title = element.getAttribute(`data-${this.currentLanguage}-title`);
            if (title) {
                element.setAttribute('title', title);
            }
        });
    }
    
    updateSpecificElements() {
        // Mettre à jour les éléments par ID ou classe
        const elementsToUpdate = [
            { selector: '.heading', key: 'about-title', section: 'about' },
            { selector: '#projets-realises .heading', key: 'projects-title' },
            { selector: '.readMore', key: 'btn-read-more', all: true },
            { selector: '#services .heading', key: 'parcours-title' },
            { selector: '#compétences .heading', key: 'skills-title' },
            { selector: '#about .subtitle', key: 'about-subtitle' },
            { selector: '#projets-realises .subtitle', key: 'projects-subtitle' },
            { selector: '#services .subtitle', key: 'parcours-subtitle' },
            { selector: '#compétences .subtitle', key: 'skills-subtitle' },
            { selector: '#compétences .main-text span', key: 'skills-help' }
        ];
        
        elementsToUpdate.forEach(item => {
            const elements = item.all ? 
                document.querySelectorAll(item.selector) : 
                [document.querySelector(item.selector)];
                
            elements.forEach(element => {
                if (element && this.translations[this.currentLanguage][item.key]) {
                    if (item.section && !element.closest(`#${item.section}`)) return;
                    element.textContent = this.translations[this.currentLanguage][item.key];
                }
            });
        });
        
        // Update modal content if it's open
        this.updateModalContent();
    }
    
    getText(key) {
        return this.translations[this.currentLanguage][key] || key;
    }
    
    updateModalContent() {
        // Update modal content if a parcours item is currently displayed
        const modal = document.getElementById('parcoursModal');
        if (modal && modal.style.display === 'block') {
            const modalBadge = document.getElementById('modalBadge');
            const zoomBtn = document.getElementById('zoomBtn');
            const modalClose = document.querySelector('.modal-close');
            
            // Update category badge if it exists
            if (modalBadge) {
                const categoryClass = modalBadge.className;
                if (categoryClass.includes('academique')) {
                    modalBadge.textContent = this.currentLanguage === 'fr' ? 
                        modalBadge.getAttribute('data-fr-academique') || 'ACADÉMIQUE' : 
                        modalBadge.getAttribute('data-en-academique') || 'ACADEMIC';
                } else if (categoryClass.includes('professionnel')) {
                    modalBadge.textContent = this.currentLanguage === 'fr' ? 
                        modalBadge.getAttribute('data-fr-professionnel') || 'PROFESSIONNEL' : 
                        modalBadge.getAttribute('data-en-professionnel') || 'PROFESSIONAL';
                }
            }
            
            // Update button titles
            if (zoomBtn) {
                zoomBtn.title = this.currentLanguage === 'fr' ? 
                    zoomBtn.getAttribute('data-fr-title') || 'Voir en plein écran' : 
                    zoomBtn.getAttribute('data-en-title') || 'View fullscreen';
            }
            
            if (modalClose) {
                modalClose.title = this.currentLanguage === 'fr' ? 
                    modalClose.getAttribute('data-fr-title') || 'Fermer' : 
                    modalClose.getAttribute('data-en-title') || 'Close';
            }
        }
    }
}

// Initialiser le gestionnaire de langue quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});