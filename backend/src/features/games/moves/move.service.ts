import { BadRequest, NotFound } from "@/shared/errors/client.error.js";
import * as gameService from "../game.service.js";
import { Board } from "@/domain/chess/board/board.chess.js";
import { generateLegalMoves } from "@/domain/chess/movegen/move/move.generator.js";
// import { IMove, IMoveResponse } from "./move.types.js";
import { getFrom, getTo } from "@/domain/chess/movegen/move/move.chess.js";
import { squareToCoord } from "@/domain/chess/utils/coord.utils.js";
// import { notationToPromotionFlag } from "@/domain/chess/piece/piece.notation.js";
import { MoveInputDTO, MoveResponse, MovesResponseDTO } from "./move.types.js";
import { validateMoveRequest } from "./move.validation.js";
import { makeMove } from "@/domain/chess/movegen/move/move.make.js";
import { PIECE_COLOURS } from "@/domain/chess/piece/piece.constants.js";

export async function queryMovesOnStateChange(
  gameId: string,
): Promise<MovesResponseDTO> {
  const game = await gameService.getGameById(gameId);
  if (!game)
    throw new NotFound(`Error fetching game: id (${gameId}) not resolvable`);
  const board = new Board(game.board.fen);
  const moves: MoveResponse[] = generateLegalMoves(board).map((move) => {
    return {
      from: squareToCoord(getFrom(move)),
      to: squareToCoord(getTo(move)),
    };
  });
  return { moves };
}

export async function applyMove(gameId: string, moveInput: MoveInputDTO) {
  const game = await gameService.getGameById(gameId);
  if (!game) throw new NotFound(`Error finding game: id ${gameId}`);

  const board = new Board(game.board.fen);

  // Validate move
  const validatedMove = validateMoveRequest(board, moveInput);

  if (!validatedMove)
    throw new BadRequest(`Error with move request: illegal move`);

  makeMove(board, validatedMove);

  const updatedGame = await gameService.updateGame(gameId, {
    board: {
      fen: board.toFen(),
      activeColour:
        board.activeColour === PIECE_COLOURS.White ? "white" : "black",
      halfMoveClock: board.halfMoveClock,
      fullMoveClock: board.fullMoveClock,
    },
  });

  if (!updatedGame) throw new Error("Something happened bad");
  return updatedGame;
}
// export async function makeMoveOnBoard(
//   gameId: string,
//   moveInput: MoveInputDTO,
// ): Promise<GameDocument | null> {
//   const game = await gameService.getGameById(gameId);
//   if (!game) throw new NotFound(`Error finding game: id ${gameId}`);
//
//   const board = new Board(game.board.fen);
//
//   // Validate move
//   const validatedMove = validateMoveRequest(board, moveInput);
//
//   if (!validatedMove)
//     throw new BadRequest(`Error with move request: illegal move`);
//
//   // Apply move (maybe in another function)
//   makeMove(board, validatedMove);
//
//   const updatedGame = await gameService.updateGame(gameId, {
//     board: {
//       fen: board.toFen(),
//       activeColour:
//         board.activeColour === PIECE_COLOURS.White ? "white" : "black",
//       halfMoveClock: board.halfMoveClock,
//       fullMoveClock: board.fullMoveClock,
//     },
//   });
//
//   if (!updatedGame) throw new Error("Something happened bad");
//   return updatedGame;
// }
// //
// export async function getMovesForGame(
//   gameId: string,
//   side: PieceColour,
// ): Promise<IMoveResponse> {
//   const game = await gameService.getGameById(gameId);
//
//   if (!game) throw new NotFound(`No game found with id ${gameId}`);
//
//   const board = new Board(game.board.fen);
//
//   const moves: IMove[] = generateLegalMoves(board, side).map((move) => {
//     const from = getFrom(move);
//     const to = getTo(move);
//     const flag = getFlag(move);
//     return {
//       from,
//       to,
//       flag,
//       coordFrom: squareToCoord(from),
//       coordTo: squareToCoord(to),
//     };
//   });
//   return { moves };
// }
//
// function getPromotion(flag: MoveFlag): string | undefined {
//   switch (flag) {
//     case MOVE_FLAGS.KnightPromotion:
//     case MOVE_FLAGS.KnightPromotionCapture:
//       return "k";
//     case MOVE_FLAGS.BishopPromotion:
//     case MOVE_FLAGS.BishopPromotionCapture:
//       return "b";
//     case MOVE_FLAGS.RookPromotion:
//     case MOVE_FLAGS.RookPromotionCapture:
//       return "r";
//     case MOVE_FLAGS.QueenPromotion:
//     case MOVE_FLAGS.QueenPromotionCapture:
//       return "q";
//     default:
//       return undefined;
//   }
// }
// export async function t(
//   gameId: string,
//   from: string,
//   to: string,
//   promotion?: string,
// ) {
//   const game = await gameService.getGameById(gameId);
//   if (!game) throw new NotFound("");
//   const board = new Board(game.board.fen);
//   const move = validateMoveRequest(board, from, to, promotion);
//   if (!move) throw new BadRequest("Bad move request made");
//   makeMove(board, move);
//   // game.moves.push({
//   //
//   // });
// }
// export async function makeMoveOnBoard(
//   gameId: string,
//   from: string,
//   to: string,
//   promotion?: string,
// ) {
//   // get game through game service
//   // throw if no
//   // create board
//   // parse input
//   // generate legal moves
//   // match to legal move
//   // make the move
//   // push move to list
//   // update game
//   try {
//     const game = await gameService.getGameById(gameId);
//
//     if (!game) throw new NotFound(`No game with id ${gameId} found`);
//     const board = new Board(game.board.fen);
//     const legalMoves = generateLegalMoves(board);
//     const fromSquare = coordToSquare(from);
//     const toSquare = coordToSquare(to);
//     for (const move of legalMoves) {
//       if (
//         getFrom(move) === fromSquare &&
//         getTo(move) === toSquare &&
//         getPromotion(getFlag(move)) === promotion
//       ) {
//         makeMove(board, move);
//         game.moves.push({
//           ply: 0,
//           from: fromSquare,
//           to: toSquare,
//           flag: getFlag(move),
//           playedAt: new Date(),
//         });
//         break;
//       }
//     }
//
//     await gameService.updateGame(gameId, game);
//   } catch {}
// }
