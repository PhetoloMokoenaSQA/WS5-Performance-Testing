import { sleep } from 'k6';

import { login } from '../lib/auth.js';
import { pickUser } from '../lib/data.js';
import { fetchProducts } from '../lib/products.js';
import { browseJourney } from './journeys/browse.js';

export const options = {
    vus: 1,
    duration: '15s',
};

export function setup() {
    const user = pickUser(0);

    const token = login(user.email, user.password);

    const products = fetchProducts();

    return {
        token,
        products
    };
}

export default function (data) {
    browseJourney(data.products);

    sleep(1);
}
