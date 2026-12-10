import Component from "./Component.js";
import Style from "../../../core/Style.js";
import Icon from "./Icon.js";
import Button from "./Button.js";

// Loaded once, the first time anything imports the flex cards. PageLoader waits for it before showing a page.
Style.load(new URL("../../css/elements/flexcard.css", import.meta.url).href);

// Counts the FlexCards made so far, so every card on the page gets an id of its own
let sets = 0;

// A row of cards where one is open and the rest are narrow strips showing only their icon.
// Clicking a strip opens it and closes the card that was open. On narrow screens the row
// turns into a column. A single item gives one large card that is always open.
//
// Options:
//   items  - the cards, in order. Each one is an object with:
//              title      - the card's heading
//              text       - a line or two, shown while the card is open
//              icon       - the name of an Arc.Icon (e.g. "pages"), or any component or element.
//                           Without one the card shows its number.
//              background - what's behind the card: the address of a picture, or any CSS
//                           background such as "#2a1166" or "linear-gradient(...)"
//              href       - a link, shown as a button in the open card
//              page       - an Arc page for that button to load instead, e.g. "about"
//              linkText   - the button's label (default "Learn more")
//   active - which card starts open, counting from 0 (default 0)
//   className, id
export default class FlexCard extends Component {
    constructor(options = {}) {
        super(options);

        this.items = options.items || [];
        this.active = Math.min(Math.max(options.active ?? 0, 0), Math.max(this.items.length - 1, 0));
        this.className = options.className || "";
        this.id = options.id || null;

        // One { element, toggle } per card, filled in by render()
        this.cards = [];
    }

    render() {
        const set = ++sets;

        const element = document.createElement("div");
        element.className = "arc-flexcards";

        if (this.className) {
            element.classList.add(...this.className.split(" "));
        }

        if (this.id) {
            element.id = this.id;
        }

        // flexcard.css needs the number of cards to work out how wide the open one is
        element.style.setProperty("--flexcard-count", this.items.length);

        const row = document.createElement("div");
        row.className = "arc-flexcards-row";
        element.appendChild(row);

        this.cards = this.items.map((item, index) => {
            const card = this.renderCard(item, index, `arc-flexcard-${set}-${index + 1}`);
            row.appendChild(card.element);
            return card;
        });

        this.open(this.active);
        return element;
    }

    renderCard(item, index, id) {
        const card = document.createElement("article");
        card.className = "arc-flexcard";

        if (item.background) {
            card.style.setProperty("--flexcard-background", FlexCard.background(item.background));
        }

        // With only one card there is nothing to switch between, so its heading isn't a button
        const canToggle = this.items.length > 1;

        const heading = document.createElement("h3");
        heading.className = "arc-flexcard-heading";

        const toggle = document.createElement(canToggle ? "button" : "div");
        toggle.className = "arc-flexcard-toggle";

        const icon = document.createElement("span");
        icon.className = "arc-flexcard-icon";

        if (item.icon && typeof item.icon !== "string") {
            this.place(item.icon, icon);
        }
        else {
            // The title next to it already says what the card is, so screen readers can skip this
            icon.setAttribute("aria-hidden", "true");
            this.place(item.icon ? new Icon(item.icon) : String(index + 1), icon);
        }

        const title = document.createElement("span");
        title.className = "arc-flexcard-title";
        title.textContent = item.title || "";

        toggle.append(icon, title);
        heading.appendChild(toggle);
        card.appendChild(heading);

        // Two elements, because the outer one animates its height and the inner one gets cut off by it
        const body = document.createElement("div");
        body.className = "arc-flexcard-body";
        body.id = id;

        const content = document.createElement("div");
        content.className = "arc-flexcard-content";
        body.appendChild(content);

        if (item.text) {
            const text = document.createElement("p");
            text.className = "arc-flexcard-text";
            text.textContent = item.text;
            content.appendChild(text);
        }

        if (item.href || item.page) {
            this.place(new Button({
                text: item.linkText || "Learn more",
                href: item.href,
                page: item.page,
                variant: "ghost"
            }), content);
        }

        card.appendChild(body);

        if (canToggle) {
            toggle.type = "button";
            toggle.setAttribute("aria-controls", id);

            if (!item.title) {
                toggle.setAttribute("aria-label", `Card ${index + 1}`);
            }

            toggle.addEventListener("click", () => this.open(index));
        }

        return { element: card, toggle };
    }

    // Opens the card at this position and closes the rest. One card is always open, so
    // opening the card that's already open changes nothing.
    open(index) {
        if (!this.cards[index]) return;

        this.active = index;

        this.cards.forEach((card, position) => {
            const isOpen = position === index;
            card.element.classList.toggle("arc-flexcard--open", isOpen);

            if (card.toggle.tagName === "BUTTON") {
                card.toggle.setAttribute("aria-expanded", String(isOpen));
            }
        });
    }

    // Turns the background option into CSS. Colours and gradients are used as they are;
    // anything else is taken to be the address of a picture.
    static background(value) {
        if (CSS.supports("background", value)) {
            return value;
        }

        // A full address, because inside a stylesheet a relative one could point somewhere else
        return `url("${new URL(value, document.baseURI).href}")`;
    }
}
