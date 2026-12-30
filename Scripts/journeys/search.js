import http from 'k6/http';
import { sleep } from 'k6';
import { checkOk } from '../../lib/checks.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

const SEARCH_TERMS = ['apple', 'juice', 'banana', 'orange', 'lemon', 'melon', 'strawberry'];

export function searchJourney() {
    const term = SEARCH_TERMS[Math.floor(Math.random() * SEARCH_TERMS.length)];

    const res = http.get(`${BASE_URL}/rest/products/search?q=${encodeURIComponent(term)}`);
    checkOk(res, `search "${term}"`);

    // Also exercise the no-result path occasionally to avoid cache bias
    if (Math.random() < 0.1) {
        const emptyRes = http.get(`${BASE_URL}/rest/products/search?q=zzzznonexistent`);
        checkOk(emptyRes, 'search no-result');
    }

    sleep(Math.random() * 2 + 3); // 3–5s
}