import { TRole } from "./auth.type";

export type TDecodedUser = {
    userId: string;
    email: string;
    role: TRole;
    iat: number;
    exp: number;
};
