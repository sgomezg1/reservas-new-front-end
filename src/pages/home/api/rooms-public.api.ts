import axios from 'axios';

export const roomsPublicApi = axios.create({
    baseURL: `http://localhost/api`,
});
