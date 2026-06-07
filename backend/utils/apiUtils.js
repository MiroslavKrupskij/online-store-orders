async function apiGet(url) {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Помилка API-запиту");
  }

  return data;
}

module.exports = {
  apiGet
};