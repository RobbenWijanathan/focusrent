// Keep the assets folder beside this file.
// Compile with Typst 0.14 or later. No packages required.
#let ink = rgb("111111")
#let accent = rgb("d71920")
#let paper = rgb("ffffff")
#set document(
  title: "FocusRent.",
  author: "Robben Wijanathan",
  description: "Website documentation and human-computer interaction notes for FocusRent.",
)
#set page(
  paper: "a4",
  fill: paper,
  margin: (x: 22mm, top: 20mm, bottom: 20mm),
  numbering: "1",
  number-align: center,
)
#set text(font: "Arial", size: 10.5pt, fill: ink, lang: "en")
#set par(leading: 0.55em, spacing: 0.7em)
#set heading(numbering: none)
#show heading.where(level: 1): set text(size: 15pt, weight: "bold", fill: accent)
#show heading.where(level: 1): set block(above: 5mm, below: 3mm)
#show raw: set text(font: "Consolas", size: 9pt)
#set list(indent: 3mm, body-indent: 2mm, spacing: 1.4mm, marker: text(fill: accent)[•])

#let screenshot(file, width: 100%) = block(width: 100%, breakable: false)[
  #align(center, image("assets/" + file, width: width))
]

#text(size: 33pt, weight: "bold")[FocusRent#text(fill: accent)[.]]
#v(4mm)
Robben Wijanathan \
NIM: 2802461681
#v(5mm)

= Overview
FocusRent is a website for renting cinema cameras and lenses in Jakarta. Users can browse equipment, compare daily prices, and fill in a rental request.

It is meant for filmmakers, student crews, and small production teams. They might plan a shoot on a laptop or check equipment on a phone. The goal is to put the equipment details and booking steps in one place.

The booking is still a demo. It shows a request summary, but it does not send a booking, reserve equipment, or take payment.

= Home
#screenshot("web-home.png", width: 160mm)

The Home page introduces the service. *Browse catalogue* opens the equipment list, while *Book equipment* opens the booking form. Featured items, categories, and brand links give users a few ways to start browsing.

#pagebreak()

= Catalogue
#screenshot("web-catalogue.png", width: 140mm)

The catalogue has 14 items. Each card shows a photo, main specs, price per day, *Details*, and a *Book* button.

- Search by equipment name, brand, or specs.
- Use category and brand filters together to narrow the list.
- If there are no results, *Clear filters* brings all items back.

= Booking
#screenshot("web-booking.png", width: 140mm)

Click *Book* on an item, choose a rental date and duration, then enter a name and phone number. Tick the terms checkbox and select *Review reservation*.

The estimate updates automatically. For example, Sony FX6 costs *Rp 3.000.000 for 3 days*. The return date updates too.

#pagebreak()

= About
#screenshot("web-about.png", width: 160mm)

The About page gives the service background. It also explains the *Zero Dust Protocol*: checking, cleaning, testing, and packing equipment before a rental. This helps users understand how the equipment is prepared.

= Rental terms
#screenshot("web-terms.png", width: 160mm)

The terms cover identity, minimum age, booking confirmation, rental periods, returns, equipment care, and liability. The FAQ answers basic rental questions.

Click a heading with + to read its details. The side menu jumps to each topic. Users can also open the terms from the booking form before agreeing.

#pagebreak()

= Human-computer interaction
HCI means human-computer interaction. In this project, the user wants to find suitable gear and prepare a rental request. The website responds to their choices and points out missing or incorrect details.

- *Feedback:* the item count and rental estimate update when inputs change.
- *Consistency:* pages use the same navigation, colours, buttons, and product cards.
- *Less to remember:* photos help users recognise gear. Clicking *Book* carries the selected item into the form.
- *Error handling:* messages explain what needs fixing, and keyboard focus moves to the first invalid field.
- *User control:* users can change filters, edit details, or start a new request. Escape closes the header menus.

#v(3mm)
#grid(columns: (48mm, 1fr), column-gutter: 8mm,
  [
    #screenshot("web-mobile.png", width: 46mm)

    On a phone, navigation moves into a Menu button and the filters wrap to fit.
  ],
  [
    #screenshot("web-errors.png", width: 83mm)

    The form needs an item, today or a future date in Jakarta, 1-30 whole days, a name, a 10-15 digit phone number, and agreement to the terms.
  ],
)

#grid(columns: (77mm, 1fr), column-gutter: 6mm,
  [#screenshot("web-review.png")],
  [A valid form shows a request summary. *New request* clears it so the user can start again.],
)

The code also includes form labels, image descriptions, a skip link, visible keyboard focus, and status announcements for assistive tools. Short explanations of camera terms such as *PL mount* would help beginners.

#pagebreak()

= Project files
- `index.html`, `catalogue.html`, `booking.html`, `about.html`, and `terms.html` are the five main pages.
- `assets/style.css` controls the layout and appearance.
- `assets/script.js` stores the equipment list and handles search, filters, estimates, and form checks.
- The image files in `assets` are used across the site.

= Running the website
Open `index.html` in a browser with JavaScript enabled. Keep the HTML files and `assets` folder together. There is no install or build step.

= Figma design
#screenshot("figma-booking.png", width: 110mm)

This is the original booking design. The Figma exports include the main pages, menus, equipment details, and booking states. The website follows the same flow with some layout changes. It uses editable dates and an on-page summary instead of the review dialog shown in Figma.

= Checks and limits
Browser checks on 5 Dec 2026 covered:
- Search, combined filters, empty results, and clearing filters.
- Selected equipment, price calculation, return dates, form errors, review, and reset.
- Opening terms, using the mobile menu, and closing it with Escape.

No JavaScript errors appeared during those checks. The mobile catalogue had no horizontal overflow at 390 px wide. No user study or full accessibility audit was done.

There is no database, live stock check, saved booking history, payment, or message delivery. The next steps are to add booking storage and availability checks, then test the flow with real users.

= References
The supplied Figma screenshot, `FocusRent - Main Screens.pdf`, `FocusRent - Web.pdf`, and the website's HTML, CSS, and JavaScript. The screenshots show the working website, except the Figma design above. Contact details shown in the form are demo data.
