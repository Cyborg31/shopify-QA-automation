import { test, expect } from '@playwright/test';
import SearchPage from '../pages/SearchPage';
import { product, search } from '../data/testData';

test.describe('Search Functionality', () => {
    let searchPage;

    test.beforeEach(async ({ page }) => {
        searchPage = new SearchPage(page);

        await page.goto('/');
        await searchPage.openSearch();
    });

    test('should display matching products in predictive search', async () => {
        await searchPage.searchFor(search.term);

        await expect(searchPage.suggestions).toHaveCount(1);
        await expect(searchPage.suggestionNames).toHaveText(product.name);
        await expect(searchPage.suggestionImages).toHaveAttribute('alt', /Don't Panic/);
    });

    test('should navigate to the selected product from predictive search', async ({ page }) => {
        await searchPage.searchFor(search.term);
        await expect(searchPage.suggestions).toHaveCount(1);

        await searchPage.selectSuggestion(search.term);

        await expect(page).toHaveURL(product.urlPattern);
    });

    test('should display matching products on the search results page', async ({ page }) => {
        await searchPage.searchFor(search.term);
        await searchPage.searchAll();

        await expect(page).toHaveURL(/\/search\?q=/);
        await expect(searchPage.resultsHeading).toBeVisible();
        await expect(searchPage.resultsCount).toContainText('1 result');
        await expect(searchPage.results).toHaveCount(1);
        await expect(searchPage.firstResultTitle).toHaveText(product.name);
        await expect(searchPage.firstResultPrice).toContainText(product.price);
    });

    test('should navigate to the correct product from search results', async ({ page }) => {
        await searchPage.searchFor(search.term);
        await searchPage.searchAll();
        await expect(searchPage.results).toHaveCount(1);

        await searchPage.openFirstResult();

        await expect(page).toHaveURL(product.urlPattern);
    });

    test('should display a message when no products match the search', async ({ page }) => {
        await searchPage.searchFor(search.noResultsTerm);
        await searchPage.searchAll();

        await expect(page).toHaveURL(/\/search\?q=abcd/);
        await expect(searchPage.noResultsMessage).toBeVisible();
        await expect(searchPage.results).toHaveCount(0);
    });
});