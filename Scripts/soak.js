import { setupUsers } from '../lib/setup.js';
import { runJourney } from '../lib/dispatch.js';

export const options = {
    scenarios: {
        soak: {
            executor: 'constant-vus',
            vus: 100,           // ~50% of nominal
            duration: '20m',
        },
    },
};

export function setup() {
    return setupUsers(100);
}

export default function (data) {
    const session = data.sessions[__VU - 1];
    runJourney(session, data.products);
}