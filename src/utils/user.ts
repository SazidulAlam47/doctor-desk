import { removeCookies } from "@/services/actions/cookiesAction";
import { decodeToken } from "./jwt";
import { getFromLocalStorage, removeFromLocalStorage } from "./localStorage";
import { authKey } from "@/constants/auth.constant";

export const getUser = () => {
    const token = getFromLocalStorage(authKey);
    const decoded = decodeToken(token);
    return decoded;
};

export const userLogout = async () => {
    removeFromLocalStorage(authKey);
    await removeCookies(authKey);
    return null;
};
