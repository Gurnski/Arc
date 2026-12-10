// This file checks the site to ensure that the site conforms to WCAG standards.

export default class WCAG {
    static Arc = {
        checkAccessibility: checkAccessibility
    };
}

function checkAccessibility() {
    const issues = [];

    // Check for missing alt attributes on images
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
        if (!img.hasAttribute("alt") || img.getAttribute("alt").trim() === "") {
            issues.push(`Image with src "${img.src}" is missing an alt attribute.`);
        }
    });

    // Check for missing labels on form elements
    const formElements = document.querySelectorAll("input, select, textarea");
    formElements.forEach((element) => {
        if (!element.hasAttribute("id")) {
            issues.push(`Form element is missing an id attribute.`);
        }
    });

    // Check for sufficient color contrast (Level AAA requires a contrast ratio of at least 7:1 for normal text and 4.5:1 for large text)
    const elements = document.querySelectorAll("*");
    elements.forEach((element) => {
        const style = window.getComputedStyle(element);
        const color = style.color;
        const backgroundColor = style.backgroundColor;
        if (color && backgroundColor) {
            const contrastRatio = getContrastRatio(color, backgroundColor);
            if (contrastRatio !== null && contrastRatio < 7) {
                issues.push(`Element "${element.tagName}" has insufficient color contrast: ${contrastRatio.toFixed(2)}.`);
            }
        }
    });

    // Check for text size and scaling
    elements.forEach((element) => {
        const style = window.getComputedStyle(element);
        const fontSize = parseFloat(style.fontSize);
        if (fontSize < 12) {
            issues.push(`Element "${element.tagName}" has a font size of ${fontSize}px, which may be too small for readability.`);
        }
        if (fontSize > 24) {
            issues.push(`Element "${element.tagName}" has a font size of ${fontSize}px, which may be too large for readability.`);
        }
    });

    // Check for keyboard accessibility

    const focusableElements = document.querySelectorAll("a, button, input, select, textarea, [tabindex]");
    focusableElements.forEach((element) => {
        if (!element.hasAttribute("tabindex")) {
            issues.push(`Element "${element.tagName}" is missing a tabindex attribute for keyboard accessibility.`);
        }
    });

    // Check ARIA Labels
    const ariaElements = document.querySelectorAll("[aria-label], [aria-labelledby]");
    ariaElements.forEach((element) => {
        if (!element.hasAttribute("aria-label") && !element.hasAttribute("aria-labelledby")) {
            issues.push(`Element "${element.tagName}" is missing an ARIA label for accessibility.`);
        }
    });

    // Screen Reader Compatibility
    const screenReaderElements = document.querySelectorAll("[role]");

    screenReaderElements.forEach((element) => {
        const role = element.getAttribute("role");
        if (!role) {
            issues.push(`Element "${element.tagName}" is missing a role attribute for screen reader compatibility.`);
        }
    });    

    return issues;
}

// The contrast ratio between two colours as getComputedStyle() gives them, e.g. "rgb(243, 241, 250)".
// It runs from 1 (the same colour) to 21 (black on white). Returns null when it can't tell,
// which includes a see-through background: the colour behind it belongs to another element.
function getContrastRatio(color, backgroundColor) {
    const text = parseColor(color);
    const background = parseColor(backgroundColor);

    if (!text || !background || background.alpha === 0) {
        return null;
    }

    const lighter = Math.max(luminance(text), luminance(background));
    const darker = Math.min(luminance(text), luminance(background));
    return (lighter + 0.05) / (darker + 0.05);
}

function parseColor(value) {
    const parts = value.match(/[\d.]+/g);

    if (!value.startsWith("rgb") || !parts || parts.length < 3) {
        return null;
    }

    const [red, green, blue, alpha = 1] = parts.map(Number);
    return { red, green, blue, alpha };
}

// How bright a colour looks, from 0 (black) to 1 (white), using the formula in WCAG
function luminance({ red, green, blue }) {
    const [r, g, b] = [red, green, blue].map((channel) => {
        const value = channel / 255;
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
