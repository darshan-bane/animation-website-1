//title animation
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


//discover 

const discover_tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.slide',
        start: 'top 20%',
        scrub: 2,
        ease: 'ease',
    }
})

discover_tl.to('.slide1', {
    y: 220
})
discover_tl.to('.slide2', {
    y: 220
})
discover_tl.to('.slide3', {
    y: 220
})
discover_tl.to('.slide4', {
    y: 220
})


// img circle

gsap.to('#circle-img', {
    clipPath: 'circle(100% at 50% 50%)',
    scrollTrigger: {
        trigger: '#img-section > .container',
        start: 'top top',
        scrub: 2,
        pin: true,
        onEnter: () => {
            document.body.classList.add('dark-theme')
        },
        onLeaveBack: () => {
            document.body.classList.remove('dark-theme')
        }
    }
})