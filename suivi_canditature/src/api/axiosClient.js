import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
