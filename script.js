const places = [
    { name: 'Bakı', category: 'şəhər mədəniyyət' },
    { name: 'Şəki', category: 'mədəniyyət təbiət' },
    { name: 'Qəbələ', category: 'təbiət' },
    { name: 'Quba', category: 'təbiət mədəniyyət' },
    { name: 'Gəncə', category: 'şəhər mədəniyyət' },
    { name: 'Lənkəran', category: 'təbiət mədəniyyət' }
];

const placeCards = document.querySelectorAll('.place-card');
const searchInput = document.getElementById('place-search');
const placeFilter = document.getElementById('place-filter');
const emptyState = document.getElementById('empty-state');
const resultsCount = document.getElementById('results-count');

function updatePlaces() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCategory = placeFilter.value;
    let visibleCount = 0;

    for (let i = 0; i < placeCards.length; i++) {
        const placeName = places[i].name.toLowerCase();
        const placeCategory = places[i].category;
        const cardText = placeCards[i].textContent.toLowerCase();
        const matchesName = placeName.indexOf(query) !== -1 || cardText.indexOf(query) !== -1;
        const matchesCategory = selectedCategory === 'hamisi' || placeCategory.indexOf(selectedCategory) !== -1;
        const isVisible = matchesName && matchesCategory;

        placeCards[i].hidden = !isVisible;

        const regionDetails = placeCards[i].querySelector('.place-details');
        const sightDetails = placeCards[i].querySelectorAll('.sight-detail');

        if (query !== '' && isVisible) {
            regionDetails.open = true;
            for (let j = 0; j < sightDetails.length; j++) {
                const sightName = sightDetails[j].querySelector('summary').textContent.toLowerCase();
                sightDetails[j].open = sightName.indexOf(query) !== -1;
            }
        } else {
            regionDetails.open = false;
            for (let j = 0; j < sightDetails.length; j++) {
                sightDetails[j].open = false;
            }
        }

        if (isVisible) {
            visibleCount++;
        }
    }

    emptyState.hidden = visibleCount !== 0;
    resultsCount.textContent = visibleCount + ' məkan göstərilir · virtual səyahət üçün';
}

searchInput.addEventListener('input', updatePlaces);
placeFilter.addEventListener('change', updatePlaces);
