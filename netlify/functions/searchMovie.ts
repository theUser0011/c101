import axios from "axios";

export const handler = async (event: any) => {
  try {
    const { query = "", page = 1 } = event.queryStringParameters;

    const url = "https://api.themoviedb.org/3/search/movie";

    const res = await axios.get(url, {
      params: {
        api_key: process.env.TMDB_API_KEY,
        query,
        page
      }
    });

    return { statusCode: 200, body: JSON.stringify(res.data) };
  } catch (err: any) {
    return { statusCode: 500, body: err.message };
  }
};
