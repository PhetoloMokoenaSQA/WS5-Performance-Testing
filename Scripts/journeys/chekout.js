import http from 'k6/http';
import { sleep } from 'k6';
import { checkResponse } from '../../lib/checks.js';
import { authHeaders } from '../../lib/auth.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function checkoutJourney(token, basketId, products) {
    if (!products.length) {
        throw new Error('No products available');
    }

    const product = products[Math.floor(Math.random() * products.length)];

    const addResponse = http.post(
        `${BASE_URL}/api/BasketItems/`,
        JSON.stringify({
            ProductId: product.id,
            BasketId: String(basketId),
            quantity: 1
        }),
        {
            headers: authHeaders(token)
        }
    );

    checkResponse(addResponse);

    const basketResponse = http.get(
        `${BASE_URL}/rest/basket/${basketId}`,
        {
            headers: authHeaders(token)
        }
    );

    checkResponse(basketResponse);

    sleep(3);
}