export default async function handler(req, res) {
  const { category = "general", max = 8 } = req.query;
  const apiKey = process.env.VITE_GNEWS_API_KEY;

  const gnewsUrl = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&max=${max}&apikey=${apiKey}`;

  const response = await fetch(gnewsUrl);
  const data = await response.json();

  res.status(response.status).json(data);
}