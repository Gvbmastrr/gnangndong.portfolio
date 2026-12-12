'use strict';

function initProjectFilters() {
    const filters = document.getElementById('project-filters');
    if (!filters) return;

    const cards = Array.from(document.querySelectorAll('.project-card'));
    const buttons = Array.from(
        filters.querySelectorAll('[data-filter][data-value]')
    );

    const counter = document.getElementById('project-count');
    const empty = document.getElementById('no-projects');
    const reset = document.getElementById('reset-filters');

    const selected = {
        engine: 'all',
        language: 'all'
    };

    // Vérifie si un projet correspond au filtre sélectionné
    function matches(card, category, value) {
        return value === 'all' || (card.dataset[category] || '')
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .includes(value);
    }

    // Affiche ou masque un élément
    function setVisible(element, visible) {
        element.hidden = !visible;
        element.style.display = visible ? '' : 'none';
    }

    // Actualise les projets affichés
    function updateProjects() {
        let count = 0;

        cards.forEach(card => {
            const visible =
                matches(card, 'engine', selected.engine) &&
                matches(card, 'language', selected.language);

            setVisible(card, visible);

            if (visible) count++;
        });

        buttons.forEach(button => {
            button.setAttribute(
                'aria-pressed',
                String(
                    selected[button.dataset.filter] ===
                    button.dataset.value
                )
            );
        });

        if (counter) {
            counter.textContent =
                `${count} projet${count === 1 ? '' : 's'}`;
        }

        if (empty) {
            setVisible(empty, count === 0);
        }
    }

    // Initialise les boutons de filtrage
    buttons.forEach(button => {
        const category = button.dataset.filter;
        const value = button.dataset.value;

        if (!Object.prototype.hasOwnProperty.call(selected, category)) {
            return;
        }

        // Masque les filtres sans projet associé
        setVisible(
            button,
            cards.some(card => matches(card, category, value)) ||
            value === 'all'
        );

        button.addEventListener('click', () => {
            selected[category] = value;
            updateProjects();
        });
    });

    // Réinitialise les filtres
    if (reset) {
        reset.addEventListener('click', () => {
            selected.engine = 'all';
            selected.language = 'all';

            updateProjects();
        });
    }

    setVisible(filters, true);
    updateProjects();
}

// Gestion des animations au défilement
function initAnimations() {
    const elements = document.querySelectorAll('.fade-in');

    if (!('IntersectionObserver' in window)) {
        elements.forEach(element => {
            element.classList.add('visible');
        });

        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialisation du site
function init() {
    initProjectFilters();
    initAnimations();
}

// Attend le chargement complet du HTML
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {
        once: true
    });
} else {
    init();
}