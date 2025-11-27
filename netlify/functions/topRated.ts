import axios from "axios";

export const handler = async (event: any) => {
  try {
    const { type = "movie", page = 1 } = event.queryStringParameters;

    const url = `https://api.themoviedb.org/3/${type}/top_rated`;

    const res = await axios.get(url, {
      params: {
        api_key: process.env.TMDB_API_KEY,
        page
      }
    });

    return {
      statusCode: 200,
      body: JSON.stringify(res.data)
    };
  } catch (err: any) {
    return { statusCode: 500, body: err.message };
  }
};
