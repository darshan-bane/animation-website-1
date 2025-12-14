gsap.fromTo('.site-title', {
    scale: 5.2,
    y: -200,
}, {
    scale: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.site-title',
        end: 'bottom top',
        invalidateOnRefresh: true,
        scrub: 2,
        ease: "expoScale(0.5,7,none)",
    }
})