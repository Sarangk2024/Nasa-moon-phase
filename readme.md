# Moon Phase Tracker

This is a simple web application that displays the current moon phase and forecasts the phases for the next seven days.

## Features

- **Current Moon Phase:** Shows the name and image of today's moon phase.
- **7-Day Forecast:** Provides a visual forecast of the moon phases for the upcoming week.

## How It Works

The application uses a simple JavaScript function, `getMoonPhase()`, to calculate the moon's phase for any given date.

### Core Logic

The calculation is based on the following astronomical principle:

1.  **Known Reference Point:** A specific date and time of a recent New Moon is used as a starting point.
2.  **Synodic Period:** The time elapsed since the reference New Moon is calculated and divided by the **synodic period** of the Moon, which is the average time it takes for the Moon to complete a cycle of phases (approximately **29.53 days**).
3.  **Fractional Phase:** The resulting fraction determines the current phase. For example, a value of 0.0 is a New Moon, 0.25 is a First Quarter, 0.5 is a Full Moon, and so on.

## Files

- `index.html`: The main HTML file that structures the content of the webpage.
- `styles.css`: (Assumed) The CSS file for styling the layout and appearance of the moon phase tracker.
- `main.js`: The JavaScript file containing the logic for calculating and displaying the moon phases.

## Getting Started
clone the repo 
To run this application, simply open the `index.html` file in your web browser. There is no server or complex setup required.