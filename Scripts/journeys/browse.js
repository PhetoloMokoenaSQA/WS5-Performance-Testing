import http from 'k6/http';
import { sleep } from 'k6';
import { checkOk } from '../../lib/checks.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function browseJourney(products) {
    // 1. Home / product list
    const listRes = http.get(`${BASE_URL}/api/Products`);
    checkOk(listRes, 'browse list');

    // 2. Product detail — pick a random product
    const product = products[Math.floor(Math.random() * products.length)];
    const detailRes = http.get(`${BASE_URL}/api/Products/${product.id}`);
    checkOk(detailRes, 'browse detail');

    // 3. Reviews for that product
    const reviewsRes = http.get(`${BASE_URL}/rest/products/${product.id}/reviews`);
    checkOk(reviewsRes, 'browse reviews');

    // Think time: realistic pause between actions
    sleep(Math.random() * 5 + 5); // 5–10s
}