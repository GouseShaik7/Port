document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       THEME TOGGLE (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }

    // Toggle click handler
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    /* ==========================================================================
       MOBILE DRAWERS & NAVIGATION
       ========================================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMenu();
        }
    });

    /* ==========================================================================
       STICKY NAVBAR & ACTIVE SECTIONS INDICATOR
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracker
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    /* ==========================================================================
       COMPETENCY DASHBOARD TAB SWITCHER
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));

            // Set active states
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');
            document.getElementById(`${targetTab}-tab`).classList.remove('hidden');
        });
    });

    /* ==========================================================================
       PRODUCT ANALYST SANDBOX (METRIC SIMULATOR)
       ========================================================================== */
    // Slider Inputs
    const inputTraffic = document.getElementById('input-traffic');
    const inputConversion = document.getElementById('input-conversion');
    const inputAov = document.getElementById('input-aov');
    const inputSpend = document.getElementById('input-spend');

    // Label Value Indicators
    const valTraffic = document.getElementById('val-traffic');
    const valConversion = document.getElementById('val-conversion');
    const valAov = document.getElementById('val-aov');
    const valSpend = document.getElementById('val-spend');

    // KPI Elements
    const kpiCustomers = document.getElementById('kpi-customers');
    const kpiCac = document.getElementById('kpi-cac');
    const kpiMonthlyRev = document.getElementById('kpi-monthly-rev');
    const kpiAnnualRev = document.getElementById('kpi-annual-rev');
    const kpiRoi = document.getElementById('kpi-roi');
    const verdictText = document.getElementById('verdict-text');

    // KPI Progress Bars
    const barCustomers = document.getElementById('bar-customers');
    const barCac = document.getElementById('bar-cac');
    const barMonthlyRev = document.getElementById('bar-monthly-rev');
    const barAnnualRev = document.getElementById('bar-annual-rev');

    const updateSandbox = () => {
        // Fetch raw values
        const traffic = parseInt(inputTraffic.value);
        const conversion = parseFloat(inputConversion.value);
        const aov = parseInt(inputAov.value);
        const spend = parseInt(inputSpend.value);

        // Update Slider Labels
        valTraffic.textContent = traffic.toLocaleString();
        valConversion.textContent = `${conversion.toFixed(1)}%`;
        valAov.textContent = `$${aov}`;
        valSpend.textContent = `$${spend.toLocaleString()}`;

        // KPI Calculations
        const customers = Math.round(traffic * (conversion / 100));
        
        let cac = 0;
        if (customers > 0) {
            cac = spend / customers;
        }

        const monthlyRev = customers * aov;
        const annualRev = monthlyRev * 12;

        let roi = 0;
        if (spend > 0) {
            roi = ((monthlyRev - spend) / spend) * 100;
        }

        // Format and Update KPI cards
        kpiCustomers.textContent = customers.toLocaleString();
        kpiCac.textContent = cac === 0 ? '$0.00' : `$${cac.toFixed(2)}`;
        kpiMonthlyRev.textContent = `$${monthlyRev.toLocaleString()}`;
        kpiAnnualRev.textContent = `$${annualRev.toLocaleString()}`;
        
        const formattedRoi = roi >= 0 ? `${roi.toFixed(0)}%` : `${roi.toFixed(0)}%`;
        kpiRoi.textContent = formattedRoi;

        // Progress bar scales (Max thresholds for visualization reference)
        const maxCust = 50000;
        const maxCac = 100;
        const maxMonthRev = 250000;
        const maxAnnRev = 3000000;

        barCustomers.style.width = `${Math.min((customers / maxCust) * 100, 100)}%`;
        barCac.style.width = `${Math.min((cac / maxCac) * 100, 100)}%`;
        barMonthlyRev.style.width = `${Math.min((monthlyRev / maxMonthRev) * 100, 100)}%`;
        barAnnualRev.style.width = `${Math.min((annualRev / maxAnnRev) * 100, 100)}%`;

        // Update Verdict Banner Styles and Copy
        const verdictBox = document.querySelector('.verdict-box');
        const roiValEl = document.getElementById('kpi-roi');

        if (roi < 0) {
            roiValEl.style.color = '#ef4444';
            roiValEl.style.textShadow = '0 0 10px rgba(239, 68, 68, 0.3)';
            verdictText.textContent = "Ad spend exceeds monthly revenues. Analyze user friction points, increase average order value (AOV), or run targeted conversion optimizations before expanding acquisition budget.";
        } else if (roi >= 0 && roi < 100) {
            roiValEl.style.color = 'var(--text-primary)';
            roiValEl.style.textShadow = 'none';
            verdictText.textContent = "Positive cash flow, but unit economics are tight. Explore upselling strategies to lift average order values (AOV) and reduce operational overhead.";
        } else if (roi >= 100 && roi < 300) {
            roiValEl.style.color = 'var(--primary)';
            roiValEl.style.textShadow = '0 0 10px rgba(59, 130, 246, 0.3)';
            verdictText.textContent = "Solid product-market fit and healthy acquisition costs. Focus on scaling traffic and driving repeat purchases to compound annual revenue growth.";
        } else {
            roiValEl.style.color = 'var(--primary-alt)';
            roiValEl.style.textShadow = '0 0 10px rgba(16, 185, 129, 0.3)';
            verdictText.textContent = "Exceptional unit economics! Very high Return on Investment (ROI) and highly optimized acquisition cost. Strongly recommend scaling marketing budgets and expanding product offerings.";
        }
    };

    // Bind Event Listeners
    const inputs = [inputTraffic, inputConversion, inputAov, inputSpend];
    inputs.forEach(input => {
        input.addEventListener('input', updateSandbox);
    });

    // Run initial calculations
    updateSandbox();

    /* ==========================================================================
       CONTACT FORM FEEDBACK AND LOGIC
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');
    const submitBtn = contactForm.querySelector('.form-submit-btn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Visual submitting feedback
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending Message <i class="fa-solid fa-circle-notch fa-spin"></i>';

        // Get Form Details for Mock Request
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        const subject = document.getElementById('form-subject').value;
        const message = document.getElementById('form-message').value;

        // Simulate secure API dispatch
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // Success feedback
            formStatus.className = 'form-status success';
            formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully. Mohammed will connect with you soon.`;
            
            // Clear input fields
            contactForm.reset();

            // Clear status alert after 6 seconds
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 6000);

        }, 1500);
    });
});
