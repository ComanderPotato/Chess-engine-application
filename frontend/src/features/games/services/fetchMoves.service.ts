export async function fetchMoves(gameId: string) {
  const url = `/api/games/${gameId}/moves`;
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    return data;
  } catch {
    console.log("Error fetching moves");
  }
}
