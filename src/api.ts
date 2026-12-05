import axios from 'axios';

const API_URL = 'https://14.design.htmlacademy.pro/six-cities';
const REQUEST_TIMEOUT = 5000;

export const createAPI = () => axios.create({
  baseURL: API_URL,
  timeout: REQUEST_TIMEOUT,
});
