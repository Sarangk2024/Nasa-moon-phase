 // Function to calculate moon phase for a given date
function getMoonPhase(date) {
    const knownNewMoon = new Date('2024-08-04T18:13:00Z');
    const synodicPeriod = 29.53059;
    const daysSinceKnownNewMoon = (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
    const fractionalPhase = (daysSinceKnownNewMoon % synodicPeriod) / synodicPeriod;

    if (fractionalPhase < 0) {
        fractionalPhase += 1;
    }

    // Determine phase based on the fractional value
    if (fractionalPhase < 0.03 || fractionalPhase > 0.97) {
        return { name: 'New Moon', image: './img/new_moon.png' };
    } else if (fractionalPhase < 0.22) {
        return { name: 'Waxing Crescent', image: './img/waxing_crescent.png' };
    } else if (fractionalPhase < 0.28) {
        return { name: 'First Quarter', image: './img/first_quarter.png' };
    } else if (fractionalPhase < 0.47) {
        return { name: 'Waxing Gibbous', image: './img/waxing_gibbous.png' };
    } else if (fractionalPhase < 0.53) {
        return { name: 'Full Moon', image: './img/full_moon.png' };
    } else if (fractionalPhase < 0.72) {
        return { name: 'Waning Gibbous', image: './img/waning_gibbous.png' };
    } else if (fractionalPhase < 0.78) {
        return { name: 'Last Quarter', image: './img/last_quarter.png' };
    } else {
        return { name: 'Waning Crescent', image: './img/waning_crescent.png' };
    }
}

// Function to display today's moon phase
function displayCurrentPhase() {
    const today = new Date();
    const phase = getMoonPhase(today);

    document.getElementById('moon-image').src = phase.image;
    document.getElementById('moon-image').alt = phase.name;
    document.getElementById('moon-label').innerText = phase.name;
}

// Call the function to display the current phase when the page loads
    displayCurrentPhase();

    function showNext7Days() {
    const next7DaysContainer = document.getElementById('next-7-days');
    next7DaysContainer.innerHTML = '<h3>Next 7 Days</h3>'; // Reset the container
    next7DaysContainer.style.display = 'block';

    const today = new Date();

    for (let i = 1; i <= 7; i++) {
        const nextDay = new Date(today);
        nextDay.setDate(today.getDate() + i);

        const phase = getMoonPhase(nextDay);

        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        dayCard.innerHTML = `
            <p>${nextDay.toDateString()}</p>
            <img src="${phase.image}" alt="${phase.name}">
            <p>${phase.name}</p>
        `;
        next7DaysContainer.appendChild(dayCard);
    }
}