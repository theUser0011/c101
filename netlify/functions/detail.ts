import axios from "axios";

export const handler = async (event: any) => {
  try {
    const { type = "movie", id } = event.queryStringParameters;

    if (!id) return { statusCode: 400, body: "Missing ID" };

    const url = `https://api.themoviedb.org/3/${type}/${id}`;

    const res = await axios.get(url, {
      params: {
        api_key: process.env.TMDB_API_KEY
      }
    });

    return { statusCode: 200, body: JSON.stringify(res.data) };
  } catch (err: any) {
    return { statusCode: 500, body: err.message };
  }
};
