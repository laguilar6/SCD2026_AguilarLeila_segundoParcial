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

const setupAudio = () => {
    const audio = document.getElementById('bg-audio');
    const btn = document.getElementById('sound-toggle');
    const iconMute = document.getElementById('icon-mute');
    const iconSound = document.getElementById('icon-sound');

    // Ajustamos el volumen (opcional, 0.0 a 1.0)
    audio.volume = 0.4; // Volumen al 40% para que no sea molesto

    btn.addEventListener('click', () => {
        if (audio.paused) {
            // Si está pausado, intentamos reproducir
            audio.play().then(() => {
                // Cambiamos los iconos si la reproducción fue exitosa
                iconMute.style.display = 'none';
                iconSound.style.display = 'block';
                btn.setAttribute('aria-label', 'Silenciar sonido');
            }).catch((error) => {
                console.error("Error al reproducir el audio:", error);
                alert("Hubo un problema al cargar el audio.");
            });
        } else {
            // Si está reproduciendo, lo pausamos
            audio.pause();
            iconSound.style.display = 'none';
            iconMute.style.display = 'block';
            btn.setAttribute('aria-label', 'Activar sonido');
        }
    });
};

// When everything is ready in the DOM, run this code.
document.addEventListener('DOMContentLoaded', () => {
    const lenis = setupLenis();
    sectionAnimation();
    setupInternalLinks(lenis);
    setupAudio(); // <-- Agregamos la llamada a la nueva función
});