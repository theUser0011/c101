import axios from 'axios'

// Netlify Functions Base URL
// When running locally → http://localhost:8888
// When deployed on Netlify → automatically uses /.netlify/functions
const baseUrl =
  window.location.hostname === 'localhost'
    ? 'http://localhost:8888/.netlify/functions'
    : '/.netlify/functions'

const api = () =>
  axios.create({
    baseURL: baseUrl,
    headers: {
      'Content-Type': 'application/json',
    },
  })

export default api
