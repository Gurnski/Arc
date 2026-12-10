import Component from "./components/js/elements/Component.js";
import Text from "./components/js/elements/Text.js";
import Image from "./components/js/elements/Image.js";
import Page from "./components/js/elements/Page.js";
import { Container, Stack, Cluster, Grid } from "./components/js/elements/Layout.js";
import Section from "./components/js/elements/Section.js";
import Button from "./components/js/elements/Button.js";
import Badge from "./components/js/elements/Badge.js";
import Icon from "./components/js/elements/Icon.js";
import Orbit from "./components/js/elements/Orbit.js";
import Card from "./components/js/elements/Card.js";
import FlexCard from "./components/js/elements/FlexCard.js";
import Hero from "./components/js/elements/Hero.js";
import Footer from "./components/js/elements/Footer.js";
// New element, step 1 of 2: import it here. Template.js in that folder is a starter to copy.
// import Template from "./components/js/elements/Template.js";
import Meta from "./core/Meta.js";
import PageLoader from "./core/PageLoader.js";
import Style from "./core/Style.js";
// Only needed for the accessibility check in developer mode, see init() below
// import WCAG from "./core/WCAG.js";

const Arc = {
    Component,
    Text,
    Image,
    Page,
    Container,
    Stack,
    Cluster,
    Grid,
    Section,
    Button,
    Badge,
    Icon,
    Orbit,
    Card,
    FlexCard,
    Hero,
    Footer,
    // New element, step 2 of 2: list it here, and pages can use it as Arc.Template
    // Template,
    Meta,
    Style,

    // Creates a text element with the given content and options, and returns an object with the element and a mount() method.
    text(content, options = {}) {
        // The two link variants need an <a>, because a <p> can't have an href
        const isLink = options.variant === "link" || options.variant === "pageLoadText";
        const element = document.createElement(options.tag || (isLink ? "a" : "p"));

        element.textContent = content;

        // The look comes from the arc-text-* classes in arc/components/css/arc.css rather than inline styles,
        // so a site's stylesheet can change it.
        if (options.variant) {
            element.classList.add(`arc-text-${options.variant}`);
        }

        if (options.className) {
            element.classList.add(...options.className.split(" "));
        }

        if (options.variant === "link") {
            element.href = options.href || "#";
        }

        if (options.variant === "pageLoadText" && options.href) {
            // An <a> needs an href to be reachable with the keyboard; the click handler stops it navigating.
            element.href = `#${options.href}`;

            element.addEventListener("click", (event) => {
                event.preventDefault();
                Arc.loadPage(options.href);
            });
        }

        return {
            element,

            mount(parent) {
                parent.appendChild(element);
                return this;
            }
        };
    },

    // Swaps the page in pages/<name>.js into the root element. See PageLoader.loadPage().
    loadPage(name) {
        return PageLoader.loadPage(name);
    },

    // Initialises the framework and sets up the environment for the user. root is the element
    // pages render into, pages is the folder the page files live in, and styles are the
    // stylesheets every page shares. developerMode is a work in progress: turn it on with
    // Arc.init({ developerMode: true }).
    init({ root = "#app", pages = "./pages/", styles = [], developerMode = false } = {}) {
        if (developerMode) {
            console.log("[INFO] Developer mode is ON. Arc will log extra information to the console.");

            // Not switched on yet. Nothing is on the page while init() runs, so this would
            // have nothing to check: it needs to run after a page has been shown, e.g. at
            // the end of PageLoader.loadPage(). It also needs the WCAG import at the top.
            // console.log("[INFO] Checking accessibility...");
            // WCAG.Arc.checkAccessibility();
        }

        try {
            // Used for any page that doesn't set its own
            const siteMeta = {
                title: "Arc Framework",
                description: "A framework for building single page web applications.",
                keywords: "arc, framework, javascript, web, applications"
            };

            Meta.set({
                ...siteMeta,
                // Resolved relative to this file, so it works wherever the project is served from
                favicon: new URL("./favicon.ico", import.meta.url).href
            });

            // Arc's own stylesheet goes first, so the site's styles can override it
            const arcStyles = new URL("./components/css/arc.css", import.meta.url).href;
            PageLoader.setup(root, pages, siteMeta, [arcStyles, ...styles]);
            console.log("Arc framework initialised.");
        }
        catch (error) {
            console.error("Error initialising Arc framework:", error);
        }
    }
};

export default Arc;
