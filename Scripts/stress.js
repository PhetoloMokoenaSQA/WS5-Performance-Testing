import { setupUsers } from '../lib/setup.js';
import { runJourney } from '../lib/dispatch.js';

export const options = {
    scenarios: {
        stress: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '1m', target: 50 },
                { duration: '2m', target: 100 },
                { duration: '2m', target: 150 },
                { duration: '2m', target: 200 },
                { duration: '2m', target: 300 },
                { duration: '1m', target: 0 },
            ],
        },
    },
    // No thresholds — stress is about finding the breaking point, not passing/failing
};

export function setup() {
    return setupUsers(300);
}

export default function (data) {
    const session = data.sessions[__VU - 1];
    runJourney(session, data.products);
}