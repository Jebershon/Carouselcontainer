## Carouselcontainer
A customizable Mendix pluggable widget that displays a responsive, animated carousel using Alice Carousel.
It supports dynamic slide lists, custom widget content, autoplay, fade transitions, draggable navigation, arrows, dots, and more.

## Features
Dynamic Slide List (add unlimited slides with caption + widget content)

✔ Supports all Mendix widgets inside slides

✔ Autoplay with configurable speed

✔ Fade or Slide animation

✔ Arrows & Dots toggle

✔ Draggable swipe navigation (mouse + touch)

✔ Infinite looping

✔ Smooth animation with configurable duration

✔ Responsive layout that adapts to screen size

✔ Clean & lightweight implementation using react-alice-carousel

## Usage
Drag Carouselcontainer onto your page in Mendix Studio Pro.

## Configure carousel options
| Property               | Description                           |
| ---------------------- | ------------------------------------- |
| **Arrows**             | Show left/right controls              |
| **Dots**               | Show navigation bullets               |
| **Autoplay**           | Automatically cycle slides            |
| **Autoplay Speed**     | Delay between each slide (ms)         |
| **Infinite**           | Loop back after last slide            |
| **Fade**               | Use fade animation instead of sliding |
| **Animation Duration** | Transition speed (ms)                 |
| **Draggable**          | Allow swipe / drag navigation         |


## Issues, suggestions and feature requests
Have feedback, found a bug, or want a new feature?
Create an issue on GitHub:
https://github.com/Jebershon/Carouselcontainer/issues

## Development and contribution

1. Install NPM package dependencies by using: `npm install`. If you use NPM v7.x.x, which can be checked by executing `npm -v`, execute: `npm install --legacy-peer-deps`.
1. Run `npm start` to watch for code changes. On every change:
    - the widget will be bundled;
    - the bundle will be included in a `dist` folder in the root directory of the project;
    - the bundle will be included in the `deployment` and `widgets` folder of the Mendix test project.

[specify contribution]
