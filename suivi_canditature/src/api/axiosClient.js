import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://6b19daf69db001fe3a88bb73.mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
