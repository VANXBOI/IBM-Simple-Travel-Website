// Fetch data from JSON file
fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
        window.travelData = data;
        console.log('Data loaded successfully:', data);
    })
    .catch(error => console.log('Error fetching data:', error));


// Search function
function searchRecommendations() {
    const input = document.getElementById('searchInput').value.trim().toLowerCase();
    const resultsSection = document.getElementById('results');

    if (!input) {
        resultsSection.innerHTML = '<p style="text-align:center; padding:20px;">Please enter a keyword to search.</p>';
        return;
    }

    let recommendations = [];

    // Match beaches
    if (input === 'beach' || input === 'beaches') {
        recommendations = window.travelData.beaches.flatMap(b => b.cities);
    }

    // Match temples
    else if (input === 'temple' || input === 'temples') {
        recommendations = window.travelData.temples.flatMap(t => t.cities || [t]);
    }

    // Match countries
    else if (input === 'country' || input === 'countries') {
        recommendations = window.travelData.countries.flatMap(c => c.cities);
    }

    // No match
    else {
        resultsSection.innerHTML = '<p style="text-align:center; padding:20px;">No results found. Try "beach", "temple", or "country".</p>';
        return;
    }

    displayResults(recommendations);
}


// Display results
function displayResults(recommendations) {
    const resultsSection = document.getElementById('results');

    if (recommendations.length === 0) {
        resultsSection.innerHTML = '<p style="text-align:center; padding:20px;">No recommendations found.</p>';
        return;
    }

    let html = '<div class="results-grid">';

    recommendations.forEach(place => {
        html += `
            <div class="result-card">
                <img src="${place.imageUrl}" alt="${place.name}" onerror="this.src='https://via.placeholder.com/400x200?text=No+Image'">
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

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}


// Clear results
function clearResults() {
    document.getElementById('results').innerHTML = '';
    document.getElementById('searchInput').value = '';
}