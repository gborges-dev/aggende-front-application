import axios from 'axios';

export const httpClient = axios.create({
    baseURL: 'http://localhost:3000/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'X-Tenant-ID': 'bfe29b69-4325-482c-9827-8ae16b2dd9c1',
    },
});
