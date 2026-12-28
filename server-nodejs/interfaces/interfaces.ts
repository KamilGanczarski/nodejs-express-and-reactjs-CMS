import { Request } from 'express';
import * as jwt from 'jsonwebtoken'

declare module 'jsonwebtoken' {
    export interface UserJwtPayload extends jwt.JwtPayload {
        user: any
    }
}

export interface TokenUserModel {
  userId: string,
  login: string,
  permission: number,
  role: string,
  passwordExpiryDate: string,
  permissions?: string[]
  changePassword?: boolean
}

export interface AuthorizeUserRequest extends Request {
    user?: TokenUserModel;
}

export interface FilterUserOption {
    req: string;
    table: string;
    value: string;
    query: string;
}

// User interfaces
interface Contract {
    id: number,
    price: number,
    advance: number,
    user_id: number,
    contract: boolean,
    howmuchpaid: number
}

export interface Role {
    id: number;
    value: string;
}

export interface UserModel {
    id: string,
    login: string,
    email: string | null,
    description: string,
    passwordexpirydate: string,
    permission: number,
    date: string,
    expirydate: string,
    dir: string,
    disabled: boolean,
    roles: Role[],
    contract: Contract[],
    permissions: string[]
}

export interface TokenUser {
    userId: string,
    login: string,
    permission: number,
    role: string,
    passwordExpiryDate: string,
    permissions?: string[]
    changePassword?: boolean
}

export interface Permission {
    id: number,
    name: string,
    value: number,
    deletevalue: number,
    description: string
}
