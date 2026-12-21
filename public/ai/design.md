# Nimtech design

How a Nimtech page or app looks and where things go on it. Load this before designing or laying out anything for Nimtech. How the code is written is `https://design.nim.io/ai/code.md`; nothing there is restated here. A point keeps its number, so `design 12` names one rule.

## Colors

| Name | Hex | Use |
|---|---|---|
| Coral | #FE947C | Primary accent, calls to action, highlights |
| Peach | #EDA595 | Secondary accent, hover |
| Indigo | #6966DA | Interactive elements, links, info |
| Navy | #131322 | Primary text, dark backgrounds |
| Dark Navy | #252446 | Card backgrounds, sections |
| Mid Navy | #1D1D33 | Elevated surfaces, overlays |
| Light BG | #F3F3FA | Section backgrounds |
| Soft Purple | #EFEFFF | Subtle accents, borders |

Blue Gray: 50 #F8F8FC, 100 #F0F0F8, 200 #E2E2EE, 300 #CDCDD9, 400 #A5A5B8, 500 #7E7E94, 600 #5E5E72, 700 #454558, 800 #303042, 900 #1F1F30, 950 #141422.

1. Coral is for primary actions and key highlights, never a large background, because it loses its pull when it is everywhere.
2. Navy backgrounds carry white or light text. Coral and Peach carry Navy text, never light text.
3. Large background areas are neutrals. One accent color per element.
4. Every pairing meets WCAG 2.1 AA: Navy on Coral is 5.1:1, white on Indigo 4.6:1, white on Navy 16.8:1.
5. No color outside the palette.
81. Every text and icon meets WCAG 2.1 AA against what is behind it in every state, in light and in dark: 4.5:1 for text, muted text included, and 3:1 for large text, icons, focus rings and the border of a focused field. A selected, hovered or focused item is held to the same ratio. Only a disabled control is exempt.
82. A text color and its background are a pair from the same theme. A selected item takes the selected text on the selector tone of the theme in use, never a text color of one theme on a background of the other.
83. Every semantic token has a light and a dark value, both set in the same theme. No token is left to a default from anywhere else, so nothing light shows in dark mode and nothing dark in light mode. A page is checked in both themes before it ships.

## Typography

6. Headings in applications are Inter Semi-Bold 600, the same family as body text: Title XL 32/40px, Title L 24/24px, Title M 18/24px.
7. Body and interface text is Inter, `"Inter", system-ui, sans-serif`, one variable font file with weights 100 to 900 loaded with `font-display: swap` from `/fonts/inter.woff2`, as in the Mar components: 400 by default, 500 for emphasis, 600 for buttons and navigation. Body L 20/24px, Body M 18/24px, Body Base 16/24px.
8. 24px line height is the baseline for readable content.
97. Every text item is one line: titles, labels, names, values, tags, tabs, buttons, menu and sidebar items, rows, table cells, breadcrumbs and placeholders. It ends in an ellipsis where its box ends, and the full text is in its title or a tooltip.
98. Multiline is the exception, for body copy, descriptions and messages a person reads. A multiline block in a place of fixed size is clamped to its lines with an ellipsis.
99. Text never clips without an ellipsis, never pushes its container wider and never wraps a control onto a second line. The box that holds it can shrink: `min-width: 0` on a flex or grid item, `text-overflow: ellipsis` on an input.

## Logo

9. Clear space around the logo equals the height of the dot in the icon.
10. The logo is never distorted, rotated or given effects.
11. The dark version goes on light backgrounds and the light version on dark.
12. Minimum size is 24px height on screen and 10mm in print.
13. The wordmark "nimtech" is Titillium Web Semi-Bold, lowercase.

Files are under `https://design.nim.io/logos/digital/` and `https://design.nim.io/logos/print/`: `icon-text-dark`, `icon-text-light`, `icon-dark`, `icon-light`, `text-dark`, `text-light`, as SVG, PNG and PDF on screen and as `-bleed` and `-nobleed` SVG and PDF for print.

## Surfaces

14. Surfaces are told apart by a surface tone and a hairline before a shadow. A shadow means the thing floats.
15. Glass is chosen for a surface over imagery, never a default, and falls back to a solid surface under `prefers-reduced-transparency`.
16. No colored stripe down one side of a card, alert or row.
17. Surfaces nest in one order: page, section, card, row.
18. Never a card inside a card, and never a page inside a dialog, a section or a card.
19. Glass inside glass drops its own blur and shadow.
20. Where one rounded shape sits inset in another, the inner radius is the outer radius minus the inset.
84. The ground behind a rounded corner is the surface around it, in the same tone, so the corner reads as a curve and never as a notch of another color.
85. What fills a rounded surface fills it to the curve: a header, a table or an image at its edge takes the surface's radius on those corners, so no empty space shows between them. An edge that meets its container is square.

## Component sizes

| Token | Value | Used by |
|---|---|---|
| `--control-xs` | 1.5rem | Tabs and tags |
| `--control-sm` | 1.75rem | Buttons, icon buttons, toggle buttons, header buttons |
| `--control-md` | 2rem | Fields, dropdown triggers, menu and list rows, sidebar items |
| `--control-lg` | 2.25rem | Roomy list rows, fields on a coarse pointer |
| `--control-touch` | 3rem | Touch targets |
| `--control-pad-y` / `-x` | 0.25em / 0.6667em | Buttons, tab segments, toggle buttons |
| `--row-pad-x` | 0.75em | Fields, menu rows, list rows, sidebar items |
| `--container-pad` | 1.5em | Cards, dialogs, panels |
| `--gap-icon` | 0.5em | Between an icon and its label |
| `--gap-items` | 0.5em | Between controls in one row |
| `--gap-groups` | 1em | Between groups of controls |
| `--radius-control` | 0.375rem | Buttons, tags |
| `--radius-field` | 0.625rem | Fields, tabs, toggle groups, menus |
| `--radius-content` | 0.75rem | Cards, panels, tables |
| `--radius-dialog` | 1.25rem | Dialogs, glass cards |
| `--radius-full` | 999em | Icon buttons, pills, the mobile bar |

21. A control takes its height from the ladder and its padding from the tokens, so a button, a tab and a field side by side line up.
22. No size variants: no `sm` and `md`, no pixel number, no compact mode. A component scales with its font size.
23. An icon only button is a circle on the height of the text button beside it.
24. Tabs are one glass track with a hairline border and the field radius. The selected tab fills its full height in the selector tone, with no ring and no halo; the others are muted text at 0.75em, weight 500.
25. A label sits above its field. A placeholder is never a label.
96. A field's border at rest is a quiet line, 1.3:1 to 2:1 against its surface, never a dark outline: the label and the border tell it apart. Focus turns the border to the accent at 3:1 or more.

## Limits

Every value has a floor and a ceiling. A value of an app's own stays inside them; the token is the value to reach for first. Illustrated at `https://design.nim.io/colors` and `https://design.nim.io/components`.

| Contrast pair, WCAG, light and dark | Min | Max |
|---|---|---|
| Body text on its surface | 7:1 | 19:1 |
| Muted and faint text, inactive tabs, placeholders | 4.5:1 | ⅔ of the body text ratio on the same surface |
| Text on a selected or hovered tone | 4.5:1 | 19:1 |
| Large text from 1.5rem, icons, focus rings | 3:1 | 19:1 |
| Border of a field at rest | 1.3:1 | 2:1 |
| Border of a focused field | 3:1 | 19:1 |
| Selected or hover tone against the surface around it | 1.15:1 | 2:1 |
| Hairlines, dividers and card borders | 1.1:1 | 1.6:1 |

| Size | Min | Max | Token |
|---|---|---|---|
| Content text | 1rem | 1.25rem | `--nim-body-base` |
| Interface text: rows, sidebar items, menus, fields, buttons | 0.8125rem | 1rem | `--nim-body-sm` |
| Small text: tags, tab labels, overlines, captions | 0.75rem | 0.8125rem | `--nim-body-xs` |
| Control height | 1.5rem | 2.25rem | `--control-xs` to `--control-lg` |
| Sidebar and menu item height | 2rem | 2.25rem | `--control-md` |
| Touch target | 2.75rem | 3rem | `--control-touch` |
| Inline padding of a control | 0.5em | 0.75em | `--control-pad-x` |
| Inline padding of a row | 0.5em | 1em | `--row-pad-x` |
| Padding of a card, dialog or panel, every side | 1rem | 1.5rem | `--container-pad` |
| Sidebar and menu items from the edges of their container | 0.5em | 0.75em | `--gap-items` |
| Page gutter | 1rem | 1.5rem | `--page-gutter` |
| Between an icon and its label | 0.375em | 0.5em | `--gap-icon` |
| Between items in one row | 0.5em | 0.75em | `--gap-items` |
| Between groups of controls | 1em | 1.5em | `--gap-groups` |
| Between sections on an app page | 1.5rem | 2.5rem | |
| Between sections on a site | 3rem | 5rem | `--section-gap` |
| Radius of buttons, tags, sidebar and menu items | 0.25rem | 0.5rem | `--radius-control` |
| Radius of fields, tab tracks, menus | 0.5rem | 0.75rem | `--radius-field` |
| Radius of cards, panels, tables, the page | 0.625rem | 1rem | `--radius-content` |
| Radius of dialogs and glass cards | 1rem | 1.5rem | `--radius-dialog` |

89. No text is smaller than 0.75rem, and interface text is never larger than the content text beside it.
90. A radius is never more than half the height of its shape, unless the shape is a pill on `--radius-full`. An edge that meets its container is square, and an inner radius is never below 0.
91. Padding is equal on every side of a card, a dialog and a panel. A row has the same inline padding on both ends.
92. One row of controls shares one height, one radius and one gap.
93. Muted text stays below two thirds of the body text ratio on the same surface, so the hierarchy reads, and never drops below 4.5:1.
94. Pure white on pure black, and any pair above 19:1, is out in both themes.
95. Every limit holds in light and in dark, and on every surface a thing can sit on: page, section, card, sidebar, selected and hover tones.

## Sidebars

26. The sidebar on the left is navigation only: the pages of the app, grouped.
27. A side panel is a companion to the page: details of the selected thing, a preview, a filter. It opens at the end of the page, or at the start when it leads the content.
28. The sidebar toggle shows only while the sidebar is closed, fixed top left, and is never part of a page header.
29. A collapsed side panel draws nothing. The page owns the toggle that reopens it, as the outermost item of its header place.
30. An open or collapsed state a person sets is remembered and applied on the first paint.
86. A sidebar item is a row on `--control-md` with `--row-pad-x` inside it and `--gap-icon` between icon and label. Its label is Inter 600 at the size of the menu and list rows, never larger than the content text.
87. Sidebar items are inset from both sidebar edges by `--gap-items`, and group labels line up with the item labels, so a selected item never touches an edge.
88. The selected item fills its row in the selector tone with `--radius-control`, and hover takes the highlight tone with the same radius. Its text meets design 81 on that tone in both themes.

## The page header

The header has four places and a page fills them; it never adds one.

31. Top left: the icon and the title, the breadcrumb under it, then tags, then a short description.
32. Top right: the page's actions in one order everywhere. From the right: the more button, the primary action, Cancel or Edit, at most two secondary actions, then search.
33. Bottom left: tabs, always here, as one horizontal row.
34. Bottom right: search, filters and the view toggle.
35. No back button. The breadcrumb is the way back.
36. The primary create action reads Create with a plain plus on every page.
37. Nothing overflows the header at any width: text shrinks with an ellipsis and groups shrink before they overflow.
38. A title, a search, a tab or a page action never sits in the content, and content never sits in the header.

## Tabs

39. Tabs switch between two to five views of the same thing. They are not a second navigation.
40. Never tabs in the content and never tabs inside tabs.
41. The selected tab, like every filter, search and view option, lives in the query parameters, so a reload or a shared address shows the same page.
42. A view toggle such as list or grid is not a tab; it sits bottom right.

## Cards and sections

A section is a part of a page. A card is a thing that stands on its own.

43. The fields and settings of one record are sections: a title, a short description, its help or edit action beside the title, then label and value rows, with no frame around them.
44. A group on an overview or list page is a section, with a count or one action beside its title and a grid of cards or a table as its body.
45. An item repeated in a grid is a card, all of one size. A self contained unit with its own action is a card: a sign in card, a checkout summary with its order button in the footer, a small form filled once inside another page.
46. A page that is a whole form is sections with Save in the page header; a small form inside another page is a card with Save in its footer.
47. Sections can sit inside a card; a card never sits inside a card. A long list is a table and a short one is rows in a section or a card, never a card per row. A card has no shadow, and its body is padded, or edge to edge for a table, a chart or a map. An error or notice is its own card directly below the card it belongs to, out of the flow, so the main card never moves.

## Page types

Every app page is one of five types. Name the type before drawing anything; a page that fits none is a question for the design system, never a layout made up for one app.

48. List page: a collection. Create and the other actions top right, tabs bottom left, search, filters and the view toggle bottom right. The content is one collection, a grid where every cell has one width and the column count follows the space.
49. Table page: a list page whose whole content is one table, straight under the header, edge to edge, with a sticky header row and no section, card or title around it. Its add action is Create in the header.
50. Detail page: one record. Edit, Save, Cancel and the more menu are in the header. The content is sections in order, with fields as label and value rows that turn into inputs in place.
51. Create and edit page: a form edited at once. Cancel and Save are in the header, Save disabled until the form is complete with a tooltip naming what is missing. Labels sit above the inputs.
52. Dialog: a short task over the page, never a page of its own. The confirming action is last in the footer with Cancel before it.
53. The header owns the actions on every type; no section saves on its own.
54. While a page loads, one loader sits centered on the page and none sits in the content.

## Apps and sites

55. An app is a tool people sign in to and work in: one shell with a sidebar, every page one of the five types, dense and compact.
56. A site is pages people read: a top navigation bar and a hero, no sidebar, free composition of sections with room for motion and imagery.
57. Both use the same tokens, type and colors.
58. Above 48rem the app shell is the sidebar with the page beside it. The page is flat against the shell while the sidebar is closed and rounds its corners toward a pane that is open.
59. The page header collapses as the content scrolls, keeping the title and the actions.
60. Below 48rem there is no sidebar and no top bar. Top left is a floating menu button that opens the navigation as a dropdown from the top. Top right is a floating button that holds the page header. Bottom is a glass bar with the most important pages and the primary action.
61. The floating buttons have no bar behind them, and the content is padded so nothing sits under them at the top or under the bar at the bottom.
62. A layout an app builds for itself is drift, to be moved into the shared shell.

## Sign in and consent pages

63. One card under the wordmark: a title, one short lead, then the content.
64. Sign in methods are full width rows with icon, label and chevron.
65. Facts a person checks before deciding are a small key and value block.
66. Decision buttons are normal height, side by side.

## Describing an app

A design description of an app answers these in order.

67. Whether it is an app or a site.
68. The pages in the sidebar, grouped, and which few are on the mobile bar.
69. For each page: its type, its title, its actions top right, its tabs, and its search and filters.
70. For each detail page: its sections in order.
71. What opens as a dialog and what opens in a side panel.
72. The languages it speaks and whether it has a dark theme.

## Language selector

73. The selector sits in the navigation, top right: the short code of the current language and a chevron, opening a dropdown.
74. Each language is listed under its own name: Norsk, English.
75. The first visit follows the browser's language; after that the visitor's choice is kept.
76. Changing language changes the text in place with no reload.

## Motion

77. The mark is animated: a coral trace draws the N and a dot rides the stroke and lands as the dot of the mark. As the loader of every page it loops. In the navigation bar it plays once when the page opens and again on hover, then rests as the plain mark. `https://design.nim.io/graphics/loading-spinner.svg`
78. Nothing slides or fades in while a surface loads or measures. Transitions run on a change the person makes.
79. Timing: hover and color change 150ms; menus 200ms ease-out; expand and collapse 0.25s `cubic-bezier(0.4, 0, 0.2, 1)`; scroll reveal 600ms, staggered by 120ms; the loader 3s per loop.
80. Motion stops under reduced motion and the final state shows.
