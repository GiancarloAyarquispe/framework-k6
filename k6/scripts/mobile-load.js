import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  scenarios: {
    mobile_users: {
      executor: 'constant-arrival-rate',
      rate: 333, // 10k users / 30s
      timeUnit: '1s',
      duration: '10m',
      preAllocatedVUs: 200,
      maxVUs: 500,
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  http.get('https://test-api.k6.io/public/crocodiles/');
  sleep(30);
}
