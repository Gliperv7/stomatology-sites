tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "tertiary-fixed": "#dbe7f1",
                "inverse-surface": "#f2f7fb",
                "primary-container": "#18b7c9",
                "on-error-container": "#ffdad6",
                "on-primary-container": "#0c4f59",
                "on-primary-fixed": "#082f35",
                "surface-tint": "#109eb0",
                "primary-fixed": "#18b7c9",
                "secondary-container": "#0f6c8d",
                "on-surface": "#1c3142",
                "tertiary-container": "#eaf2f8",
                "surface-container-low": "#f8fbfe",
                "on-tertiary-container": "#4e6170",
                "primary": "#0f3f5f",
                "on-secondary-fixed-variant": "#0f5069",
                "secondary-fixed-dim": "#81c9e2",
                "outline": "#9fb4c4",
                "outline-variant": "#d4e2ec",
                "tertiary": "#164564",
                "on-primary-fixed-variant": "#0f6674",
                "surface-variant": "#cfe0eb",
                "on-error": "#690005",
                "primary-fixed-dim": "#12a7b9",
                "inverse-primary": "#0f6077",
                "error": "#ffb4ab",
                "surface-container-highest": "#d8e6ef",
                "background": "#edf5fa",
                "surface-container": "#e5f0f7",
                "inverse-on-surface": "#e8f1f7",
                "on-tertiary-fixed-variant": "#496070",
                "surface-container-high": "#deebf3",
                "secondary": "#5ea9c7",
                "on-tertiary-fixed": "#203646",
                "on-tertiary": "#365162",
                "on-secondary-container": "#ffffff",
                "surface": "#f4f9fc",
                "surface-dim": "#e6f0f6",
                "secondary-fixed": "#d4ebf5",
                "tertiary-fixed-dim": "#bfd3e2",
                "on-surface-variant": "#627b8d",
                "error-container": "#93000a",
                "on-secondary": "#154860",
                "surface-bright": "#fbfdff",
                "on-primary": "#ffffff",
                "on-background": "#1c3142",
                "surface-container-lowest": "#eef6fb",
                "on-secondary-fixed": "#1b4f66"
            },
            borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            spacing: {
                "margin-desktop": "64px",
                "container-max": "1440px",
                "unit": "4px",
                "margin-mobile": "20px",
                "gutter": "24px"
            },
            fontFamily: {
                "label-sm": ["Space Mono"],
                "headline-md": ["Outfit"],
                "body-md": ["Hanken Grotesk"],
                "display-lg": ["Outfit"],
                "headline-lg-mobile": ["Outfit"],
                "body-lg": ["Hanken Grotesk"],
                "label-tech": ["Space Mono"],
                "headline-lg": ["Outfit"]
            },
            fontSize: {
                "label-sm": ["11px", { "lineHeight": "1", "fontWeight": "700" }],
                "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }],
                "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "label-tech": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.1em", "fontWeight": "400" }],
                "headline-lg": ["40px", { "lineHeight": "1.2", "fontWeight": "700" }]
            }
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector("[data-slider-track]");
    const prev = document.querySelector("[data-slider-prev]");
    const next = document.querySelector("[data-slider-next]");
    const burgerToggle = document.querySelector("[data-burger-toggle]");
    const burgerMenu = document.querySelector("[data-burger-menu]");
    const ctaButtons = document.querySelectorAll("[data-scroll-target]");
    const form = document.querySelector("#lead-form");
    const formSubmit = form ? form.querySelector('button[type="button"]') : null;
    const feedback = document.querySelector("#form-feedback");

    if (track && prev && next) {
        const getStep = () => {
            const card = track.querySelector("[data-slider-card]");
            if (!card) return 320;
            return card.getBoundingClientRect().width + 32;
        };

        const slideNext = () => {
            const maxScrollLeft = track.scrollWidth - track.clientWidth;
            const nextLeft = track.scrollLeft + getStep();
            if (nextLeft >= maxScrollLeft - 4) {
                track.scrollTo({ left: 0, behavior: "smooth" });
                return;
            }
            track.scrollBy({ left: getStep(), behavior: "smooth" });
        };

        let autoSliderId = null;
        const startAutoSlider = () => {
            if (autoSliderId) return;
            autoSliderId = window.setInterval(slideNext, 4000);
        };
        const stopAutoSlider = () => {
            if (!autoSliderId) return;
            window.clearInterval(autoSliderId);
            autoSliderId = null;
        };

        prev.addEventListener("click", () => {
            track.scrollBy({ left: -getStep(), behavior: "smooth" });
        });

        next.addEventListener("click", () => {
            track.scrollBy({ left: getStep(), behavior: "smooth" });
        });

        track.addEventListener("mouseenter", stopAutoSlider);
        track.addEventListener("mouseleave", startAutoSlider);
        track.addEventListener("touchstart", stopAutoSlider, { passive: true });
        track.addEventListener("touchend", startAutoSlider, { passive: true });

        startAutoSlider();
    }

    ctaButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = document.querySelector(btn.getAttribute("data-scroll-target"));
            if (!target) return;
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            if (burgerMenu && burgerMenu.classList.contains("is-open")) {
                burgerMenu.classList.remove("is-open");
            }
        });
    });

    if (burgerToggle && burgerMenu) {
        burgerToggle.addEventListener("click", () => {
            burgerMenu.classList.toggle("is-open");
        });
    }

    if (formSubmit && feedback) {
        formSubmit.addEventListener("click", () => {
            if (form && !form.reportValidity()) {
                return;
            }
            feedback.classList.remove("hidden");
        });
    }
});
