// Initial events array
let events = [
    {
        id: 1,
        name: "Seminar on technology",
        date: "2026-03-15",
        description: "An in-depth seminar discussing the latest trends in technology."
    },
    {
        id: 2,
        name: "Sports week",
        date: "2026-06-20",
        description: "A week full of exciting sports events and competitions."
    },
    {
        id: 3,
        name: "New Year Celebration",
        date: "2025-12-31",
        description: "Ring in the new year with fireworks, music, and festivities."
    },
    {
        id: 4,
        name: "Art Exhibition",
        date: "2026-02-10",
        description: "Showcasing contemporary art from local and international artists."
    }
];

// Get current year for footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Get DOM elements
const eventForm = document.getElementById('eventForm');
const eventsList = document.getElementById('eventsList');
const warningMessage = document.getElementById('warningMessage');
const searchBar = document.getElementById('searchBar');

// Display events
function displayEvents(eventsToDisplay = events) {
    // Sort events by date
    eventsToDisplay.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    eventsList.innerHTML = '';
    
    if (eventsToDisplay.length === 0) {
        eventsList.innerHTML = '<p style="text-align: center; color: #999;">No events found.</p>';
        return;
    }
    
    eventsToDisplay.forEach(event => {
        const eventCard = createEventCard(event);
        eventsList.appendChild(eventCard);
    });
}

// Create event card
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    // Check if event is in the past
    const eventDate = new Date(event.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (eventDate < today) {
        card.classList.add('past');
    }
    
    card.innerHTML = `
        <h3>${event.name}</h3>
        <div class="event-date">${formatDate(event.date)}</div>
        <p class="event-description">${event.description}</p>
        <button class="btn-delete" onclick="deleteEvent(${event.id})">Delete Event</button>
    `;
    
    return card;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Add new event
eventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('eventName').value.trim();
    const date = document.getElementById('eventDate').value;
    const description = document.getElementById('eventDescription').value.trim();
    
    // Validate form
    if (!name || !date || !description) {
        showWarning('⚠️ Please fill in all fields!');
        return;
    }
    
    // Create new event
    const newEvent = {
        id: Date.now(),
        name: name,
        date: date,
        description: description
    };
    
    // Add to events array
    events.push(newEvent);
    
    // Clear form
    eventForm.reset();
    
    // Hide warning
    hideWarning();
    
    // Re-display events
    displayEvents();
    
    // Show success message briefly
    showWarning('✅ Event added successfully!', 'success');
    setTimeout(hideWarning, 2000);
});

// Delete event
function deleteEvent(id) {
    events = events.filter(event => event.id !== id);
    displayEvents();
    
    // If search is active, re-apply search
    const searchTerm = searchBar.value.trim();
    if (searchTerm) {
        searchEvents(searchTerm);
    }
}

// Show warning message
function showWarning(message, type = 'error') {
    warningMessage.textContent = message;
    warningMessage.className = 'warning-message show';
    
    if (type === 'success') {
        warningMessage.style.background = '#d4edda';
        warningMessage.style.color = '#155724';
    } else {
        warningMessage.style.background = '#ffeaa7';
        warningMessage.style.color = '#e74c3c';
    }
}

// Hide warning message
function hideWarning() {
    warningMessage.classList.remove('show');
}

// Search events
searchBar.addEventListener('input', (e) => {
    const searchTerm = e.target.value.trim().toLowerCase();
    searchEvents(searchTerm);
});

function searchEvents(searchTerm) {
    if (!searchTerm) {
        displayEvents();
        return;
    }
    
    const filteredEvents = events.filter(event => {
        const nameMatch = event.name.toLowerCase().includes(searchTerm);
        const dateMatch = event.date.includes(searchTerm);
        const descriptionMatch = event.description.toLowerCase().includes(searchTerm);
        return nameMatch || dateMatch || descriptionMatch;
    });
    
    displayEvents(filteredEvents);
}

// Initial display
displayEvents();