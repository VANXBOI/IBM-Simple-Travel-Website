// Inline fallback data in case fetch fails (e.g. file:// protocol)
const FALLBACK_DATA = {
    "beaches": [
        { "name": "Maldivian Paradise Beach", "description": "Crystal clear turquoise waters meeting pristine white sand beaches. Perfect for snorkeling and experiencing marine life.", "imageUrl": "https://picsum.photos/seed/beach1/400/300" },
        { "name": "Goa, India", "description": "Pristine beaches with golden sands and calm waters, ideal for meditation and family excursions.", "imageUrl": "https://picsum.photos/seed/beach2/400/300" },
        { "name": "Balinese Beach", "description": "Stunning tropical beach with pristine sand and vibrant coral reefs.", "imageUrl": "https://picsum.photos/seed/beach3/400/300" }
    ],
    "temples": [
        { "name": "Bali's Tanah Lot Temple", "description": "Iconic temple perched on cliff edge during sunset, offering spectacular views of the Indian Ocean.", "imageUrl": "https://picsum.photos/seed/temple1/400/300" },
        { "name": "Angkor Wat, Cambodia", "description": "Magnificent temple complex showcasing intricate architecture and ancient religious significance.", "imageUrl": "https://picsum.photos/seed/temple2/400/300" },
        { "name": "Ayuthaya Temple", "description": "Ancient temple with architectural mastery, drawing millions of tourists annually from around the globe.", "imageUrl": "https://picsum.photos/seed/temple3/400/300" }
    ],
    "countries": [
        { "name": "Santorini, Greece", "description": "Stunning island destination with white-washed buildings, blue domes, and breathtaking Aegean Sea views.", "imageUrl": "https://picsum.photos/seed/country1/400/300" },
        { "name": "Mediterranean Coast", "description": "Sunny Mediterranean islands with crystal-clear waters and historic cultural landmarks.", "imageUrl": "https://picsum.photos/seed/country2/400/300" },
        { "name": "Dubai, UAE", "description": "Modern oasis in the desert with luxurious skyscrapers and luxurious lifestyle.", "imageUrl": "https://picsum.photos/seed/country3/400/300" }
    ]
};

fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
        window.travelData = data;
        console.log('Data loaded successfully:', data);
    })
    .catch(() => {
        console.log('Using fallback data (fetch failed)');
        window.travelData = FALLBACK_DATA;
    });

function showBookNowMessage() {
    alert('Thank you for your interest! Our booking team will contact you shortly.');
}

function searchRecommendations() {
    const input = document.getElementById('searchInput').value.trim().toLowerCase();
    const resultsSection = document.getElementById('results');

    if (!input) {
        resultsSection.innerHTML = '<p class="no-results">Please enter a keyword to search.</p>';
        return;
    }

    if (!window.travelData) {
        resultsSection.innerHTML = '<p class="no-results">Data not loaded yet. Please try again.</p>';
        return;
    }

    let recommendations = [];

    if (input === 'beach' || input === 'beaches') {
        recommendations = window.travelData.beaches;
    } else if (input === 'temple' || input === 'temples') {
        recommendations = window.travelData.temples;
    } else if (input === 'country' || input === 'countries') {
        recommendations = window.travelData.countries;
    } else {
        resultsSection.innerHTML = '<p class="no-results">No results found. Try "beach", "temple", or "country".</p>';
        return;
    }

    displayResults(recommendations);
}

function displayResults(recommendations) {
    const resultsSection = document.getElementById('results');

    let html = '<div class="results-grid">';

    recommendations.forEach(place => {
        html += `
            <div class="result-card">
                <div class="card-img" style="background-image: url('${place.imageUrl}')">
                    <span class="img-fallback">${place.name}</span>
                </div>
                <div class="card-info">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                </div>
                <button class="visit-btn">Visit</button>
            </div>
        `;
    });

    html += '</div>';
    resultsSection.innerHTML = html;
}

function clearResults() {
    document.getElementById('results').innerHTML = '';
    document.getElementById('searchInput').value = '';
}