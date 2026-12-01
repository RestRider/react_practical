const BASE_URL = "http://localhost:8000/api/v1/";
const AUTHORIZATION = "Basic 789";

const fetcher = async (pathname: string) => {
  const response = await fetch(`${BASE_URL}${pathname}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: AUTHORIZATION,
    },
  });

  if (!response.ok) {
    throw new Error("Ошибка при загрузке данных", {
      cause: { status: response.status },
    });
  }
  return response.json();
};

export { fetcher };
