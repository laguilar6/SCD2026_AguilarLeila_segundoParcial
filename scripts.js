// GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const setupLenis = () => {
    const wrapper = document.querySelector('.wrapper');
    const content = document.querySelector('.content');

    const lenis = new Lenis({
        infinite: true,
        wrapper: wrapper,
        content: content,
        syncTouch: true,
    });

    const snap = new Snap(lenis, {
        type: 'mandatory',
        debounce: 500,
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    ScrollTrigger.scrollerProxy(wrapper, {
        scrollTop(value) {
            if (arguments.length) {
                lenis.scrollTo(value, { immediate: true });
            } else {
                return lenis.scroll;
            }
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: wrapper.clientWidth,
                height: wrapper.clientHeight,
            };
        },
        pinType: 'transform',
    });

    const sections = document.querySelectorAll('section');

    snap.addElements(sections, {
        align: 'start',
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return lenis;
};

const sectionAnimation = () => {
    const wrapper = document.querySelector('.wrapper');
    const heros = document.querySelectorAll('.hero');

    heros.forEach((hero) => {
        const image = hero.querySelector('picture');
        const marquees = hero.querySelectorAll('svg');

        const ANIMATION = {
            IMAGE: {
                before: -50,
                after: 50,
            },
            MARQUEE: {
                before: 1.5,
                after: 0.5,
            },
        };

        const SHARED_SETTINGS = {
            ease: 'none',
            scrollTrigger: {
                scroller: wrapper,
                trigger: hero,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                fastScrollEnd: true,
            },
        }

        // Image Animation
        gsap.set(image, {
            yPercent: ANIMATION.IMAGE.before,
        });
        gsap.fromTo(
            image,
            {
                yPercent: ANIMATION.IMAGE.before,
            },
            {
                yPercent: ANIMATION.IMAGE.after,
                ...SHARED_SETTINGS,
            }
        );

        // Marquee/SVG Animation
        marquees.forEach((marquee) => {
            gsap.set(marquee, {
                scale: ANIMATION.MARQUEE.before,
            });
            gsap.fromTo(
                marquee,
                {
                    scale: ANIMATION.MARQUEE.before,
                },
                {
                    scale: ANIMATION.MARQUEE.after,
                    ...SHARED_SETTINGS,
                }
            );
        });
    });
};

const setupInternalLinks = (lenis) => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const id = link.getAttribute('href');
            const target = document.querySelector(id);
            if (!target) return;

            lenis.scrollTo(target, {
                offset: 0,
                duration: 1.2,
                easing: (t) => 1 - Math.pow(1 - t, 4),
            });
        });
    });
};

// When everything is ready in the DOM, run this code.
document.addEventListener('DOMContentLoaded', () => {
    const lenis = setupLenis();
    sectionAnimation();
    setupInternalLinks(lenis);
});