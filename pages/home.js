import Arc from "../arc/Arc.js";

const features = [
    {
        title: "Seamless page loading",
        text: "Pages are plain JavaScript modules. Arc.loadPage() swaps them in without reloading the browser, and if pages are clicked quickly, the newest one always wins.",
        icon: "pages"
    },
    {
        title: "Styles that travel with pages",
        text: "Each page lists its own stylesheets. Arc loads them before the page appears and removes them when you leave, so one page's styles never leak into the next.",
        icon: "palette"
    },
    {
        title: "Components",
        text: "Text, buttons, layouts and interactive pieces like the orbit and these cards are small classes you can put together into whole pages.",
        icon: "grid"
    },
    {
        title: "Titles and meta, handled",
        text: "Every page sets its own title and description, so browser tabs, bookmarks and search results always match what's on screen.",
        icon: "search"
    },
    {
        title: "Accessible by default",
        text: "Focus moves to each new page for screen readers, links work from the keyboard, and animations calm down for people who prefer reduced motion.",
        icon: "keyboard"
    },
    {
        title: "No build step",
        text: "Just HTML, CSS and JavaScript modules. No bundler, nothing to install and nothing to compile: save a file and refresh.",
        icon: "bolt"
    }
];

const steps = [
    {
        title: "Download Arc",
        text: "Get the latest version of Arc from GitHub.",
        icon: "download",
        background: "linear-gradient(135deg, #8b5cf6, #2a1166)",
        href: "https://github.com/Gurnski/Arc",
        linkText: "Open on GitHub"
    },
    {
        title: "Start it up",
        text: "Call Arc.init() in script.js and tell it which element your pages go in. index.html only needs that element and one script tag.",
        icon: "bolt",
        background: "linear-gradient(135deg, #6366f1, #1e1b4b)"
    },
    {
        title: "Write a page",
        text: "Add a file to the pages folder that exports a class extending Arc.Page. Give it a title, then return its components from content().",
        icon: "pages",
        background: "linear-gradient(135deg, #a855f7, #3b0764)"
    },
    {
        title: "Add components",
        text: "Fill the page with text, buttons, layouts and cards. Each one is a small class, so you can write your own the same way.",
        icon: "grid",
        background: "linear-gradient(135deg, #d946ef, #4a044e)"
    }
];

export default class Home extends Arc.Page {
    static title = "Arc Framework";
    static description = "A framework for building single page web applications.";
    static keywords = "arc, framework, javascript, web, applications";
    static author = "Daniel Rea";
    static styles = ["./styles/home.css"];

    content() {
        return [
            // First screen: stays pinned while the features section slides up over it
            new Arc.Hero({
                scrollHint: "Scroll",
                children: [
                    new Arc.Orbit({
                        center: new Arc.Image("./logo.png", { alt: "Arc" }),
                        items: [
                            new Arc.Image("./assets/javascript.svg", { alt: "JavaScript" }),
                            new Arc.Image("./assets/html.svg", { alt: "HTML" }),
                            new Arc.Image("./assets/css.svg", { alt: "CSS" })
                        ]
                    }),
                    new Arc.Text("A whole site in one page", { tag: "h1", variant: "title", highlight: "one page" }),
                    new Arc.Text("Arc is a lightweight JavaScript framework that loads pages, their styles and their content in place, without ever reloading the browser.", {
                        variant: "subtitle"
                    }),
                    new Arc.Cluster({
                        justify: "center",
                        className: "home-actions",
                        children: [
                            new Arc.Button({ text: "See what it does", href: "#features" }),
                            new Arc.Button({ text: "About Arc", page: "about", variant: "ghost" })
                        ]
                    })
                ]
            }),

            // Second screen: a card for each feature
            new Arc.Section({
                id: "features",
                variant: "raised",
                children: new Arc.Stack({
                    gap: "xl",
                    children: [
                        new Arc.Stack({
                            tag: "header",
                            className: "home-features-heading",
                            children: [
                                //new Arc.Badge("Features"),
                                new Arc.Text("Everything a page needs, loaded in place", { tag: "h2" }),
                                new Arc.Text("Move between pages like a normal website, while Arc quietly swaps the content, styles and details behind the scenes.", {
                                    className: "arc-muted"
                                })
                            ]
                        }),
                        new Arc.Grid({
                            min: "300px",
                            children: features.map((feature) => new Arc.Card(feature))
                        })
                    ]
                })
            }),

            // Third screen: get started
            new Arc.Section({
                id: "get-started",
                variant: "raised",
                children: new Arc.Stack({
                    gap: "xl",
                    children: [
                        new Arc.Stack({
                            tag: "header",
                            children: [
                                new Arc.Text("Get Started", { tag: "h2" }),
                                new Arc.Text("Ready to dive in? Here's how to get started with Arc.", {
                                    className: "arc-muted"
                                })
                            ]
                        }),
                        // One step open at a time; clicking another opens it
                        new Arc.FlexCard({ items: steps })
                    ]
                })
            }),

            new Arc.Footer({
                id: "arc-footer",
                children: new Arc.Stack({
                    gap: "xl",
                    children: [
                        new Arc.Text("Arc.js", { tag: "h2" }),
                        new Arc.Text("By Daniel Rea", {
                            className: "arc-muted"
                        }),
                        // Browsers take "#top" to mean the top of the page, so nothing needs that id
                        new Arc.Button({ text: "Back to top", href: "#top" })
                    ]
                })
            })
        ];
    }
}
