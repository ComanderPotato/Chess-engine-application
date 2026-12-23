import { useEffect, useRef, useState } from "react";
import type { Move, MoveList } from "../types/game.types";
import type { ActiveMove } from "./useGameMoves.hook";
import { tileToCoords } from "../components/Piece";

export interface ActivePiece {
  element: HTMLDivElement | null;
  startCoords: [number, number] | null;
  activeMoves: ActiveMove[] | null;
  // isActive: boolean;
  // isDragging: boolean;
  // startX: number;
  // startY: number;
  // currentX: number;
  // currentY: number;
}

// type DivMouseEvent = React.MouseEvent<HTMLDivElement> | MouseEvent;
const calculateTile = (x: number, y: number): [number, number] => {
  const file = Math.ceil((x / 100) * 8);
  const rank = Math.ceil(((100 - y) / 100) * 8);
  return [file, rank];
};
const calculateMousePositionOnBoard = (
  clientX: number,
  clientY: number,
  boardRect: DOMRect,
): [number, number] => {
  const pieceX = ((clientX - boardRect.left) / boardRect.width) * 100;
  const pieceY = ((clientY - boardRect.top) / boardRect.height) * 100;
  return [
    Math.min(Math.max(pieceX, 0), 100),
    Math.min(Math.max(pieceY, 0), 100),
  ];
};
// For active piece and dragging
export function useActivePiece(
  boardRef: React.RefObject<HTMLDivElement | null>,
  legalMoves: MoveList | null,
  updateMoveState: (move: ActiveMove | null) => void,
) {
  const activePiece = useRef<HTMLDivElement | null>(null);
  const startCoords = useRef<[number, number] | null>(null);
  const currentCoords = useRef<[number, number] | null>(null);
  const startTile = useRef<[number, number] | null>(null);
  const boardRect = useRef<DOMRect | null>(null);
  const [activeMoves, setActiveMoves] = useState<ActiveMove[] | null>(null);
  const [currentTile, setCurrentTile] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (boardRef.current)
      boardRect.current = boardRef.current.getBoundingClientRect();
  }, [boardRef.current]);

  const setActivePieceMoves = (moves: Move[] | null) => {
    if (!moves) {
      setActiveMoves(null);
      return;
    }

    const processedMoves = Array.from(
      new Map(
        moves.map((move) => [
          move.to,
          {
            from: move.from,
            to: move.to,
            isPromotion: !!move.promotion,
          },
        ]),
      ).values(),
    );

    setActiveMoves(processedMoves);
  };

  const reset = () => {
    if (activePiece.current) {
      activePiece.current.classList.remove("dragged");
      activePiece.current.removeAttribute("style");
    }
    activePiece.current = null;
    startCoords.current = null;
    currentCoords.current = null;
    setActiveMoves(null);
    setCurrentTile(null);
  };
  const handleMouseDown = (
    e: React.MouseEvent<HTMLDivElement> | MouseEvent,
  ) => {
    e.stopPropagation();
    if (!boardRect.current) return;
    const [x, y] = calculateMousePositionOnBoard(
      e.clientX,
      e.clientY,
      boardRect.current,
    );
    const tile = calculateTile(x, y);

    if (makeMoveIfPossible(tile)) return;

    const piece = document.querySelector<HTMLDivElement>(
      `.piece.square-${tile.join("")}`,
    );

    if (!piece || !legalMoves) {
      reset();
      return;
    }
    const position = tileToCoords(tile);
    setActivePieceMoves(legalMoves.moves[position] ?? null);
    activePiece.current = piece;
    updateCurrentCoords(e.clientX, e.clientY);
    startCoords.current = [e.clientX, e.clientY];
    currentCoords.current = [e.clientX, e.clientY];
    startTile.current = tile;
    activePiece.current.classList.add("dragged");
  };

  const makeMoveIfPossible = (tile: [number, number] | null): boolean => {
    if (!tile) return false;
    if (activeMoves) {
      const destination = tileToCoords(tile);
      const move = activeMoves.filter((move) => move.to === destination)[0];
      if (move) {
        reset();
        updateMoveState(move);
        return true;
      }
    }
    return false;
  };
  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement> | MouseEvent) => {
    e.stopPropagation();
    if (!boardRef.current) return;

    if (!activePiece.current) return;
    if (makeMoveIfPossible(currentTile)) return;
    if (activePiece.current.classList.contains("dragged")) {
      activePiece!.current!.classList.remove("dragged");
      activePiece!.current!.removeAttribute("style");
      activePiece.current = null;
      setCurrentTile(null);
    }
  };
  const updateHoverSquare = (x: number, y: number) => {
    const tile = calculateTile(x, y);
    if (!currentTile) {
      setCurrentTile(tile);
      return;
    }

    if (tile[0] !== currentTile[0] || tile[1] !== currentTile[1]) {
      setCurrentTile(tile);
      return;
    }
  };
  const updateCurrentCoords = (mouseX: number, mouseY: number): void => {
    if (!activePiece.current || !boardRect.current) return;
    const [x, y] = calculateMousePositionOnBoard(
      mouseX,
      mouseY,
      boardRect.current,
    );
    activePiece.current.style.left = `${x}%`;
    activePiece.current.style.top = `${y}%`;
    currentCoords.current = [mouseX, mouseY];
    updateHoverSquare(x, y);
  };
  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement> | MouseEvent,
  ) => {
    updateCurrentCoords(e.clientX, e.clientY);
  };
  return {
    activePiece,
    activeMoves,
    currentTile,
    currentCoords,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
}
