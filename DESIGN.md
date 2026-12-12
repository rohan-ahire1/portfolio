---
name: Rohan Ahire — Live Desktop
description: A portfolio built as an operating-system desktop where every project is a running app window.
colors:
  desk-cobalt: "#2238c9"
  desk-cobalt-deep: "#1a2c9e"
  wallpaper-grid: "rgba(255, 255, 255, 0.07)"
  chrome-paper: "#f3f2ee"
  chrome-bar: "#e4e2db"
  chrome-rule: "#d6d3ca"
  ink: "#15161a"
  ink-muted: "#55575f"
  ink-faint: "#74767e"
  signal-orange: "#ff6a2b"
  signal-orange-deep: "#e2521a"
  on-orange: "#15161a"
  orange-text: "#b83d0e"
  live-green: "#127a3a"
  live-dot: "#1fae55"
  menu-glass: "rgba(250, 250, 247, 0.94)"
  wallpaper-text: "#e8ebff"
  wallpaper-text-dim: "#c9d0ff"
  paper-white: "#ffffff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(76px, min(8vw, 12.5vh), 120px)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Onest, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 1.32
  title:
    fontFamily: "Onest, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Onest, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Onest, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.25
  label:
    fontFamily: "Onest, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.08em"
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  mark: "4px"
  control: "6px"
  button: "8px"
  window: "10px"
  tile: "14px"
  screen: "18px"
  dock: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "22px"
  2xl: "30px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "36px"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-deep}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "36px"
  run-button:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "10px 18px 10px 14px"
  window:
    backgroundColor: "{colors.chrome-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
  window-bar:
    backgroundColor: "{colors.chrome-bar}"
    textColor: "{colors.ink-muted}"
    height: "34px"
    padding: "0 8px 0 12px"
    typography: "{typography.ui}"
  url-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "4px 10px"
  menu-bar:
    backgroundColor: "{colors.menu-glass}"
    textColor: "{colors.ink}"
    height: "34px"
    padding: "0 12px"
  menu-item-active:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.control}"
    padding: "7px 8px"
  app-icon-tile:
    rounded: "{rounded.tile}"
    size: "56px"
  app-icon-label-selected:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.mark}"
    padding: "1px 5px"
  chip-stack:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "3px 8px"
  status-live:
    textColor: "{colors.live-green}"
  availability-pill:
    backgroundColor: "{colors.chrome-paper}"
    textColor: "{colors.live-green}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  phone-dock:
    backgroundColor: "{colors.chrome-paper}"
    rounded: "{rounded.dock}"
    padding: "8px"
---

# Design System: Rohan Ahire — Live Desktop

## Overview

**Creative North Star: "The Live Desktop"**

The portfolio is an operating-system desktop, not a scrolling page. A saturated cobalt wallpaper with a faint 32px grid carries the name printed huge in the bottom-left corner; warm off-white windows float above it, each one a real app with traffic lights, a URL field and, when it runs, the live product inside. The visitor works the site the way they work their own computer: click an icon, a window springs out of it, drag it, maximise it, close it.

Density is that of a working desktop: several windows open at once, small UI type, mono only where a computer would show mono (URLs, file text, data). Colour is disciplined. Cobalt is the world, off-white is the material, orange means "you can act here" or "this is selected", green means "this is live". Everything else is ink.

On a phone (below 900px wide or 600px tall) the desktop becomes a home screen: the same cobalt wallpaper and wordmark, a swipe shelf of window cards, an app grid, a floating dock, and each app opening as a full-screen sheet.

**Key Characteristics:**
- Cobalt grid wallpaper as the canvas; windows as the only content surface.
- Real window chrome: traffic lights, draggable title bars, URL fields, resize grips.
- Projects run live inside windows, not as screenshots behind links.
- One action colour (orange), one status colour (green), everything else ink on warm paper.
- Huge Bricolage wordmark on the wallpaper; Onest for every piece of UI; JetBrains Mono only for machine text.

## Colors

A drenched cobalt world, warm paper windows, and two signal colours that each mean exactly one thing.

### Primary
- **Desk Cobalt** (desk-cobalt): the wallpaper. Fills the whole viewport behind the windows on desktop and behind the hero, shelf and grid on phone. Deep Cobalt (desk-cobalt-deep) is its shade for darker wallpaper moments.
- **Wallpaper Grid** (wallpaper-grid): white at 7% opacity, drawn as 1px lines every 32px over the cobalt. It is texture, never a layout guide.

### Secondary
- **Signal Orange** (signal-orange): the only action and selection colour. Primary buttons, the "Run it here" button, the selected icon label, the hovered menu row, the Email dock button, focus rings, text selection, caret, the spinner arc, the menu-bar brand square.
- **Signal Orange Deep** (signal-orange-deep): hover state of orange fills, and orange as text ink where a fill would be too loud: README markdown heading marks, list markers, the before→after arrow in measured results, the phone sheet Back link.

### Tertiary
- **Live Green** (live-green) and **Live Dot** (live-dot): only for live and available status. The LIVE badge in a running window's title bar, the "Open to remote roles" menu-bar text, the availability pill on phone, and live-status pills in the case panel.

### Neutral
- **Chrome Paper** (chrome-paper): window bodies, dropdown menus, case panels, sheets, the dock.
- **Chrome Bar** (chrome-bar): window title bars, card bars and sheet bars, one step darker than the body.
- **Chrome Rule** (chrome-rule): scrollbar thumbs and the spinner track.
- **Ink** (ink): primary text on paper, the active segmented button fill, the Pattern app tile.
- **Ink Muted** (ink-muted): secondary text, inactive window titles, labels, metadata.
- **Ink Faint** (ink-faint): placeholders, struck-through "before" values, neutral status dots.
- **Menu Glass** (menu-glass): the translucent menu bar and phone status bar, always with backdrop blur.
- **Wallpaper Text** (wallpaper-text) and **Wallpaper Text Dim** (wallpaper-text-dim): the pitch and proof lines set directly on cobalt, under the white wordmark.
- **Paper White** (paper-white): URL fields, chips, secondary buttons, the mail textarea, and the page behind live screens.

### Named Rules
**The One Hand Rule.** Orange is the only colour that says "act" or "selected". No second accent, no blue links, no gradient buttons. If something is orange and not clickable or selected, it is either a document marker in deep orange ink or it is wrong.

**The Green Means Running Rule.** Green appears only when something is live or available right now. Never use it for success toasts, decoration or brand.

**The Project Tile Exception.** App-icon tiles carry each project's own brand accent (from the project's `accent` in content), because the icon is the project's identity, not the portfolio's. System apps use system colours: Pattern on ink, Resume on chrome paper, Email on signal orange.

## Typography

**Display Font:** Bricolage Grotesque (with sans-serif fallback), loaded via next/font
**Body Font:** Onest (with sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** A heavy, slightly quirky grotesque printed on the wallpaper like a desktop name, paired with a clean, neutral UI sans that reads as system type. Mono is the computer talking: URLs, file contents, numbers in tables.

### Hierarchy
- **Display** (800, clamp(76px, min(8vw, 12.5vh), 120px), 0.86): the "Rohan Ahire" wordmark on the wallpaper only. On phone it runs clamp(64px, 20vw, 108px).
- **Headline** (800, 34px, 1.02, -0.03em): document window titles (Pattern / About). Case panels use the same style at 30px; the 404 window at 28px.
- **Lead** (500, 21px, 1.32): the one-line pitch under the wordmark, max 24ch, in wallpaper text. 18px on phone.
- **Title** (600, 15px, 1.4): card captions and button text tier.
- **Body** (400, 14.5px, 1.55): case panels, mail, document windows (15px / 1.6 in docs). Prose capped at 68ch.
- **UI** (500, 13–14px): menu bar (14px), window titles (13px), bar buttons and icon labels (12.5px).
- **Label** (600, 12px, 0.08em, uppercase): section headings inside case and document windows ("Built with", "Measured", "Tools"), and the 11px LIVE badge.
- **Code** (400, 13.5px, 1.6): README.txt body; 12px in URL fields, 11px in phone card URL fields; also measured-result numbers and the loading line.

### Named Rules
**The Machine Text Rule.** JetBrains Mono is for what a computer would print: URLs, file text, numeric data, loading status. Everything a person reads as interface (tech-stack chips included) is Onest.

**The Wallpaper Name Rule.** Bricolage at display size appears once per screen, on the wallpaper, never inside a window.

## Layout

The desktop is a fixed 34px menu bar over a fixed desk that fills the rest of the viewport. Nothing scrolls at the page level; windows are absolutely positioned, draggable, resizable from a 16px corner grip, and stacked by focus. The icon grid sits on the right edge (two columns of 88px, 22px from the top and right). The wordmark is pinned bottom-left (40px from the left, 34px from the bottom). The first view boots with README top-left, Pointer behind, Recoup front-centre and Flaggo as a phone-shaped window on the right.

Live desktop sites render at a fixed 1280px wide inside the window and scale down to the window width (frame-fit), so they show their desktop layout at any window size. A maximised window drops the scaling and fills the desk at native width. Phone-shaped windows render a 390×844 frame scaled to the window inside an 8px black bezel with 18px screen corners. The case panel ("How I built it") docks at 320px beside the view when there is room, and overlays from the right at min(320px, 85%) when there is not.

Below 900px wide or 600px tall the menu bar and desk are hidden and the phone home takes over: a 40px sticky status bar, the wordmark hero, a horizontal snap shelf of window cards (min(78vw, 360px) each), a four-column app grid with 60px tiles, and a fixed floating dock (Email, Resume, LinkedIn, GitHub) inset 10px from the edges. Every app opens as a full-screen sheet with a 48px bar and a Back link.

Spacing runs on small steps (4, 6, 8, 10, 12, 14px) inside chrome and larger steps (18, 22, 26, 30px) for panel padding.

## Elevation & Depth

Depth is literal: windows float over the wallpaper with deep, cool, blue-tinted shadows, and focus is shown by lifting the front window. Inside windows everything is flat; borders are 1px hairlines at 10% black, and chips and buttons use a 1px ring shadow rather than a stroke.

### Shadow Vocabulary
- **Front window** (`box-shadow: 0 30px 60px -20px rgba(5, 10, 60, 0.55), 0 12px 24px -12px rgba(5, 10, 60, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.16)`): the focused window, phone shelf cards, the 404 window.
- **Back window** (`box-shadow: 0 18px 36px -18px rgba(5, 10, 60, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.14)`): every unfocused window.
- **Menu drop** (`box-shadow: 0 18px 40px -12px rgba(5, 10, 60, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.14)`): menu-bar dropdowns.
- **Icon tile** (`box-shadow: 0 8px 16px -6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25)`): app tiles, deepening on hover.
- **Orange lift** (`box-shadow: 0 12px 24px -10px rgba(120, 40, 0, 0.6)`): the Run button and primary buttons, a warm shadow under warm fills.
- **Ring** (`box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1)`): chips, the email field, secondary buttons.

### Named Rules
**The Focus Lifts Rule.** Only the front window gets the deep shadow and coloured traffic lights. Back windows sit lower with grey lights and muted titles.

**The Cobalt Shadow Rule.** Shadows that fall on the wallpaper are tinted navy (rgba(5, 10, 60, …)), never neutral black, so they read as cast on cobalt.

## Shapes

Soft, system-like corners that grow with the object: 4px for the tiny brand mark and icon labels, 6px for controls, chips and URL fields, 8px for buttons and media, 10px for windows and menus, 14px for app tiles, 18px for phone screens, 20px for the dock, and full pills for the Run button and availability pill. A maximised window loses its corners. Traffic lights and status dots are perfect circles (12px lights, 7px dots).

## Components

### Buttons
Compact, system-like, and quietly physical.
- **Shape:** gently rounded (8px), 36px tall.
- **Primary:** signal orange fill, ink (#15161a) 14px/600 text (white on this orange fails contrast), warm orange lift shadow. Hover darkens to deep orange and rises 1px.
- **Secondary:** white fill with a 1px ring and a small drop; hover rises 1px and deepens the shadow.
- **Bar buttons:** 24px tall, transparent, muted ink; hover gets an 8% ink wash; the active state (case panel open) is solid ink with white text.
- **Run it here:** an orange pill centred near the bottom of a poster, the one call to swap a screenshot for the live site.

### Chips
- **Style:** tech-stack chips are white, 6px corners, 1px ring, Onest 12px. Not mono.
- **Status pills:** text plus a 7px dot; green only when live, faint ink otherwise.

### Cards / Containers
- **Windows:** chrome paper body, 10px corners, chrome-bar title bar with traffic lights, a white mono URL field or a centred title, optional LIVE badge, bar buttons, and a resize grip.
- **Phone shelf cards:** a miniature window: 30px bar with static traffic lights and URL, a 4:3 screenshot, and a caption (15px bold name, 13.5px muted line).
- **Case panel:** chrome paper, 22px padding, headline-style project name, muted subtitle, meta row, blurb, uppercase section labels, stack chips, actions.

### Inputs / Fields
- **Mail textarea:** borderless white field filling the mail window; focus is an inset 2px orange ring.
- **Focus everywhere:** 2px orange outline, 2px offset. On the wallpaper icons, the outline turns white.

### Navigation
- **Menu bar:** 34px translucent bar with backdrop blur. Left: orange square mark and name, then Projects, Pattern, About, Resume, Contact. Right: "Open to remote roles" in live green, then the Mumbai clock. Items get an 8% ink wash on hover; dropdown rows fill orange on hover/focus with ink text.
- **Phone:** sticky status bar plus a floating frosted dock with Email highlighted orange.

### App Icons (signature)
56px tiles (60px on phone) with 14px corners, a project-accent fill and a white authored SVG glyph from one drawn set (24px grid, 1.75 stroke, round joins). Labels are white 12.5px with a soft text shadow; the selected label gets an orange highlight. A 5px white dot under the tile marks a running app. Hover lifts the tile 3px; press scales it to 0.96.

### Window Motion (signature)
Windows open from their icon: they scale up from 0.18 with a 6px blur, transform-origin set at the icon, over 0.55s on the expo-out curve (cubic-bezier(0.16, 1, 0.3, 1)); boot windows stagger. Closing reverses it over 0.32s. The case panel slides in 24px from the right over 0.35s; phone sheets rise from the bottom over 0.45s. Reduced motion makes all of it instant.

### Private Project Screens
Private projects show authored SVG art on chrome paper with a 16px dot pattern instead of a screenshot, with slow pulse, scan or marching-ants animation.

## Do's and Don'ts

### Do:
- **Do** keep the cobalt (#2238c9) wallpaper with its 32px white grid at 7% behind every desktop and phone-home view.
- **Do** put content in windows with real chrome: traffic lights, a title bar, and a mono URL field when the window shows a website.
- **Do** use signal orange (#ff6a2b) for every action and selection, and only for those. Text on an orange fill is always ink, never white; orange used as text on chrome is the darker #b83d0e.
- **Do** use green only for live or available status.
- **Do** render live desktop sites at 1280px and scale them to the window, except when maximised.
- **Do** switch to the home screen and full-screen sheets below 900px wide or 600px tall.
- **Do** set tech-stack chips, labels and all interface text in Onest; keep JetBrains Mono for URLs, file text and data.
- **Do** make every motion instant under prefers-reduced-motion.

### Don't:
- **Don't** add a second accent colour or use orange for decoration on the wallpaper.
- **Don't** use green for success, brand or decoration.
- **Don't** set Bricolage display type inside windows, or use it more than once per screen.
- **Don't** set chips, buttons or prose in mono.
- **Don't** pass a placeholder off as real: empty photo and video slots stay empty until real assets exist.
- **Don't** use neutral black shadows on the wallpaper; shadows cast on cobalt are navy-tinted.
