# React Options Selector

A React application with TypeScript that displays a list of 4 options where only one can be selected at a time.

## Features

- Single-selection option list with 4 choices (JavaScript, TypeScript, Python, React)
- Radio button interface for exclusive selection
- Visual feedback for selected option
- Displays the currently selected choice
- Modern, responsive design

## Setup Instructions

1. Install Node.js (v18 or higher recommended)
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`

## Project Structure

- `src/App.tsx` - Main component with option selection logic
- `src/App.css` - Styling for the option selector
- `src/main.tsx` - React application entry point
- `index.html` - HTML template

## How It Works

The application uses React's `useState` hook to manage the selected option. Each option is rendered as a radio button input, ensuring only one option can be selected at a time. The interface provides immediate visual feedback when an option is selected and displays the current selection below the options list.

## Technologies Used

- React 18
- TypeScript
- Vite (build tool)
- CSS for styling