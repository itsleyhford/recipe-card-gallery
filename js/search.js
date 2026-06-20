// ============================================
// SEARCH FUNCTIONALITY FOR KUSINA PINOY
// ============================================

// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get elements
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const recipeGrid = document.getElementById('recipeGrid');
    const searchResults = document.getElementById('searchResults');

    // If elements don't exist on this page, exit silently
    if (!searchInput || !recipeGrid) {
        return;
    }

    // Get all recipe cards
    const recipeCards = recipeGrid.querySelectorAll('.recipe-card');

    // Function to filter recipes
    function filterRecipes(searchTerm) {
        // If search is empty, show all recipes and hide results message
        if (searchTerm.trim() === '') {
            recipeGrid.style.display = 'grid';
            searchResults.style.display = 'none';
            searchResults.innerHTML = '';
            recipeCards.forEach(card => {
                card.style.display = 'block';
            });
            return;
        }

        // Convert search term to lowercase for case-insensitive matching
        const term = searchTerm.toLowerCase().trim();
        
        let foundCount = 0;
        let resultsHTML = '';

        // Loop through each recipe card
        recipeCards.forEach(card => {
            // Get text content from the card
            const cardText = card.textContent.toLowerCase();
            
            // Check if the card contains the search term
            const isMatch = cardText.includes(term);
            
            if (isMatch) {
                card.style.display = 'block'; // Show matching card
                foundCount++;
                
                // Build results HTML
                const title = card.querySelector('h3').textContent;
                const category = card.querySelector('.category').textContent;
                const meta = card.querySelector('.card-meta').textContent.trim();
                const link = card.getAttribute('href');
                
                resultsHTML += `
                    <div class="search-result-item">
                        <a href="${link}">
                            <span class="result-title">${title}</span>
                            <span class="result-category">${category}</span>
                            <span class="result-meta">${meta}</span>
                        </a>
                    </div>
                `;
            } else {
                card.style.display = 'none'; // Hide non-matching card
            }
        });

        // Show/hide recipe grid
        recipeGrid.style.display = 'grid';

        // Show search results
        if (foundCount > 0) {
            searchResults.style.display = 'block';
            searchResults.innerHTML = `
                <div class="search-results-header">
                    <h3>${foundCount} recipe${foundCount > 1 ? 's' : ''} found for "${searchTerm}"</h3>
                </div>
                <div class="search-results-grid">
                    ${resultsHTML}
                </div>
            `;
        } else {
            searchResults.style.display = 'block';
            searchResults.innerHTML = `
                <div class="no-results">
                    <p>😅 No recipes found for "<strong>${searchTerm}</strong>"</p>
                    <p>Try searching for: adobo, sinigang, lechon, dessert, soup, spicy, or noodles</p>
                </div>
            `;
        }

        // Scroll to results
        searchResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Event listener for search input (real-time search)
    searchInput.addEventListener('input', function() {
        filterRecipes(this.value);
    });

    // Event listener for search button
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            filterRecipes(searchInput.value);
        });
    }

    // Enter key support
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterRecipes(this.value);
        }
    });

    // Initial state: show all recipes
    recipeCards.forEach(card => {
        card.style.display = 'block';
    });

});