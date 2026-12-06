# Organic Dairy Farm – Landing Page


## Features
- **Sticky header** with navigation, account links, wishlist and cart icons
- **Product carousels** with previous/next arrows
- **Animated product cards**
  - Second product photo fades and zooms in on hover
  - Product details panel slides up on hover
  - "Select Options" button swaps its text for a cart icon on hover
  - Tooltips for "Add To Wishlist" and "Add To Compare"
- **Accessibility "Help Center"** – a slide-in panel that lets visitors:
  - Zoom the page in and out
  - Increase or decrease the font size
  - Reset everything to the default settings
- **Scroll-to-top button** with smooth scrolling
- Sections for product categories, a founder quote, farm visits, services and a footer with social links

## Technologies
- **HTML5** – semantic sections (`header`, `main`, `section`, `nav`, `footer`)
- **SCSS** – organized into partials, with:
  - Variables for the color palette
  - Mixins for flexbox layout, transitions and buttons (including a mixin with a parameter)
  - Nesting and `&:hover` selectors
  - Compiled to a minified CSS file with a source map
- **CSS** – Flexbox, transitions, transforms, sticky/fixed positioning, vendor prefixes
- **JavaScript** – DOM selection, event listeners, inline style changes, state variables
- **Google Material Icons**

## Project structure
```
index.html             Main page
index.js               Help Center, tooltips and carousel logic
indexStyle.scss        SCSS entry file (imports the partials below)
_indexBasic.scss       Reset, font and base styles
_indexVarMix.scss      Color variable and mixins
_indexComponents.scss  Reusable buttons (.btn, .btn-outline)
_indexLayout.scss      Styles for each page section
indexStyle.min.css     Compiled, minified CSS
img/                   Images and icons
font/                  Nunito font
```

## How to run
Download or clone the repository and open `index.html` in a web browser. No installation needed.

To edit the styles, change the `.scss` files and compile them with Sass (for example the "Live Sass Compiler" extension in VS Code).

## What I learned
- Splitting styles into SCSS partials and reusing code with variables and mixins
- Building hover animations with only CSS transitions and transforms
- Adding accessibility options (zoom and font size) with JavaScript
- Building a product carousel by moving it with `translateX`

## Credits
The page design is based on the **WoodMart "Organic Farm"** demo theme by xtemos. I wrote all the HTML, SCSS and JavaScript myself as practice. The images, logos and design belong to their original owners.
