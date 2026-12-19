import { useEffect, useRef, useState } from "react";

export interface DragState {
  isActive: boolean;
  isDragging: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}
export function useDragPiece() {
  const activePiece = useRef<HTMLDivElement | null>(null);
  const [startCoord, setStartCoord] = useState<[number, number] | null>(null);
  const [currentCoord, setCurrentCoord] = useState<[number, number] | null>(
    null,
  );

  function setActivePiece(piece: HTMLDivElement): void {
    activePiece.current = piece;
  }
  // useEffect(() => {
  //   if (activePiece.current) {
  //     const coords = activePiece.current.getBoundingClientRect();
  //     console.log(coords.x, coords.y);
  //     setCurrentCoord([coords.x, coords.y]);
  //   }
  //
  //   // console.log(activePiece);
  // }, [activePiece]);
  useEffect(() => {
    console.log(activePiece.current);
  }, [activePiece.current]);
  return { activePiece, setActivePiece };
}
