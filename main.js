// Initialize GSAP Plugins
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Animation
    const cursor = document.querySelector('.cursor');
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1
        });
    });

    // Hero Section Reveal: The Impact Merge
    const heroTl = gsap.timeline();
    
    // Start panes slightly off-screen and meeting in the center
    heroTl.from('.pane-left', { 
        xPercent: -120, 
        duration: 1.8, 
        ease: 'expo.out' 
    }, 0)
    .from('.pane-right', { 
        xPercent: 120, 
        duration: 1.8, 
        ease: 'expo.out' 
    }, 0)
    .from('.center-core', { 
        scale: 0, 
        rotation: -180, 
        duration: 1, 
        ease: 'back.out(2)' 
    }, 0.8)
    .to('.center-core', {
        boxShadow: '0 0 80px rgba(255,255,255,0.4)',
        duration: 0.3,
        yoyo: true,
        repeat: 1
    }, 1.2)
    .from('.pane-content > *', { 
        y: 30, 
        opacity: 0, 
        stagger: 0.1, 
        duration: 0.8, 
        ease: 'power2.out' 
    }, 1.5);

    // Remove the scroll-split behavior to keep them "together"
    // Only keeping a slight opacity fade on scroll to transition to next section
    gsap.to('#hero', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        opacity: 0,
        y: -100
    });

    // Integration Cards Animation
    gsap.from('.integration-card', {
        scrollTrigger: {
            trigger: '.integration-grid',
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1
        },
        y: 100,
        opacity: 0,
        stagger: 0.2
    });

    // Rube Goldberg Machine Ball Animation
    gsap.set('#machineBall', { xPercent: -50, yPercent: -50 });

    const rubeTl = gsap.timeline({
        scrollTrigger: {
            trigger: '#rube',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2,
            pin: '.rube-container'
        }
    });

    rubeTl.to('#machineBall', {
        motionPath: {
            path: '#ballPath',
            align: '#ballPath',
            alignOrigin: [0.5, 0.5],
            autoRotate: true
        },
        duration: 10,
        ease: 'none'
    });

    // Animate triggers as ball passes
    document.querySelectorAll('.trigger').forEach((trigger, index) => {
        rubeTl.from(trigger, {
            scale: 0.5,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(2)'
        }, index * 3); 
    });

    // Background Gradient Shift on scroll
    gsap.to('body', {
        scrollTrigger: {
            trigger: '#integration',
            start: 'top center',
            end: 'bottom center',
            scrub: 1
        },
        backgroundColor: '#0a0a1a'
    });
});
