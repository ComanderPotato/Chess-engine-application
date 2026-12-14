export interface Occupancy {
  piece: string;
  colour: string;
  notation: string;
}

export interface OccupancyList {
  occupancy: Partial<Record<string, Occupancy>>;
}
export interface Move {
  from: string;
  to: string;
}

export interface MoveList {
  moves: Partial<Record<string, Move[]>>;
}
