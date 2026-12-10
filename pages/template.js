import Arc from "../arc/Arc.js";

// A STARTER FOR NEW PAGES. Nothing links to this page; it's here to be copied.
//
// To make a page called contact:
//   1. Copy this file to contact.js in this folder, and copy styles/template.css to
//      styles/contact.css. A page's name can only have letters, numbers and dashes.
//   2. In contact.js, rename the class to Contact, fill in the five static values and
//      point styles at "./styles/contact.css".
//   3. Put the page's components in content().
//   4. Link to it from another page: new Arc.Button({ text: "Contact", page: "contact" })
//   5. Delete these notes from contact.js, and the matching note at the top of contact.css.
//
// To look at this page as it is, change the last line of script.js to Arc.loadPage("template").

export default class Template extends Arc.Page {
    // Shown in the browser tab and in search results
    static title = "Template page";
    static description = "A starter page to copy when adding a page to an Arc site.";
    static keywords = "arc, template";
    static author = "Your name";
    // Stylesheets only this page uses. Loaded before the page appears and removed when it's left.
    static styles = ["./styles/template.css"];

    // Returns the page's components, top to bottom
    content() {
        return [
            // First screen. It stays pinned while the next section slides up over it.
            new Arc.Hero({
                scrollHint: "Scroll",
                children: [
                    new Arc.Text("Page title", { tag: "h1", variant: "title", highlight: "title" }),
                    new Arc.Text("A sentence saying what this page is for.", { variant: "subtitle" }),
                    new Arc.Button({ text: "Back to Home", page: "home" })
                ]
            }),

            // Whatever follows a Hero needs variant "raised". That gives it a solid
            // background, and without one the pinned hero shows through.
            new Arc.Section({
                id: "content",
                variant: "raised",
                children: new Arc.Stack({
                    gap: "xl",
                    children: [
                        new Arc.Stack({
                            tag: "header",
                            className: "template-heading",
                            children: [
                                new Arc.Text("Section heading", { tag: "h2" }),
                                new Arc.Text("A line or two introducing this section.", { className: "arc-muted" })
                            ]
                        }),

                        new Arc.Grid({
                            min: "300px",
                            children: [
                                new Arc.Card({ title: "First card", text: "Replace these cards with the page's own content.", icon: "pages" }),
                                new Arc.Card({ title: "Second card", text: "Any Arc component can go here, or one you have written.", icon: "grid" })
                            ]
                        })
                    ]
                })
            }),

            new Arc.Footer({
                children: [
                    new Arc.Text("Footer text", { className: "arc-muted" }),
                    // Browsers take "#top" to mean the top of the page, so nothing needs that id
                    new Arc.Button({ text: "Back to top", href: "#top", variant: "ghost" })
                ]
            })
        ];
    }
}
