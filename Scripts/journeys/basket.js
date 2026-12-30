import http from 'k6/http';
import { sleep } from 'k6';
import { checkOk } from '../../lib/checks.js';
import { authHeaders } from '../../lib/auth.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function basketJourney(token, products) {
    const product = products[Math.floor(Math.random() * products.length)];
    const headers = authHeaders(token);

    // 1. Add to basket
    const addRes = http.post(
        `${BASE_URL}/api/BasketItems`,
        JSON.stringify({ ProductId: product.id, quantity: 1, BasketId: 1 }),
        { headers }
    );
    checkOk(addRes, 'basket add');

    // 2. View basket
    const viewRes = http.get(`${BASE_URL}/rest/basket/1`, { headers });
    checkOk(viewRes, 'basket view');

    sleep(Math.random() * 2 + 2); // 2–4s
}