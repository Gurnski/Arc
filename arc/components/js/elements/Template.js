import Component from "./Component.js";
import Style from "../../../core/Style.js";

// A STARTER FOR NEW ELEMENTS. Nothing uses this file; it's here to be copied.
//
// To make an element called Banner:
//   1. Copy this file to Banner.js in this folder, and copy template.css (in
//      arc/components/css/elements/) to banner.css.
//   2. In Banner.js, rename the class to Banner, change "template.css" in the Style.load
//      line to "banner.css", and change "arc-template" to "arc-banner" everywhere. Do the
//      same rename in banner.css.
//   3. Register it in arc/Arc.js. Two lines there are marked "New element".
//   4. Use it in a page: new Arc.Banner({ title: "Hello" })
//   5. Delete these notes from Banner.js, and the matching note at the top of banner.css.
//
// File names have to match their imports exactly, capitals included. Windows doesn't mind
// "banner.js" for "Banner.js", but most web hosts do, and the element won't load there.

// Loaded once, the first time anything imports the element. PageLoader waits for it before showing a page.
Style.load(new URL("../../css/elements/template.css", import.meta.url).href);

// Say here what the element is, in a line or two.
//
// Options:
//   title    - the heading
//   children - what goes inside: components, elements or text
//   onClick  - a function to run when the element is clicked
//   className, id
export default class Template extends Component {
    constructor(options = {}) {
        super(options);

        this.title = options.title || "";
        // Kept as "items", never "children". Component uses this.children for the components
        // it has mounted, and unmount() stops working if that gets overwritten.
        this.items = options.children || [];
        this.onClick = options.onClick || null;
        this.className = options.className || "";
        this.id = options.id || null;

        // Only for the optional part at the bottom of the class
        this.frame = null;
        this.update = this.update.bind(this);
    }

    // Builds the element and returns it. Component.mount() calls this and adds the result to the page.
    render() {
        const element = document.createElement("div");
        element.className = "arc-template";

        if (this.className) {
            element.classList.add(...this.className.split(" "));
        }

        if (this.id) {
            element.id = this.id;
        }

        if (this.title) {
            const title = document.createElement("h3");
            title.className = "arc-template-title";
            title.textContent = this.title;
            element.appendChild(title);
        }

        // place() takes components, elements, text or a list of them. Components placed this
        // way are unmounted along with this one, so there is nothing to tidy up by hand.
        const body = document.createElement("div");
        body.className = "arc-template-body";
        this.place(this.items, body);
        element.appendChild(body);

        // A listener on the element itself goes away with the element, so it needs no clean-up
        if (this.onClick) {
            element.addEventListener("click", this.onClick);
        }

        return element;
    }

    // ---------- Optional ----------
    // Everything below is for elements that listen to something outside themselves: the
    // window, the document or a timer. Those carry on after the page has gone unless
    // unmount() stops them. If the element doesn't need this, delete mount(), unmount(),
    // update() and the two lines for them in the constructor.

    mount(parent) {
        super.mount(parent);

        window.addEventListener("resize", this.update);

        // Not this.update() straight away. A page is put together before it goes on screen,
        // so anything measured during mount() comes out as 0. This waits for the next frame.
        this.frame = requestAnimationFrame(this.update);

        return this;
    }

    unmount() {
        window.removeEventListener("resize", this.update);
        cancelAnimationFrame(this.frame);
        super.unmount();
    }

    // An example to replace: tells the stylesheet how wide the element is, as --arc-template-width
    update() {
        if (!this.element) return;

        this.element.style.setProperty("--arc-template-width", `${this.element.offsetWidth}px`);
    }
}
