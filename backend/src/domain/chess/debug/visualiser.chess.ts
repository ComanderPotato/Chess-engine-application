import { Board } from "../board/board.chess.js";
import { isBitSet, setBit } from "../utils/bit.utils.js";
import { pieceToString } from "../piece/piece.format.js";
import { Piece } from "../piece/piece.types.js";
import { PIECE_TYPES } from "../piece/piece.constants.js";
import { toSquare } from "../utils/square.utils.js";
import { getColour } from "../piece/piece.chess.js";
import { squareToCoord } from "../utils/coord.utils.js";
import { Move } from "../movegen/move/move.types.js";
import { generateLegalMoves } from "../movegen/move/move.generator.js";
import { Bitboard, Square } from "../board/types.chess.js";
import { getFlag, getFrom, getTo } from "../movegen/move/move.chess.js";
import { makeMove } from "../movegen/move/move.make.js";
import { isPromotionFlag } from "../utils/move.utils.js";

interface ClickState {
  pieceElement: HTMLDivElement | null;
  from: Square | null;
  to: Square | null;
  // piece: Piece | null;
  moves: Move[];
  moveBoard: Bitboard;
}
export class Visualiser {
  private board: Board;
  private boardElement: HTMLDivElement;
  private _squares: HTMLDivElement[] = new Array(64);

  constructor(board: Board) {
    this.board = board;
    this.boardElement = document.querySelector(".board") as HTMLDivElement;
    this.createBoard();
  }
  private createBoard(): void {
    this.boardElement.innerHTML = "";
    for (let square = 63; square >= 0; square--) {
      const squareElement = this.createSquare(
        toSquare(square),
        this.board.pieceAt(toSquare(square)),
      );
      this._squares[square] = squareElement;
      this.boardElement.appendChild(squareElement);
    }
    this.onInit();
  }
  private onMove(): void {
    this._moves = generateLegalMoves(this.board);
    this.resetClickState();
    this.renderOverlay(this._clickState.moveBoard);
  }
  private updateBoard(): void {
    for (let square = 63; square >= 0; square--) {
      const squareElement = this._squares[square]!;
      const pieceElement = squareElement.querySelector(
        ".piece",
      ) as HTMLDivElement | null;
      const pieceCode = pieceElement
        ? Number(pieceElement.dataset.pieceEncode)
        : 0;
      const pieceAt = this.board.pieceAt(toSquare(square));
      if (pieceAt !== pieceCode) {
        this.removePiece(squareElement, pieceElement);
        if (pieceAt !== PIECE_TYPES.Empty)
          squareElement.prepend(
            this.createPieceElement(pieceAt, toSquare(square)),
          );
      }
      // const squareElement = this._squares[square]!;
      // const pieceElement = squareElement.querySelector(
      //   ".piece",
      // ) as HTMLDivElement | null;
      //
      // const piece = pieceElement?.dataset
      //   ? Number(pieceElement.dataset.pieceEncode)
      //   : 0;
      // const pieceA = this.board.pieceAt(toSquare(square));
      // if (piece !== pieceA) {
      //   this.removePiece(squareElement, pieceElement);
      //   if (pieceA !== PIECE_TYPES.Empty)
      //     squareElement.prepend(
      //       this.createPieceElement(pieceA, toSquare(square)),
      //     );
      // }
    }
    this.onInit();
    this.renderOverlay(this.moveOverlay);
  }
  addPiece(square: HTMLDivElement, piece: Piece): void {
    if (piece !== PIECE_TYPES.Empty)
      square.prepend(
        this.createPieceElement(piece, toSquare(Number(square.dataset.square))),
      );
  }

  add(square: Square, pieceElement: HTMLDivElement): void {
    this._squares[square]!.prepend(pieceElement);
  }
  movePiece(from: Square, to: Square): void {
    if (this.board.pieceAt(from) === PIECE_TYPES.Empty) return;
    const fromSquare = this._squares[from]!;
    const pieceElement = fromSquare.querySelector(".piece") as HTMLDivElement;
    if (this.board.pieceAt(to) !== PIECE_TYPES.Empty) this.remove(to);
    this.add(to, pieceElement);
  }
  remove(at: Square): void {
    this._squares[at]!.removeChild(this._squares[at]!.querySelector(".piece")!);
  }
  removePiece(square: HTMLDivElement, piece: HTMLDivElement | null): void {
    if (piece !== null) square.removeChild(piece);
  }
  private createPieceElement(piece: Piece, square: Square): HTMLDivElement {
    const pieceElement = document.createElement("div");

    const pieceStr = pieceToString(piece).split(" ");
    const colour = pieceStr[0]?.slice(0, 1).toLowerCase();
    const type = pieceStr[1]?.toLowerCase();
    pieceElement.classList.add("piece");
    pieceElement.dataset.pieceEncode = String(piece);
    pieceElement.dataset.onSquare = String(square);
    pieceElement.style.backgroundImage = `url(./assets/${type}-${colour}.svg)`;
    return pieceElement;
  }
  private createOverlay(isOn: boolean): HTMLDivElement {
    const overlayElement = document.createElement("div");
    overlayElement.classList.add(
      `square--overlay`,
      `square--overlay--bit-${isOn ? "on" : "off"}`,
    );
    overlayElement.dataset.bitSet = isOn ? "on" : "off";
    overlayElement.style.pointerEvents = "none";
    overlayElement.style.userSelect = "none";
    return overlayElement;
  }

  private createSquare(square: Square, piece: Piece): HTMLDivElement {
    const cls =
      (Math.floor(square / 8) + (square % 8)) % 2 === 0 ? "light" : "dark";
    const squareElement = document.createElement("div");
    squareElement.classList.add(`square`, `square--${cls}`);
    squareElement.dataset.square = String(square);
    squareElement.dataset.coord = squareToCoord(square);
    if (piece !== PIECE_TYPES.Empty)
      squareElement.appendChild(this.createPieceElement(piece, square));
    squareElement.appendChild(this.createOverlay(false));
    squareElement.addEventListener("click", (e) => this.clickSquare(e));
    return squareElement;
  }
  private _moves: Move[] = [];
  private onInit(): void {
    const moves = generateLegalMoves(this.board);
    this._moves = moves;
  }
  private moveOverlay: Bitboard = [0, 0];
  renderOverlay(moveOverlay: Bitboard) {
    for (let square = 63; square >= 0; square--) {
      const isOn = isBitSet(moveOverlay, square);
      const overlay = document.querySelector(
        `[data-square="${square}"] > .square--overlay`,
      ) as HTMLDivElement;
      overlay.classList.toggle("square--overlay--bit-on", isOn);
    }
  }

  private _activeMoves: Bitboard = [0, 0];
  private resetClickState(): void {
    this._clickState = {
      pieceElement: null,
      from: null,
      to: null,
      moves: [],
      moveBoard: [0, 0],
    };
  }
  private _clickState: ClickState = {
    pieceElement: null,
    from: null,
    to: null,
    moves: [],
    moveBoard: [0, 0],
  };
  private clickSquare(event: Event) {
    const target = event.target as HTMLElement;
    const squareElement = target.closest(".square") as HTMLDivElement;
    const square = toSquare(Number(squareElement.dataset.square));

    const piece = this.board.pieceAt(square);
    if (getColour(piece) === this.board.activeColour) {
      this._clickState.moveBoard = [0, 0];
      this._clickState.moves = [];
      for (const move of this._moves) {
        if (getFrom(move) === square) {
          this._clickState.moves.push(move);
          this._clickState.moveBoard = setBit(
            this._clickState.moveBoard,
            getTo(move),
          );
        }
      }
      this.renderOverlay(this._clickState.moveBoard);
    }

    if (isBitSet(this._clickState.moveBoard, square)) {
      if (!this._clickState.moves) return;
      for (const move of this._clickState.moves) {
        const from = getFrom(move);
        const to = getTo(move);
        const flag = getFlag(move);
        if (isPromotionFlag(flag)) console.log("Promotion");
        if (to === square) {
          // this.movePiece(from, to);
          makeMove(this.board, move);
          break;
        }
      }
      this.updateBoard();
      this.onMove();
      // this.resetClickState();
      // this.renderOverlay(this._clickState.moveBoard);
      // this.updateBoard();
    }
  }
  // private createSquare(bitIndex: number, isOn: boolean): HTMLDivElement {
  //   const cls =
  //     (Math.floor(bitIndex / 8) + (bitIndex % 8)) % 2 === 0 ? "light" : "dark";
  //   const squareElement = document.createElement("div");
  //   squareElement.classList.add(`square`, `square--${cls}`);
  //   squareElement.dataset.bit = String(bitIndex);
  //   if (isOn) squareElement.appendChild(this.createPiece(bitIndex));
  //   squareElement.appendChild(this.createOverlay(isOn));
  //   squareElement.addEventListener("click", (e) => this.clickSquare(e));
  //   return squareElement;
  // }

  //   private createBoard() {
  //   let boardHtml = "";
  //   const occupancyBoard = this.board.occupancy;
  //   for (let rank = 8; rank > 0;) {
  //     rank--;
  //     for (let file = 0; file < 8; file++) {
  //       const bit = 8 * rank + file;
  //       // console.log(bit);
  //       this.boardElement.appendChild(
  //         this.createSquare(bit, isBitSet(occupancyBoard, bit)),
  //       );
  //     }
  //   }
  //   // for (let bit = 63; bit >= 0; bit -= 1) {
  //   //   // for (let i = bit - 8; i <= bit; i++) {
  //   //   //   console.log(i);
  //   //   //   this.boardElement.appendChild(
  //   //   //     this.createSquare(i, getNthBit(occupancyBoard, i)),
  //   //   //   );
  //   //   // }
  //   //   this.boardElement.appendChild(
  //   //     this.createSquare(bit, getNthBit(occupancyBoard, bit)),
  //   //   );
  //   // }
  //   // this.boardElement.innerHTML = boardHtml;
  //   // squareOverlayElements = document.querySelector("square--overlay");
  // }
}
// export class Visualiser {
//   private bitboar: bigint = 0n;
//   private attackBitboard: bigint = 0n;
//   private board: Board;
//   private boardElement: HTMLDivElement;
//   private bitboardElements: HTMLDivElement;
//   constructor(board: Board) {
//     this.board = board;
//     this.boardElement = document.querySelector(".board") as HTMLDivElement;
//     this.bitboardElements = document.querySelector(
//       ".bitboards",
//     ) as HTMLDivElement;
//   }
//   private createBoard() {
//     let boardHtml = "";
//     const occupancyBoard = this.board.occupancy;
//     for (let rank = 8; rank > 0;) {
//       rank--;
//       for (let file = 0; file < 8; file++) {
//         const bit = 8 * rank + file;
//         // console.log(bit);
//         this.boardElement.appendChild(
//           this.createSquare(bit, isBitSet(occupancyBoard, bit)),
//         );
//       }
//     }
//     // for (let bit = 63; bit >= 0; bit -= 1) {
//     //   // for (let i = bit - 8; i <= bit; i++) {
//     //   //   console.log(i);
//     //   //   this.boardElement.appendChild(
//     //   //     this.createSquare(i, getNthBit(occupancyBoard, i)),
//     //   //   );
//     //   // }
//     //   this.boardElement.appendChild(
//     //     this.createSquare(bit, getNthBit(occupancyBoard, bit)),
//     //   );
//     // }
//     // this.boardElement.innerHTML = boardHtml;
//     // squareOverlayElements = document.querySelector("square--overlay");
//   }
//   private createOverlay(isOn: boolean): HTMLDivElement {
//     const overlayElement = document.createElement("div");
//     overlayElement.classList.add(
//       `square--overlay`,
//       `square--overlay--bit-${isOn ? "on" : "off"}`,
//     );
//     // overlayElement.style.pointerEvents = "none";
//     // overlayElement.style.userSelect = "none";
//     return overlayElement;
//   }
//   private createSquare(bitIndex: number, isOn: boolean): HTMLDivElement {
//     const cls =
//       (Math.floor(bitIndex / 8) + (bitIndex % 8)) % 2 === 0 ? "light" : "dark";
//     const squareElement = document.createElement("div");
//     squareElement.classList.add(`square`, `square--${cls}`);
//     squareElement.dataset.bit = String(bitIndex);
//     if (isOn) squareElement.appendChild(this.createPiece(bitIndex));
//     squareElement.appendChild(this.createOverlay(isOn));
//     squareElement.addEventListener("click", (e) => this.clickSquare(e));
//     return squareElement;
//   }
//   private clickSquare(event: Event) {
//     if (!(event.target instanceof HTMLElement)) {
//       return;
//     }
//     const bit = Number(event.target.parentElement!.dataset.bit);
//     if (isNaN(bit)) return;
//
//     // for (const [i, j] of this.board.bitboards.getBitBoards().entries()) {
//     //   if (getNthBit(j, bit)) {
//     //     const name = this.board.bitboards.indexToPiece(i);
//     //     const colour = Piece.getPieceColour(name);
//     //     const isWhite = colour === Piece.White ? true : false;
//     //
//     //     const enemyColour = colour === Piece.White ? Piece.Black : Piece.White;
//     //     const friendly = clearNthBit(
//     //       this.board.bitboards.getFriendlyOccupancyFor(colour),
//     //       bit,
//     //     );
//     //     if (Piece.isType(name, Piece.Pawn)) {
//     //       // this.attackBitboard ^=
//     //       //   ~generatePawnMoves(
//     //       //     1n << BigInt(bit),
//     //       //     this.bitboard,
//     //       //     this.board.bitboards.getColourOccupancy(enemyColour),
//     //       //     isWhite,
//     //       //   ) ^ BOARD_MASK;
//     //     } else if (Piece.isType(name, Piece.Knight)) {
//     //       this.attackBitboard ^= ~KNIGHT_ATTACKS[bit]! ^ BOARD_MASK;
//     //       // ~generatePawnMoves(
//     //       //   1n << BigInt(bit),
//     //       //   this.bitboard,
//     //       //   this.board.bitboards.getColourOccupancy(enemyColour),
//     //       //   isWhite,
//     //       // ) ^ BOARD_MASK;
//     //     } else if (Piece.isType(name, Piece.King)) {
//     //       this.attackBitboard ^= ~KING_ATTACKS[bit]! ^ BOARD_MASK ^ friendly;
//     //       // this.board.bitboards.getFriendlyOccupancyFor(colour);
//     //     } else if (Piece.isType(name, Piece.Rook)) {
//     //       this.attackBitboard ^= ~ROOK_ATTACKS[bit]! ^ BOARD_MASK;
//     //     }
//     //   }
//     //   this.renderOverlay(this.attackBitboard);
//     // }
//   }
//   private name(bit: number) {}
//   private createPiece(bitIndex: number): HTMLDivElement {
//     const div = document.createElement("div");
//     for (const [i, j] of this.board.bitboardsList.entries()) {
//       if (isBitSet(j, bitIndex)) {
//         const piece = pieceToString(indexToPiece(i)).split(" ");
//         const colour = piece[0]?.slice(0, 1).toLowerCase();
//         const type = piece[1]?.toLowerCase();
//         div.classList.add("piece");
//         div.style.backgroundImage = `url(./assets/${type}-${colour}.svg)`;
//         break;
//       }
//     }
//     return div;
//   }
//   renderOverlay(bitboard?: bigint) {
//     if (!bitboard) {
//       bitboard = this.bitboard;
//     }
//
//     for (let bit = 63; bit >= 0; bit--) {
//       const isOn = isBitSet(bitboard, bit);
//       const overlay = document.querySelector(
//         `[data-bit="${bit}"] > .square--overlay`,
//       ) as HTMLDivElement;
//       overlay.classList.toggle("square--overlay--bit-on", isOn);
//     }
//   }
//   createBitboardElement(bitboardStr: string) {
//     const bitboardElement = document.createElement("div");
//     bitboardElement.classList.add("bitboard");
//
//     for (const char of bitboardStr) {
//       const cls = char === "0" ? "off" : "on";
//
//       bitboardElement.innerHTML += `<span class="bit bit--${cls}">${char}</span>`;
//     }
//     return bitboardElement;
//   }
//   toggleBitBoard(event: Event) {
//     if (!(event.target instanceof HTMLElement)) {
//       return;
//     }
//     this.bitboard ^= BigInt(event.target.dataset.bitboard!);
//     const isActive = event.target.classList.contains("button--active");
//     event.target.classList.toggle("button--active", !isActive);
//     this.renderOverlay();
//   }
//   createButton(title: string, bitboardStr: string) {
//     const button = document.createElement("button");
//     button.innerText = title;
//     button.dataset.bitboard = bitboardStr;
//     button.classList.add("bitboard--button");
//     button.classList.add("button--active");
//     button.addEventListener("click", (e) => this.toggleBitBoard(e));
//     return button;
//   }
//   createBitboardContainer() {
//     const bitboardContainer = document.createElement("div");
//     bitboardContainer.classList.add("bitboard--container");
//     return bitboardContainer;
//   }
//   createBitboardElements() {
//     for (const [i, j] of this.board.bitboardsList.entries()) {
//       const name = pieceToString(indexToPiece(i));
//       const bitboardStr = j.toString(2).padStart(64, "0");
//       const bitboardContainer = this.createBitboardContainer();
//       this.bitboard = OR(this.bitboard, j);
//       bitboardContainer.appendChild(this.createButton(name, String(j)));
//       bitboardContainer.appendChild(this.createBitboardElement(bitboardStr));
//       this.bitboardElements.appendChild(bitboardContainer);
//     }
//   }
//   inputMask(mask: number) {
//     this.bitboard ^= BigInt(mask);
//     this.renderOverlay();
//   }
//   generatePawnMoves() {}
// }
