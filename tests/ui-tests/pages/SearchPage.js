export default class SearchPage {
    constructor(page) {
        this.page = page;

        // Search popup
        this.searchIcon = page.locator('summary[aria-label="Search"]');
        this.searchInput = page.locator('#Search-In-Modal');

        // Predictive search (suggestions shown while typing)
        this.suggestions = page.locator('#predictive-search-results-products-list .predictive-search__list-item');
        this.suggestionNames = this.suggestions.locator('.predictive-search__item-heading');
        this.suggestionImages = this.suggestions.locator('img');
        this.searchAllButton = page.locator('#predictive-search-option-search-keywords button');

        // Search results page
        this.resultsHeading = page.getByRole('heading', { name: 'Search results', level: 1 });
        this.resultsCount = page.locator('#ProductCountDesktop');
        this.results = page.locator('#product-grid .grid__item');
        this.noResultsMessage = page.locator('.template-search__header').getByText(/no results found/i);

        this.firstResultTitle = this.results.first().locator('a.full-unstyled-link').last();
        this.firstResultPrice = this.results.first().locator('.price-item--regular').first();
    }

    async openSearch() {
        await this.searchIcon.click();
    }

    async searchFor(term) {
        await this.searchInput.fill(term);
    }

    async selectSuggestion(name) {
        await this.suggestions.filter({ hasText: name }).click();
    }

    async searchAll() {
        await this.searchAllButton.click();
    }

    async openFirstResult() {
        await this.firstResultTitle.click();
    }
}