// Or should it be express.types.d.ts?
import { UserEntity } from "@/features/users/user.types.js";
import { Request, Response, NextFunction } from "express";

export type Req<Params = unknown, Body = unknown, Query = unknown> = Request<
  Params,
  {},
  Body,
  Query
>;
export interface IResponseLocals {
  user: UserEntity | null;
}

export type Res<T = any> = Response<T, IResponseLocals>;
export type Next = NextFunction;
//
// export type AuthenticatedReq<
//   Params = unknown,
//   Body = unknown,
//   Query = unknown,
// > extends Req<Params, Body, Query> {
//   user: UserDocument;
// }
