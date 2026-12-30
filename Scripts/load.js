import { sleep } from 'k6';
import { setupUsers } from '../lib/setup.js';
import { runJourney } from '../lib/dispatch.js';
import { thresholds } from '../config/thresholds.js';

export const options = {
    scenarios: {
        load: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '2m', target: 198 },   // ramp up
                { duration: '8m', target: 198 },   // steady state
                { duration: '1m', target: 0 },     // ramp down
            ],
        },
    },
    thresholds,
};

export function setup() {
    return setupUsers(198);
}

export default function (data) {
    const session = data.sessions[__VU - 1];
    runJourney(session, data.products);
    // Think time is inside each journey function
}