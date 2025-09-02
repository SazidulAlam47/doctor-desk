import { getFromLocalStorage, removeFromLocalStorage } from "./localStorage";
import { jwtDecode } from "jwt-decode";
import { authKey } from "@/constants/auth.constant";

export const getUser = () => {
    const token = getFromLocalStorage(authKey);
    if (!token) return null;
    const decoded = jwtDecode(token);
    return decoded;
};

export const userLogout = async () => {
    removeFromLocalStorage(authKey);
    return null;
};
