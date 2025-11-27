import axios from "axios";

export const handler = async (event: any) => {
  try {
    const { id } = event.queryStringParameters;

    if (!id) return { statusCode: 400, body: "Missing TV ID" };

    const main = await axios.get(`https://api.themoviedb.org/3/tv/${id}`, {
      params: { api_key: process.env.TMDB_API_KEY }
    });

    const seasons = main.data.seasons || [];

    const episodesData = await Promise.all(
      seasons.map(async (s) => {
        const res = await axios.get(
          `https://api.themoviedb.org/3/tv/${id}/season/${s.season_number}`,
          { params: { api_key: process.env.TMDB_API_KEY } }
        );

        return {
          season_number: s.season_number,
          episodes: res.data.episodes
        };
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        title: main.data.name,
        seasons: episodesData,
      })
    };
  } catch (err: any) {
    return { statusCode: 500, body: err.message };
  }
};
