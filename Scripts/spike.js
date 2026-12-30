import { setupUsers } from '../lib/setup.js';
import { runJourney } from '../lib/dispatch.js';

export const options = {
    scenarios: {
        spike: {
            executor: 'ramping-vus',
            startVUs: 10,
            stages: [
                { duration: '30s', target: 10 },    // baseline
                { duration: '10s', target: 150 },   // sudden spike
                { duration: '1m', target: 150 },    // hold
                { duration: '10s', target: 10 },    // drop back
                { duration: '1m', target: 10 },     // recovery observation
            ],
        },
    },
};

export function setup() {
    return setupUsers(150);
}

export default function (data) {
    const session = data.sessions[__VU - 1];
    runJourney(session, data.products);
}