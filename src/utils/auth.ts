import * as CookiesNS from "js-cookie";
const Cookies = (CookiesNS as any)?.default ?? CookiesNS;

export const getToken = (): string | null => {
  return Cookies.get("Authorization") || null;
};

export const removeToken = () => {
  Cookies.remove("Authorization", { path: "/" });
};
