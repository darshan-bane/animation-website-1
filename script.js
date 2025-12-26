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


// img floating

const gridWrapper = gsap.utils.toArray('.grid-items')
gridWrapper.forEach(wrapper => {

    const boxes = wrapper.querySelectorAll('.box')

    boxes.forEach(box => {
        gsap.from(box, {
            y: 500,
            duration: 0.5,
            scrollTrigger: {
                trigger: box,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 4
            }
        })
    })
})

const heading = document.querySelector('.furniture-title')
const sections = gsap.utils.toArray('.grid-wrapper')

let text_h2 = gsap.timeline({
    scrollTrigger: {
        trigger: '#furniture-section > .container',
        start: 'top 70%',
        end: 'top 50%',
        scrub: 2,
        ease: 'ease',
        onEnter: () => {
            // updateHeading(i)
            gsap.set(heading, {
                position: 'fixed', bottom: 0,
            })
        },
        onEnterBack: () => {
            // updateHeading(i)
            gsap.set(heading, { position: 'relative', bottom: 0 })
        }
    }
})


// change text on scroll
sections.forEach((section, i) => {
    ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            updateHeading(i)
            if (i === 0) {
                document.body.classList.remove('dark-theme')
            }
        },
        onEnterBack: () => {
            updateHeading(i)
            if (i === 0) {
                document.body.classList.add('dark-theme')
            }
        }
    })
})

function updateHeading(index) {
    const headingTexts = ['Furniture', 'Fashion', 'Tech']
    heading.textContent = headingTexts[index]
}
updateHeading(0)

