// FocusRent project documentation. Compile with Typst 0.14 or later.
// Keep the assets folder beside this file. No external Typst packages needed.
#let ink = rgb("171717")
#let muted = rgb("595959")
#let accent = rgb("d71920")
#let soft = rgb("f4f4f4")
#let rule = rgb("dedede")

#set document(
  title: "FocusRent - Project Documentation",
  author: "Robben Wijanathan",
  description: "A short guide to the FocusRent website and its human-computer interaction design.",
)
#set page(
  paper: "a4",
  margin: (top: 18mm, bottom: 18mm, x: 18mm),
  header-ascent: 5mm,
  header: context {
    if counter(page).get().first() > 1 {
      set text(size: 8pt, fill: muted)
      set par(spacing: 0pt, leading: 0pt)
      block(width: 100%, inset: (bottom: 2mm), stroke: (bottom: 0.5pt + rule))[
        #grid(columns: (1fr, auto), [*FOCUSRENT*], [Project documentation])
      ]
    }
  },
  footer: context {
    set text(size: 8pt, fill: muted)
    line(length: 100%, stroke: 0.5pt + rule)
    v(2mm)
    grid(columns: (1fr, auto), [Robben Wijanathan · 2802461681], counter(page).display("1 / 1", both: true))
  },
)
#set text(font: ("DM Sans", "Arial"), size: 10pt, fill: ink, lang: "en")
#set par(leading: 0.62em, spacing: 0.7em)
#set heading(numbering: none)
#show heading.where(level: 1): set text(size: 23pt, weight: "bold")
#show heading.where(level: 1): set block(above: 0pt, below: 6mm)
#show heading.where(level: 2): set text(size: 12pt, weight: "bold")
#show heading.where(level: 2): set block(above: 4mm, below: 2mm)
#show raw: set text(font: ("Consolas", "DejaVu Sans Mono"), size: 8.8pt)
#set list(indent: 3.5mm, body-indent: 2mm, spacing: 1.5mm)
#set enum(indent: 4mm, body-indent: 2mm, spacing: 1.5mm)

#let label(body) = {
  text(size: 8pt, weight: "bold", fill: accent, tracking: 0.9pt, body)
  v(3mm)
}
#let note(body) = block(width: 100%, fill: soft, inset: 3.5mm, stroke: (left: 2pt + accent), body)
#let shot(file, caption, width: 100%) = block(breakable: false)[
  #align(center, image("assets/" + file, width: width))
  #v(1.5mm)
  #text(size: 8pt, fill: muted, caption)
]
#let small(body) = text(size: 8.5pt, fill: muted, body)

// PAGE 1 - Overview
#label[PROJECT DOCUMENTATION / 05 DEC 2026]
#text(size: 45pt, weight: "bold", tracking: -1.2pt)[FocusRent#text(fill: accent)[.]]
#v(2mm)
#text(size: 15pt, fill: muted)[Cinema equipment rental website]
#v(7mm)
#grid(columns: (1fr, auto), column-gutter: 8mm,
  [*Robben Wijanathan* \ NIM: 2802461681],
  [#small[Website + HCI \ Figma design and front-end demo]],
)
#v(6mm)
#line(length: 100%, stroke: 2pt + accent)
#v(4mm)

#grid(columns: (1fr, 1fr), column-gutter: 7mm,
  [
    == What is this project?
    FocusRent is a website for browsing and renting cinema cameras and lenses in Jakarta. People can compare gear, see daily rates, and prepare a rental request.
  ],
  [
    == Why build it?
    Picking gear can take a while. The idea is to keep the photos, main specs, price, and booking steps in one place, so planning a shoot feels a bit easier.
  ],
)
#v(3mm)
#shot("figma-overview.png", [*Design overview.* The supplied Figma screenshot groups the main screens, catalogue results, booking states, menus, and shared components.], width: 145mm)

== Who is it for?
The intended users are filmmakers, student crews, and small production teams. They may plan on a laptop at home or quickly check gear on a phone before a shoot. These are design assumptions; no user interviews were supplied.

#note[
  *Main path:* Home → Catalogue → Book equipment → Review request. \
  This version is a front-end demo. It does not send a reservation, hold stock, or take payment.
]
#v(2mm)
#small[In this guide: browsing (p. 2), booking (p. 3), service information (p. 4), HCI (p. 5), and setup, checks, and sources (p. 6).]

#pagebreak()
// PAGE 2 - Home and catalogue
#label[02 / WEBSITE WALKTHROUGH]
= Find the right gear

== Home
#shot("web-home.png", [*Working website, top of Home.* The large headline explains the service. *Browse catalogue* starts exploring; *Book equipment* goes straight to the form. Featured items, categories, and brand links offer shortcuts further down.], width: 160mm)

== Catalogue
#shot("web-catalogue.png", [*Working website, top of Catalogue.* Fourteen items have photos, specs, daily rates, a *Details* disclosure, and a *Book* button. Search, category, and brand filters work together. The item count updates as the results change.], width: 160mm)

#small[*If nothing matches:* the page says “No equipment found.” *Clear filters* resets the search, category, and brand. *Equipment +* in the header also gives quick category and brand links.]

#pagebreak()
// PAGE 3 - Booking and feedback
#label[03 / BOOKING FLOW]
= Prepare a rental request
Choose *Book* on an item to carry it into the form. Then choose a date and duration, enter a name and phone number, accept the terms, and select *Review reservation*.

#shot("web-booking.png", [*Working booking example with made-up contact details.* Sony FX6 costs Rp 1.000.000 per day. For 3 days, the estimate is *Rp 3.000.000*. A 15 Jan 2027 start gives an 18 Jan 2027 return, at the collection time.], width: 161mm)

#v(3mm)
#grid(columns: (1fr, 1fr), column-gutter: 6mm,
  [
    == Missing details
    #shot("web-errors.png", [*Form error state.* Messages appear beside the fields. Focus moves to the first problem so the user can fix it.])
  ],
  [
    == Valid details
    #shot("web-review.png", [*Request summary.* The page clearly says the request was not sent and no payment was taken.])
    #v(2mm)
    *Form rules*
    - Pick an equipment item.
    - Use today or a future date in Jakarta.
    - Choose 1-30 whole days.
    - Enter a name and a 10-15 digit phone number.
    - Accept the Terms & Conditions.

    *New request* clears the form. Changing a field updates the estimate and hides the old summary.
  ],
)

#pagebreak()
// PAGE 4 - About and terms
#label[04 / SERVICE INFORMATION]
= Understand the service

== About
#shot("web-about.png", [*Working website, top of About.* The project presents FocusRent as a Jakarta rental service founded in 2014. Photos and the *Zero Dust Protocol* explain equipment checks, cleaning, testing, and packing. These are statements in the project content.], width: 160mm)

== Rental terms
#shot("web-terms.png", [*Working website, top of Rental Terms.* A side index jumps to each topic. Click a heading with + to open its answer. Topics cover identity, minimum age, booking confirmation, rental periods, returns, equipment care, liability, and common questions.], width: 160mm)

#small[*Why these pages matter:* users can understand the service and read the conditions before agreeing. The booking form also links to the terms in a new tab. A prepared request still needs written confirmation outside this demo.]

#pagebreak()
// PAGE 5 - Human-computer interaction
#label[05 / HUMAN-COMPUTER INTERACTION]
= Make the steps easy to follow
*HCI means human-computer interaction.* Here, the human wants suitable gear for a shoot. The computer shows choices, reacts to input, and helps catch mistakes. A useful interface should make the next step clear.

#set table(inset: 2.7mm, stroke: (top: none, bottom: 0.5pt + rule, left: none, right: none), align: left)
#table(
  columns: (34mm, 1fr),
  fill: (x, y) => if y == 0 { soft } else { none },
  table.header([*HCI idea*], [*How FocusRent uses it*]),
  [Clear feedback], [Filters change the item count. The booking estimate changes with the selected gear and duration.],
  [Familiar words], [Labels such as *Equipment*, *Rental date*, and *Book* describe the task directly. Prices use rupiah and a daily rate.],
  [Less to remember], [Photos and specs help users recognise items. Selecting *Book* carries the item into the form, and the estimate keeps it visible.],
  [Consistency], [The logo, navigation, product cards, and red accent follow the same style. The current page is underlined in the menu.],
  [Prevent and fix errors], [Date and duration limits guide input. Specific error text explains a problem, and focus moves to the first invalid field.],
  [User control], [Users can change filters, edit the form, start a new request, and open or close details. Escape closes the header menus.],
)
#v(5mm)
#grid(columns: (46mm, 1fr), column-gutter: 8mm,
  [
    #shot("web-mobile.png", [*Catalogue at 390 px wide.* The header uses a Menu button and the filters wrap to fit.])
  ],
  [
    == Context of use
    Someone planning a short film may compare prices carefully on a laptop. The same person might check one item on a phone while travelling. Search and filters reduce the amount of scrolling needed to find gear.

    == Access and readability
    The code includes form labels, image descriptions, a skip link, visible keyboard focus, and status announcements for assistive tools. Buttons and standard form controls also support keyboard use.

    The phone check showed no horizontal page overflow. This is a useful start, but it is not a full accessibility audit or proof that every user will find it easy.

    == One thing to improve
    Camera terms such as *PL mount* or *T1.5* may confuse beginners. Short explanations near the specs would help without making each card too busy.
  ],
)

#pagebreak()
// PAGE 6 - Implementation, evidence, and next steps
#label[06 / BUILD NOTES]
= Run it, check it, improve it

#grid(columns: (1fr, 1fr), column-gutter: 7mm,
  [
    == What is inside?
    ```text
    index.html       Home
    catalogue.html   Equipment list
    booking.html     Rental form
    about.html       Service story
    terms.html       Rental rules
    assets/
      style.css      Layout and style
      script.js      Data and interactions
      *.webp         Photos
    ```
  ],
  [
    == How to open it
    Open `index.html` in a modern browser with JavaScript enabled. No build step is needed. Keep the HTML files and `assets` folder together.

    == How it works
    *HTML* holds the page content, *CSS* controls the layout, and *JavaScript* handles search, filters, validation, and estimates. The 14-item product list is stored in `assets/script.js`.
  ],
)

== Figma and the working website
#grid(columns: (79mm, 1fr), column-gutter: 7mm,
  [
    #shot("figma-booking.png", [*Original booking design.* Rendered from the supplied main-screens PDF, page 3. Its December dates are sample design content.])
  ],
  [
    The Figma files show the five core pages plus menus, detail views, booking variants, and review states.

    The website keeps the main journey and visual style, with some layout changes. For example, the desktop header is in one row, the catalogue filters sit on the left, and item details open inside cards.

    Figma shows a review dialog with sample schedules. The website uses editable dates and an inline request summary instead.
  ],
)

== What was checked?
Browser checks on 5 Dec 2026 covered all five pages and the main interactions:
- Catalogue: 14 items; 4 with the Lenses filter; 1 when combined with Canon. Empty results and reset worked.
- Booking: selected item carried over; cost and return date updated; invalid fields were rejected; review and reset worked.
- Interface: terms opened and closed; the mobile menu opened, and Escape closed it. No uncaught JavaScript errors appeared during these checks.

== Current limits and next steps
There is no backend, saved booking history, live stock check, payment, or message delivery. Requests are not saved by the app. Next, add server-side booking storage and availability checks, then test the flow with real users. Ask them to find gear and prepare a request; watch for wrong clicks and confusing words.

#v(2mm)
#small[
  *Sources:* supplied `FocusRent - Main Screens.pdf` (5 pages), selected states from `FocusRent - Web.pdf` (121 pages), and `FocusRent Figma Screenshot.png`; plus the workspace HTML, CSS, JavaScript, and README. The native `FocusRent.fig` was supplied alongside the exports. Website images in this guide are browser screenshots; the design images are labelled separately. No user study or production booking service was supplied.
]
