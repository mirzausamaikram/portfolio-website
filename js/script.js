// Add a class to the header when the user scrolls down
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetSelector = this.getAttribute('href');
        const target = document.querySelector(targetSelector);
        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Avatar-triggered profile panel
const avatarTrigger = document.getElementById('avatar-trigger');
const avatarAboutPanel = document.getElementById('avatar-about-panel');

if (avatarTrigger && avatarAboutPanel) {
    let hoverCloseTimer;
    const isTapOnlyMode = () => {
        return window.matchMedia('(max-width: 768px), (hover: none), (pointer: coarse)').matches;
    };

    const openProfile = () => {
        clearTimeout(hoverCloseTimer);
        avatarAboutPanel.classList.add('is-open');
        avatarAboutPanel.setAttribute('aria-hidden', 'false');
        avatarTrigger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('profile-open');
    };

    const closeProfile = () => {
        clearTimeout(hoverCloseTimer);
        avatarAboutPanel.classList.remove('is-open');
        avatarAboutPanel.setAttribute('aria-hidden', 'true');
        avatarTrigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('profile-open');
    };

    const closeProfileWithDelay = () => {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = setTimeout(() => {
            closeProfile();
        }, 120);
    };

    avatarTrigger.addEventListener('mouseenter', () => {
        if (isTapOnlyMode()) return;
        openProfile();
    });

    avatarTrigger.addEventListener('mouseleave', () => {
        if (isTapOnlyMode()) return;
        closeProfileWithDelay();
    });

    avatarAboutPanel.addEventListener('mouseenter', () => {
        if (isTapOnlyMode()) return;
        clearTimeout(hoverCloseTimer);
        openProfile();
    });

    avatarAboutPanel.addEventListener('mouseleave', () => {
        if (isTapOnlyMode()) return;
        closeProfileWithDelay();
    });

    avatarTrigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = avatarAboutPanel.classList.contains('is-open');
        if (isOpen) {
            closeProfile();
        } else {
            openProfile();
        }
    });

    avatarAboutPanel.addEventListener('click', (event) => {
        event.stopPropagation();
    });

    document.addEventListener('click', () => {
        closeProfile();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeProfile();
        }
    });
}

// Reveal elements on scroll
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -10% 0px'
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Add a gentle 3D tilt on project cards
document.querySelectorAll('.project-card').forEach(card => {
    const reset = () => { card.style.transform = ''; };

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 8;
        const rotateX = (0.5 - y) * 6;
        card.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', reset);
});

// Animate skill progress bars when they come into view
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                setTimeout(() => {
                    bar.style.width = progress + '%';
                    bar.classList.add('animate');
                }, 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
    htmlElement.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('light-mode');
    
    // Update icon and save preference
    if (htmlElement.classList.contains('light-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    }
});

// Scroll to Top Button
const scrollToTopBtn = document.getElementById('scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animated Counter for Stats
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const increment = target / 50; // Adjust speed
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target + '+';
                    }
                };
                
                updateCounter();
            });
            statObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statObserver.observe(statsSection);
}

// Featured projects carousel + modal
const featuredProjectsData = {
    'climate-loop': {
        title: 'Climate Loop - Vertical Energy Coordination for HK High-Rises',
        image: 'images/Climate-loop.png',
        description: 'Climate Loop coordinates air-conditioning cycles across high-rise apartments to reduce grid stress and resident energy costs. The platform combines 3D thermal visualization, weather integration, and optimization logic to make energy savings easy to understand and act on.',
        tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'React Three Fiber', 'Flask', 'Python', 'pytest'],
        github: 'https://github.com/mirzausamaikram/climate-loop',
        demo: ''
    },
    'microclimate': {
        title: 'MicroClimate HK - Hyperlocal Weather Web App',
        image: 'images/microclimate-hk.png',
        description: 'MicroClimate HK delivers hyperlocal forecasts with 3D map overlays and geospatial insights. It includes forecast comparisons, weather alerts, and interactive visual layers backed by a high-performance backend architecture.',
        tech: ['SvelteKit 2', 'TypeScript', 'Vite 5', 'Deck.gl', 'FastAPI', 'Docker'],
        github: 'https://github.com/mirzausamaikram/microclimate-hk',
        demo: ''
    },
    'goodclass': {
        title: 'GoodClass.AI',
        image: 'images/Good_Class.jpeg',
        description: 'Built during the JPMorgan Career LaunchPad Program, this AI-focused work involved developing practical backend capabilities for a real-world learning product. The project earned recognition through the JPMorgan Gold Prize Scholarship.',
        tech: ['Python', 'Gemini API', 'REST APIs', 'AI/ML'],
        github: '',
        demo: ''
    },
    'mrsmart': {
        title: 'MRsmartinspector',
        image: 'images/MRinspectorApp.png',
        description: 'MRsmartinspector is an AR/VR workplace safety solution built for Apple Vision Pro. It enables immersive inspection workflows and demonstrates practical spatial computing design in a fast-paced internship setting.',
        tech: ['Swift', 'VisionOS', 'Xcode'],
        github: 'https://github.com/mirzausamaikram/MRSmartApp',
        demo: ''
    },
    'hk-smart-transport': {
        title: 'HK Smart Transport',
        image: 'images/HK Smart Transport.svg',
        description: 'A Hong Kong public transportation app for navigating MTR, buses, ferries, and nearby points of interest. It combines interactive mapping, geocoding, multi-modal route planning, and AI-assisted itinerary generation.',
        tech: ['SvelteKit 2', 'Svelte', 'TypeScript', 'Leaflet', 'FastAPI', 'Python', 'OpenStreetMap'],
        github: 'https://github.com/mirzausamaikram/hk-smart-transport',
        demo: ''
    },
    'cchc-clinic': {
        title: 'CCHC Clinic System',
        image: 'images/CCHC Clinic System.svg',
        description: 'A student-built clinic management system supporting login, appointment booking and rescheduling, queue management, notifications, administrative reports, and CSV patient data import.',
        tech: ['Java', 'Jakarta Servlets', 'JSP', 'JavaBeans', 'DAO', 'JDBC', 'MySQL'],
        github: 'https://github.com/mirzausamaikram/CCHC-Clinic-System',
        demo: ''
    },
    'ecommerce': {
        title: 'Smile & Sunshine E-Commerce Platform',
        image: 'images/Smile & Sunshine E-Commerce Platform.png',
        description: 'A polished e-commerce experience with dual user interfaces and persistent state handling. The system focuses on usability and role-aware interactions without relying on backend infrastructure for core flow persistence.',
        tech: ['JavaScript', 'jQuery', 'localStorage', 'Responsive Design'],
        github: 'https://github.com/mirzausamaikram/Project_ITP4506',
        demo: ''
    },
    'php-app': {
        title: 'Dynamic Web Application',
        image: 'images/Dynamic Web Application.svg',
        description: 'A multi-service web architecture that links a PHP frontend, MySQL data layer, and Flask microservices. The project emphasizes service integration, data consistency, and robust error handling across systems.',
        tech: ['PHP', 'MySQL', 'Flask', 'REST API'],
        github: 'https://github.com/mirzausamaikram/PHP_Backend_Project',
        demo: ''
    }
};

const projectsTrack = document.getElementById('projects-track');
const projectsPrevBtn = document.getElementById('projects-prev');
const projectsNextBtn = document.getElementById('projects-next');
const projectsDots = document.getElementById('projects-dots');
const featuredProjectCards = projectsTrack ? Array.from(projectsTrack.querySelectorAll('.featured-project-card')) : [];

let projectIndex = 0;

const getCardsPerView = () => {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
};

const getMaxProjectIndex = () => Math.max(0, featuredProjectCards.length - getCardsPerView());

const renderProjectDots = () => {
    if (!projectsDots) return;
    const maxIndex = getMaxProjectIndex();
    projectsDots.innerHTML = '';

    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${i === projectIndex ? 'active' : ''}`;
        dot.type = 'button';
        dot.setAttribute('aria-label', `Go to project slide ${i + 1}`);
        dot.addEventListener('click', () => {
            projectIndex = i;
            updateProjectCarousel();
        });
        projectsDots.appendChild(dot);
    }
};

const updateProjectCarousel = () => {
    if (!projectsTrack || featuredProjectCards.length === 0) return;

    const maxIndex = getMaxProjectIndex();
    projectIndex = Math.min(projectIndex, maxIndex);
    const firstCard = featuredProjectCards[0];
    const trackStyles = window.getComputedStyle(projectsTrack);
    const gap = parseFloat(trackStyles.columnGap || trackStyles.gap || '0');
    const offset = projectIndex * (firstCard.offsetWidth + gap);

    projectsTrack.style.transform = `translateX(-${offset}px)`;

    if (projectsPrevBtn) projectsPrevBtn.disabled = projectIndex <= 0;
    if (projectsNextBtn) projectsNextBtn.disabled = projectIndex >= maxIndex;

    Array.from(projectsDots ? projectsDots.children : []).forEach((dot, idx) => {
        dot.classList.toggle('active', idx === projectIndex);
    });
};

if (projectsTrack && projectsPrevBtn && projectsNextBtn) {
    renderProjectDots();
    updateProjectCarousel();

    projectsPrevBtn.addEventListener('click', () => {
        projectIndex = Math.max(0, projectIndex - 1);
        updateProjectCarousel();
    });

    projectsNextBtn.addEventListener('click', () => {
        projectIndex = Math.min(getMaxProjectIndex(), projectIndex + 1);
        updateProjectCarousel();
    });

    window.addEventListener('resize', () => {
        renderProjectDots();
        updateProjectCarousel();
    });
}

const projectModal = document.getElementById('project-modal');
const projectModalBackdrop = document.getElementById('project-modal-backdrop');
const projectModalClose = document.getElementById('project-modal-close');
const projectModalTitle = document.getElementById('project-modal-title');
const projectModalImage = document.getElementById('project-modal-image');
const projectModalDescription = document.getElementById('project-modal-description');
const projectModalTech = document.getElementById('project-modal-tech');
const projectModalLinks = document.getElementById('project-modal-links');

const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
};

const openProjectModal = (projectId) => {
    const project = featuredProjectsData[projectId];

    if (!project || !projectModal) return;

    projectModalTitle.textContent = project.title;
    projectModalImage.src = project.image;
    projectModalImage.alt = `${project.title} preview`;
    projectModalDescription.textContent = project.description;

    projectModalTech.innerHTML = project.tech.map(tech => `<span>${tech}</span>`).join('');

    const links = [];
    if (project.demo) {
        links.push(`<a class="primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">Live Demo</a>`);
    }
    if (project.github) {
        links.push(`<a class="secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    }
    if (links.length === 0) {
        links.push('<span class="project-modal-kicker">Proprietary project details are limited.</span>');
    }

    projectModalLinks.innerHTML = links.join('');

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    projectModal.scrollTop = 0;
};

featuredProjectCards.forEach(card => {
    const projectId = card.getAttribute('data-project-id');

    card.addEventListener('click', (event) => {
        event.preventDefault();
        openProjectModal(projectId);
    });
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openProjectModal(projectId);
        }
    });
});

if (projectModalClose && projectModalBackdrop) {
    projectModalClose.addEventListener('click', closeProjectModal);
    projectModalBackdrop.addEventListener('click', closeProjectModal);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

// Work experience timeline interactions
const workExpTabs = Array.from(document.querySelectorAll('.workexp-company'));
const workExpDetails = document.getElementById('workexp-details');
const workExpRole = document.getElementById('workexp-role');
const workExpPeriod = document.getElementById('workexp-period');
const workExpLocation = document.getElementById('workexp-location');
const workExpPoints = document.getElementById('workexp-points');
const workExpMediaWrap = document.getElementById('workexp-media-wrap');
const workExpImage = document.getElementById('workexp-image');

if (workExpTabs.length > 0 && workExpDetails && workExpRole && workExpPeriod && workExpLocation && workExpPoints) {
    const renderWorkExpDetails = (tab) => {
        if (!tab) return;

        workExpTabs.forEach((button) => {
            const isActive = button === tab;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-selected', isActive ? 'true' : 'false');
            button.setAttribute('tabindex', isActive ? '0' : '-1');
        });

        const points = (tab.dataset.points || '').split('||').map((item) => item.trim()).filter(Boolean);

        workExpDetails.classList.add('is-refreshing');
        workExpRole.textContent = tab.dataset.role || '';
        workExpPeriod.textContent = tab.dataset.period || '';
        workExpLocation.textContent = tab.dataset.location || '';
        workExpPoints.innerHTML = points.map((item) => `<li>${item}</li>`).join('');

        if (workExpImage && workExpMediaWrap) {
            const imageSrc = tab.dataset.image || '';
            const imageAlt = tab.dataset.imageAlt || 'Work experience image';
            if (imageSrc) {
                workExpImage.src = imageSrc;
                workExpImage.alt = imageAlt;
                workExpMediaWrap.hidden = false;
            } else {
                workExpMediaWrap.hidden = true;
            }
        }

        window.setTimeout(() => {
            workExpDetails.classList.remove('is-refreshing');
        }, 180);
    };

    workExpTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            renderWorkExpDetails(tab);
        });

        tab.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                renderWorkExpDetails(tab);
            }
        });
    });

    renderWorkExpDetails(workExpTabs.find((tab) => tab.classList.contains('is-active')) || workExpTabs[0]);
}

// Ask About Usama: rule-based, local portfolio assistant
const askUsamaWidget = document.getElementById('ask-usama-widget');
const askUsamaPanel = document.getElementById('ask-usama-panel');
const askUsamaLauncher = document.getElementById('ask-usama-launcher');
const askUsamaClose = document.getElementById('ask-usama-close');
const askUsamaForm = document.getElementById('ask-usama-form');
const askUsamaInput = document.getElementById('ask-usama-input');
const askUsamaMessages = document.getElementById('ask-usama-messages');
const askUsamaSuggestions = document.getElementById('ask-usama-suggestions');

const askUsamaFallback = "I do not have a ready answer for that yet. Try asking about my skills, my education, GoodClass.AI, HK Smart Transport, or my awards or email me at mirzausamaikram@gmail.com and I will answer myself.";

const askUsamaAnswers = [
    {
        keywords: ['who', 'about', 'yourself', 'introduce', 'hello', 'hi', 'tell me'],
        answer: 'I am Usama Ikram, a Junior Software Engineer in Hong Kong. I graduated from HKIIT with a Higher Diploma in Software Engineering (Credit) in June 2026, with a GPA of 3.30. I build small real projects with Python, FastAPI, Java, and JavaScript, and I was a team member on GoodClass.AI in the JPMorgan Career LaunchPad, Summer 2025.'
    },
    {
        keywords: ['best', 'strongest', 'favourite', 'favorite', 'proud'],
        answer: 'My strongest full-stack project is HK Smart Transport, a Hong Kong public transport app with a FastAPI backend and a SvelteKit and TypeScript frontend. My most unusual project is MR Smart Inspector, a Swift and visionOS app for Apple Vision Pro, where I was one of the Top 4 performers in my STEAM internship and received a HK$5,000 award.'
    },
    {
        keywords: ['fastapi', 'backend api', 'python api'],
        answer: 'I have used FastAPI in HK Smart Transport, for routing, stations, geocoding, and bus ETA endpoints, in MicroClimate HK as the proposed backend API, and in my Event Ticket Logger, a ticket and incident API with MongoDB. I like FastAPI for its clear structure, Pydantic validation, and automatic API docs.'
    },
    {
        keywords: ['python'],
        answer: 'Python is my main language. I used it for GoodClass.AI question generation with the Gemini API, for the FastAPI backends in HK Smart Transport and Event Ticket Logger, for the Flask scheduling service in Climate Loop, and for data work with NumPy, Pandas, and Scikit-learn.'
    },
    {
        keywords: ['java'],
        answer: 'My main Java project is the CCHC Clinic System, built with Jakarta Servlets, JSP, JDBC, and MySQL, with booking and queue features. I also built a Musical Ensemble Management System and a Bank Teller Simulation in Java for coursework, using object-oriented design patterns.'
    },
    {
        keywords: ['goodclass', 'jpmorgan project', 'gemini project'],
        answer: 'GoodClass.AI was a team project in the JPMorgan Career LaunchPad, Summer 2025, where I was one team member in the IT and Technology Team. My part was Python and Gemini question generation: generating new multiple-choice and long questions at three difficulty levels, rewriting long-question structure, and adding a one-line title to each question.'
    },
    {
        keywords: ['hk smart', 'transport', 'bus', 'mtr'],
        answer: 'HK Smart Transport is my full-stack Hong Kong public transport app. The backend is FastAPI in Python, with separate routers for geocoding, stations, nearby search, route planning, points of interest, and CityBus ETA. The frontend is SvelteKit 5 with TypeScript and Leaflet maps, with pages for the map, route planner, itinerary, and nearby stations.'
    },
    {
        keywords: ['cchc', 'clinic', 'hospital', 'booking system'],
        answer: 'The CCHC Clinic System is an enterprise Java project built with Jakarta Servlets, JSP, JDBC, and MySQL. It handles clinic booking and queue work, so patients, appointments, and the waiting queue are managed in one system instead of on paper.'
    },
    {
        keywords: ['mr smart', 'inspector', 'vision pro', 'swift', 'ar', 'mixed reality'],
        answer: 'MR Smart Inspector is a Mixed Reality inspection app for Apple Vision Pro, built with Swift, SwiftUI, RealityKit, and Core ML during my STEAM internship in August to September 2025, where I was a Top 4 performer. It overlays inspection information in AR, classifies assets and defects, and supports maintenance reports.'
    },
    {
        keywords: ['climate', 'microclimate', 'weather', 'energy'],
        answer: 'Climate Loop is a concept platform for coordinating cooling schedules in Hong Kong high-rises, built with Next.js 14, TypeScript, Three.js for 3D thermal views, and a Python Flask scheduling service. MicroClimate HK is a hyperlocal weather idea using a SvelteKit front end and a FastAPI backend. In both projects the data is simulated or modelled, not live measured data, and I present them as concept builds.'
    },
    {
        keywords: ['ai', 'llm', 'machine learning', 'gemini', 'artificial intelligence'],
        answer: 'On GoodClass.AI I used Python with the Gemini API and Pydantic schemas to generate and structure exam questions. In coursework I earned an A in Artificial Intelligence and Machine Learning and used NumPy, Pandas, and Scikit-learn. In MR Smart Inspector I used Core ML for asset and defect classification.'
    },
    {
        keywords: ['algorithm', 'a star', 'a*', 'ucs', 'search', 'data structure'],
        answer: 'Yes. In my Hong Kong road network project I implemented A* Search and Uniform Cost Search (UCS) for shortest-path problems in Jupyter notebooks. I also studied data structures, sorting, and searching, and earned strong grades in Operating Systems and Discrete Mathematics.'
    },
    {
        keywords: ['language', 'speak', 'cantonese', 'urdu', 'english', 'hindi', 'arabic'],
        answer: 'I code in Python and Java, and I talk to people in English (fluent), Urdu, Hindi, and Punjabi (fluent), Arabic (advanced), and Cantonese (basic).'
    },
    {
        keywords: ['experience', 'internship', 'job', 'work', 'steam'],
        answer: 'I completed a STEAM internship in August to September 2025, building MR Smart Inspector and finishing as a Top 4 performer. In Summer 2025 I was in the IT and Technology Team for GoodClass.AI in the JPMorgan Career LaunchPad Phase 3 PathBuilders Program. Before software, I worked as a supervisor, which gave me real team and operations experience.'
    },
    {
        keywords: ['github', 'code', 'portfolio', 'linkedin', 'cv', 'resume'],
        answer: 'My GitHub is github.com/mirzausamaikram, my LinkedIn is linkedin.com/in/usama-ikram-bb08991b0, my portfolio is portfolio-website-six-xi-50.vercel.app, and you can download my CV from this portfolio. Please note that some projects, like GoodClass.AI, are team or company projects, so their code is not public.'
    },
    {
        keywords: ['contact', 'email', 'hire', 'job', 'available', 'reach'],
        answer: 'My target role is Junior Software Engineer or Graduate Trainee; Junior Software Engineer is my first choice. Junior Full Stack Developer is a fallback only, and I do not target Android roles. Contact me at mirzausamaikram@gmail.com, on LinkedIn at linkedin.com/in/usama-ikram-bb08991b0, or see my code at github.com/mirzausamaikram and my portfolio at portfolio-website-six-xi-50.vercel.app.'
    },
    {
        keywords: ['code', 'coding', 'programming language', 'languages does usama code', 'python', 'java'],
        answer: 'Usama codes primarily in Python and Java. His wider web and software tools include JavaScript, TypeScript, Swift, C#, HTML, CSS, PHP, React, FastAPI, Flask, Spring Boot, and SQL/MySQL.'
    },
    {
        keywords: ['speak', 'human language', 'urdu', 'hindi', 'punjabi', 'arabic', 'cantonese'],
        answer: 'Usama speaks English, Urdu, Hindi, Punjabi, and Arabic. He also speaks a little Cantonese.'
    },
    {
        keywords: ['project', 'built', 'portfolio'],
        answer: 'Usama has built Climate Loop, MicroClimate HK, GoodClass.AI, MRsmartinspector, HK Smart Transport, CCHC Clinic System, Smile & Sunshine, and a multi-service dynamic PHP web application.'
    },
    {
        keywords: ['hk smart transport', 'transport', 'bus', 'mtr', 'ferry'],
        answer: 'HK Smart Transport is a Hong Kong public transport navigator that combines MTR, bus, and ferry journey planning, interactive maps, nearby stations, and an AI-assisted itinerary experience. It uses SvelteKit, TypeScript, Leaflet, FastAPI, and Python.'
    },
    {
        keywords: ['cchc', 'clinic', 'appointment', 'queue'],
        answer: 'CCHC Clinic System is a Java clinic management project with login, appointment booking and rescheduling, queue management, notifications, admin reports, CSV import, JSP, Jakarta Servlets, JDBC, and MySQL.'
    },
    {
        keywords: ['goodclass', 'jpmorgan', 'launchpad'],
        answer: 'Usama was an IT and Tech Team Member on GoodClass.AI during the JPMorgan Career Launchpad. He helped build the Python and Gemini question-generation functionality and earned the JPMorgan Gold Prize and Summit Award.'
    },
    {
        keywords: ['mrsmart', 'vision', 'visionos', 'swift'],
        answer: 'MRsmartinspector is an AI-assisted AR maintenance application for Apple Vision Pro. Usama helped develop it with Swift and visionOS, and it ranked Top 4 in the VTC STEAM Program.'
    },
    {
        keywords: ['award', 'prize', 'scholarship', 'recognition'],
        answer: 'Usama won the JPMorgan Gold Prize of HK$2,000, the JPMorgan Summit Award of HK$1,000, and a VTC Scholarship of HK$5,000.'
    },
    {
        keywords: ['experience', 'work', 'job', 'fifa', 'intern'],
        answer: 'Usama has software experience through JPMorgan Career Launchpad and the VTC STEAM Program. He also has event operations experience from leading teams during international sporting events.'
    },
    {
        keywords: ['education', 'study', 'studied', 'diploma', 'hkiit', 'college', 'university', 'degree'],
        answer: 'I completed a Higher Diploma in Software Engineering (Credit) at HKIIT, Hong Kong, from September 2024 to June 2026, with a cumulative GPA of 3.30. My strongest modules included Operating Systems (A), Artificial Intelligence and Machine Learning (A), and Software Project Management (A).'
    },
    {
        keywords: ['gpa', 'grade', 'grades', 'marks', 'transcript'],
        answer: 'My cumulative GPA is 3.30 for my Higher Diploma in Software Engineering (Credit) at HKIIT, awarded in June 2026.'
    },
    {
        keywords: ['contact', 'email', 'linkedin', 'github', 'hire', 'available', 'reach'],
        answer: 'Usama is open to junior software engineering opportunities. Email mirzausamaikram@gmail.com, connect on LinkedIn at linkedin.com/in/usama-ikram-bb08991b0, or view code at github.com/mirzausamaikram.'
    }
];

const normalizeAskUsamaText = (text) => text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();

const findAskUsamaAnswer = (question) => {
    const normalized = normalizeAskUsamaText(question);
    let bestMatch = null;
    let bestScore = 0;

    askUsamaAnswers.forEach((item) => {
        const score = item.keywords.reduce((total, keyword) => {
            const normalizedKeyword = normalizeAskUsamaText(keyword);
            return total + (normalized === normalizedKeyword || normalized.includes(normalizedKeyword) ? 1 : 0);
        }, 0);

        if (score > bestScore) {
            bestMatch = item;
            bestScore = score;
        }
    });

    const match = bestScore > 0 ? bestMatch : null;
    return match ? match.answer : askUsamaFallback;
};

const addAskUsamaMessage = (text, sender) => {
    if (!askUsamaMessages) return;
    const message = document.createElement('div');
    message.className = `ask-usama-message ${sender}`;
    message.textContent = text;
    askUsamaMessages.appendChild(message);
    askUsamaMessages.scrollTop = askUsamaMessages.scrollHeight;
};

const setAskUsamaOpen = (open) => {
    if (!askUsamaPanel || !askUsamaLauncher) return;
    askUsamaPanel.classList.toggle('open', open);
    askUsamaPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
    askUsamaLauncher.setAttribute('aria-expanded', open ? 'true' : 'false');
    askUsamaLauncher.hidden = open;
    if (open) {
        window.setTimeout(() => askUsamaInput && askUsamaInput.focus(), 220);
    }
};

const submitAskUsamaQuestion = (question) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;
    addAskUsamaMessage(cleanQuestion, 'user');
    window.setTimeout(() => {
        addAskUsamaMessage(findAskUsamaAnswer(cleanQuestion), 'bot');
    }, 180);
};

if (askUsamaWidget && askUsamaPanel && askUsamaLauncher) {
    askUsamaLauncher.addEventListener('click', () => setAskUsamaOpen(true));
    askUsamaClose && askUsamaClose.addEventListener('click', () => setAskUsamaOpen(false));

    askUsamaForm && askUsamaForm.addEventListener('submit', (event) => {
        event.preventDefault();
        submitAskUsamaQuestion(askUsamaInput.value);
        askUsamaInput.value = '';
    });

    askUsamaSuggestions && askUsamaSuggestions.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-question]');
        if (!button) return;
        submitAskUsamaQuestion(button.dataset.question);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && askUsamaPanel.classList.contains('open')) {
            setAskUsamaOpen(false);
        }
    });
}