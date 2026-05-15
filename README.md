# Frontend Mentor - Rock Paper Scissors Lizard Spock Solution

This is my solution to the [Rock, Paper, Scissors challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH).  
The project was built to improve my frontend development skills by working with component structure, game logic, responsive layouts, and dynamic UI interactions using JavaScript.

---

# Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [Features](#features)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
- [Author](#author)

---

# Overview

## The Challenge

Users should be able to:

- View the optimal layout depending on their device screen size
- Play Rock, Paper, Scissors against the computer
- Play the bonus version: Rock, Paper, Scissors, Lizard, Spock
- See game results instantly
- Track and update scores dynamically
- Experience interactive animations and transitions

---

## Screenshot

![Project Screenshot](./images/Screenshot%20from%202026-05-15%2016-46-37.png)

---

## Links

- Solution URL: [Frontend Mentor Solution](#)
- Live Site URL: [Live Demo](https://taacocamp.github.io/rock-paper-scissors-lizard-spock/)

---

# My Process

## Built With

- Semantic HTML5
- CSS3 Custom Properties
- Flexbox
- CSS Grid
- Vanilla JavaScript
- Mobile-first workflow
- Responsive Design Principles

---

## Features

- Interactive gameplay
- Dynamic computer choice generation
- Responsive UI across devices
- Score tracking system
- Animated ripple winner effect
- Modal rules section
- Clean component-based structure
- Smooth transitions and hover states

---

## What I Learned

This project helped me improve my understanding of:

- DOM manipulation
- Game logic implementation
- Conditional rendering
- CSS positioning and layering
- Animation performance optimization
- Managing UI states dynamically
- Responsive component layouts

One major thing I improved on was handling game logic dynamically instead of hardcoding every possible outcome.

Example:

```js
const rules = {
  rock: ["scissors", "lizard"],
  paper: ["rock", "spock"],
  scissors: ["paper", "lizard"],
  lizard: ["spock", "paper"],
  spock: ["scissors", "rock"],
};

function getWinner(player, computer) {
  if (player === computer) return "draw";

  return rules[player].includes(computer)
    ? "player"
    : "computer";
}

I also learned how to create animated ripple effects using CSS transforms and keyframes efficiently.

@keyframes waves {
  from {
    transform: scale(1);
    opacity: 0.8;
  }

  to {
    transform: scale(3);
    opacity: 0;
  }
}

## Continued Development

In future projects, I want to focus on:

- Better state management patterns in JavaScript  
- Writing cleaner and more scalable game logic  
- Improving UI/UX polish and micro-interactions  
- Accessibility improvements (keyboard navigation + ARIA roles)  
- Rebuilding similar projects using React or Next.js  
- Performance optimization for animations and DOM updates  

---

## Author

- Frontend Mentor - https://www.frontendmentor.io/profile/Johnpaul-Attamah  
- GitHub - https://github.com/johnpaul-attamah