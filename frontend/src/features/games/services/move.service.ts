import type { MoveList } from "../types/game.types";

export const moveService = {
  root: "/api/games/",
  async fetchMoves(gameId: string): Promise<MoveList | null> {
    const url = `${this.root}${gameId}/moves`;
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
      return null;
    }
  },
  async makeMove(
    gameId: string,
    from: string,
    to: string,
    promotion?: string,
  ): Promise<void> {
    await fetch(`${this.root}${gameId}/moves/make`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, promotion }),
    });

    // await refreshGameState();
    // setActiveMoves(null);
    // setTo(null);
  },
};
