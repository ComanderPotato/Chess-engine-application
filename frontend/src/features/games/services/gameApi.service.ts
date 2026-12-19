export const gameApi = {
  async makeMove(gameId: string, from: string, to: string, promotion?: string) {
    return fetch(`/api/games/${gameId}/moves/make`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, promotion }),
    }).then((response) => response.json());
  },
};
