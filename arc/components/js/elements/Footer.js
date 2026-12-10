import Component from "./Component.js";
import Style from "../../../core/Style.js";

// Loaded once, the first time anything imports the footer. PageLoader waits for it before showing a page.
Style.load(new URL("../../css/elements/footer.css", import.meta.url).href);

// The band at the bottom of a page, with its content stacked and centred.
//
// Options:
//   children - what goes inside
//   id, className
export default class Footer extends Component {
    constructor(options = {}) {
        super(options);

        this.items = options.children || [];
        this.id = options.id || null;
        this.className = options.className || "";
    }

    render() {
        const footer = document.createElement("footer");
        footer.className = "arc-footer";

        if (this.className) {
            footer.classList.add(...this.className.split(" "));
        }

        if (this.id) {
            footer.id = this.id;
        }

        const inner = document.createElement("div");
        inner.className = "arc-footer-inner arc-container arc-stack arc-center";
        footer.appendChild(inner);
        this.place(this.items, inner);

        return footer;
    }
}
