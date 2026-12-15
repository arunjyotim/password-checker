# Password Checker

This application analyzes password strength and generates secure random passwords locally.

## Features

- Calculates entropy bits and visual strength
- Checks specific character type requirements
- Generates cryptographically secure custom passwords
- Toggles password visibility instantly

## How it works

The application listens to input events on the password field, evaluates character classes using regular expressions, and calculates entropy bits. When generating passwords, it uses the cryptographic random values API to select characters from configured sets.

## Run

Open `index.html` in a browser. No install or build step.

## Files

- `index.html`: Markup structure
- `style.css`: Theme and layout
- `script.js`: Analysis and generation
