document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const hoverTargets = document.querySelectorAll('a, button, .project-link');
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.querySelector('.modal-close');

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        target.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    const revealElements = document.querySelectorAll('.project-item, .skill, .about-intro, .contact-heading, .contact-email');
    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));

    const projectData = {
        norvick: {
            title: 'Norvick Home',
            subtitle: 'Furniture E-commerce Landing Page',
            desc: 'Norvik Home is a furniture e-commerce landing page designed to bridge the gap between modern luxury aesthetics and authentic Nigerian living. The project explores how a furniture brand can create a sophisticated digital experience that feels both aspirational and culturally relatable.',
            role: 'UI/UX Designer',
            tools: 'Figma, FigJam',
            tags: ['Landing Page', 'Furniture', 'E-commerce'],
            images: [
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b494b5249584105.6a0b2d49263dd.png', cols: 2 },
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2011fa249584105.6a0c6a2e5cc4d.png', cols: 1 },
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/42907d249584105.6a0c6a2e5d955.png', cols: 1 },
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/71f70f249584105.6a0c752cc6510.png', cols: 2 },
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ff6a3e249584105.6a0c6a2e5d436.png', cols: 1 },
                { src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bae1e1249584105.6a0c40f9c7e39.png', cols: 1 },
            ],
            link: 'https://www.behance.net/gallery/249584105/Norvick-Home-Furniture-E-commerce-Landing-Page'
        },
        fitfirm: {
            title: 'Fit-Firm',
            subtitle: 'E-commerce Mobile App',
            desc: 'A comprehensive mobile e-commerce application designed to provide users with a seamless shopping experience for fashion and lifestyle products, featuring real-time order tracking, multiple payment options, and intuitive product discovery.',
            role: 'UI/UX Designer',
            tools: 'Figma, FigJam',
            tags: ['Mobile Design', 'E-commerce', 'iOS'],
            coverImage: 'fitfirm new/onboarding.jpg',
            sections: [
                {
                    title: 'Onboarding & Authentication',
                    desc: 'Welcoming splash screen with clear value proposition and social login options.',
                    layout: 'row',
                    images: [
                        'fitfirm new/onboarding.jpg',
                        'fitfirm new/onboarding-1.jpg',
                    ]
                },
                {
                    title: 'Login & Sign Up',
                    desc: 'Streamlined authentication with social login (Facebook, Google, Apple) and traditional email options.',
                    layout: 'row',
                    images: [
                        'fitfirm new/Login.jpg',
                        'fitfirm new/sign up.jpg',
                    ]
                },
                {
                    title: 'Password Recovery',
                    desc: 'Secure password reset flow with verification step.',
                    layout: 'row',
                    images: [
                        'fitfirm new/password reset.jpg',
                        'fitfirm new/password verification.jpg',
                    ]
                },
                {
                    title: 'Home & Product Discovery',
                    desc: 'Multi-category navigation with advanced filtering, sort options, and visual brand selector.',
                    layout: 'grid-2',
                    images: [
                        'fitfirm new/home page.jpg',
                        'fitfirm new/home page-1.jpg',
                        'fitfirm new/home page-2.jpg',
                        'fitfirm new/home page-3.jpg',
                    ]
                },
                {
                    title: 'Cart & Checkout',
                    desc: 'Dual CTA approach with transparent pricing, multiple payment options, and streamlined 3-step checkout.',
                    layout: 'row',
                    images: [
                        'fitfirm new/cart.jpg',
                        'fitfirm new/cart-1.jpg',
                        'fitfirm new/cart-2.jpg',
                    ]
                },
                {
                    title: 'Payment Flow',
                    desc: 'Multiple payment methods (PayPal, Credit/Debit Card, Apple Pay) with clear success confirmation.',
                    layout: 'row',
                    images: [
                        'fitfirm new/inform.jpg',
                        'fitfirm new/payments.jpg',
                        'fitfirm new/payment successful.jpg',
                    ]
                },
                {
                    title: 'Order Tracking',
                    desc: 'Visual progress tracker with color-coded status badges, real-time map integration, and estimated delivery time.',
                    layout: 'grid-2',
                    images: [
                        'fitfirm new/order track.jpg',
                        'fitfirm new/order tracker.jpg',
                        'fitfirm new/order tracker-1.jpg',
                        'fitfirm new/map tracker.jpg',
                    ]
                },
                {
                    title: 'Profile & Settings',
                    desc: 'User profile management with editable fields, settings, and notification preferences.',
                    layout: 'row',
                    images: [
                        'fitfirm new/profile.jpg',
                        'fitfirm new/profile-1.jpg',
                        'fitfirm new/settings.jpg',
                    ]
                },
                {
                    title: 'Notifications',
                    desc: 'Push notification system to drive engagement and repeat purchases.',
                    layout: 'single',
                    images: [
                        'fitfirm new/ntific.jpg',
                    ]
                },
            ],
            link: 'https://www.behance.net/gallery/248754655/Fit-Firm-E-commerce-App'
        },
        ude: {
            title: 'Ude',
            subtitle: 'Beauty E-commerce Shopping App',
            desc: 'A beauty e-commerce shopping app with seamless checkout flow, onboarding, and product exploration designed for beauty enthusiasts.',
            role: 'UI/UX Designer',
            tools: 'Figma',
            tags: ['Mobile Design', 'E-commerce', 'Beauty'],
            coverImage: 'Ude/Home.png',
            sections: [
                {
                    title: 'Onboarding',
                    desc: 'Engaging onboarding flow introducing key features and value proposition.',
                    layout: 'row',
                    images: [
                        'Ude/Onboarding.png',
                        'Ude/Onboarding-1.png',
                        'Ude/Onboarding-2.png',
                    ]
                },
                {
                    title: 'Authentication',
                    desc: 'Clean login and sign up screens with social auth options.',
                    layout: 'row',
                    images: [
                        'Ude/Login page.png',
                        'Ude/Login page-1.png',
                        'Ude/Sign Up.png',
                    ]
                },
                {
                    title: 'Home & Discovery',
                    desc: 'Product browsing with categories, featured items, and personalized recommendations.',
                    layout: 'row',
                    images: [
                        'Ude/Home.png',
                        'Ude/Explore.png',
                    ]
                },
                {
                    title: 'Shopping & Checkout',
                    desc: 'Seamless cart management and checkout flow with payment confirmation.',
                    layout: 'row',
                    images: [
                        'Ude/Cart.png',
                        'Ude/Checkout.png',
                        'Ude/Payment Cmfirmation.png',
                    ]
                },
                {
                    title: 'Profile & Navigation',
                    desc: 'User profile, menu navigation, insights, and redirect flows.',
                    layout: 'grid-2',
                    images: [
                        'Ude/Profile.png',
                        'Ude/Menu.png',
                        'Ude/Insight.png',
                        'Ude/Re-direct.png',
                    ]
                },
            ],
            link: '#'
        },
        aichatbot: {
            title: 'AI Chat Bot',
            subtitle: 'AI Chat Interface',
            desc: 'An AI chat interface designed for natural, conversational interactions. The design focuses on clean, intuitive layouts that make AI communication feel effortless and accessible.',
            role: 'UI/UX Designer',
            tools: 'Figma',
            tags: ['AI Interface', 'Mobile Design', 'UI/UX'],
            coverImage: 'Ai chat bot/iPhone 14 & 15 Pro Max - 1.png',
            sections: [
                {
                    title: 'Chat Interface',
                    desc: 'Clean, conversational interface with message bubbles and quick actions.',
                    layout: 'row',
                    images: [
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 1.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 2.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 3.png',
                    ]
                },
                {
                    title: 'Features & Interactions',
                    desc: 'Rich media support, voice input, and contextual suggestions.',
                    layout: 'grid-2',
                    images: [
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 4.jpg',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 5.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 8.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 9.png',
                    ]
                },
                {
                    title: 'Advanced Views',
                    desc: 'Settings, history, and advanced configuration screens.',
                    layout: 'row',
                    images: [
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 10.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 11.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 12.png',
                    ]
                },
                {
                    title: 'Additional Screens',
                    desc: 'Profile, notifications, and secondary flows.',
                    layout: 'row',
                    images: [
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 13.png',
                        'Ai chat bot/iPhone 14 & 15 Pro Max - 14.png',
                    ]
                },
            ],
            link: '#'
        },
        mechsketch: {
            title: 'MechSketch',
            subtitle: 'Robotics / Web Application',
            desc: 'A 3D interactive web application for designing, simulating, and validating robot task sequences visually. Users can select robots, place objects in a 3D scene, build action-based workflows, and run simulations — all before deploying to real-world robotics.',
            role: 'Design + Research',
            tools: 'Figma, React, Three.js',
            tags: ['Web App', '3D Interface', 'Robotics'],
            coverImage: 'mechsketch-cover.png',
            sections: [],
            link: 'https://mech-sketch-tlx8.vercel.app/'
        },
        finance: {
            title: 'Finance Color System',
            subtitle: 'Fintech / Design System',
            desc: 'A comprehensive color system for a fintech application blending trust, stability, and dynamic energy. The palette was built using Material Design approach — blue for trust, green for growth, yellow for energy, and clear status communication.',
            role: 'UI/UX Designer',
            tools: 'Figma',
            tags: ['Design System', 'Fintech', 'Colors'],
            coverImage: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/79de2a242694455.697230b69a711.png',
            sections: [
                {
                    title: 'Project Overview',
                    desc: 'The complete color system applied to a login form, demonstrating how colors work together in a real interface.',
                    layout: 'single',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/79de2a242694455.697230b69a711.png',
                    ]
                },
                {
                    title: 'Color Exploration',
                    desc: 'Exploring the palette through Material Design methodology — selecting key colors that represent trust, growth, and energy.',
                    layout: 'row',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/32917e242694455.697218559d903.png',
                        'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4503af242694455.697218559cfc9.png',
                    ]
                },
                {
                    title: 'Brand Color',
                    desc: 'Main brand color — builds trust and authority. Used for primary buttons, links, headers, and focused states.',
                    layout: 'single',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/72ea94242694455.69721e45e54ba.png',
                    ]
                },
                {
                    title: 'Secondary Colors',
                    desc: 'Growth (green), Information (yellow), and Neutral (gray) colors for supporting UI elements.',
                    layout: 'row',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/a7aedf242694455.69721f4e6ee62.png',
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/765b33242694455.69721f4e6f489.png',
                    ]
                },
                {
                    title: 'Neutral & Status Colors',
                    desc: 'Neutral grays for text and surfaces. Status colors for feedback — red for errors, orange for warnings, green for success.',
                    layout: 'row',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/9812a0242694455.6972294a3ccfc.png',
                        'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d695cd242694455.6972294a3db6c.png',
                    ]
                },
                {
                    title: 'Color Token Table',
                    desc: 'Colors assigned through semantic roles — Primary, On Primary, Container, and Surface — allowing the system to scale across components and themes.',
                    layout: 'row',
                    images: [
                        'https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/32219a242694455.69722cca10534.png',
                        'https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/dd0ff4242694455.69722cca0f7ea.png',
                        'https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/f4f2b3242694455.69722cca0fefb.png',
                    ]
                },
            ],
            link: 'https://www.behance.net/gallery/242694455/Finance-industry-Color-System'
        }
    };

    document.querySelectorAll('[data-project]').forEach(item => {
        item.addEventListener('click', () => {
            const key = item.dataset.project;
            const data = projectData[key];
            if (!data) return;

            let contentHTML = `
                <div class="modal-header">
                    <h1>${data.title}</h1>
                    <p>${data.desc}</p>
                    <div class="modal-meta">
                        <div class="meta-item">
                            <span class="meta-label">Role</span>
                            <span class="meta-value">${data.role}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Tools</span>
                            <span class="meta-value">${data.tools}</span>
                        </div>
                    </div>
                </div>
            `;

            if (data.sections && data.sections.length > 0) {
                data.sections.forEach(section => {
                    contentHTML += `
                        <div class="modal-section">
                            <h3 class="modal-section-title">${section.title}</h3>
                            <p class="modal-section-desc">${section.desc}</p>
                            <div class="modal-gallery layout-${section.layout}">
                                ${section.images.map(src => `<div class="gallery-item"><img src="${src}" alt="${data.title}" loading="lazy"></div>`).join('')}
                            </div>
                        </div>
                    `;
                });
            }

            if (data.link && data.link !== '#') {
                contentHTML += `<div style="margin-top:3rem"><a href="${data.link}" target="_blank" rel="noopener" class="modal-view-link">View Full Project &rarr;</a></div>`;
            }

            modalContent.innerHTML = contentHTML;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            modal.scrollTop = 0;
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    let lastScroll = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        header.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        lastScroll = currentScroll;
    });
});
