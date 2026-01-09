import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { userDb } from "./userDB.js";
import { useUserAuth } from "../hooks/userAuth.js";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function checkUser(data) {
  const { email, password } = data;

  if (!email || !password) {
    return false;
  }

  const user = userDb.find((user) => user.email === email);

  if (!user) {
    return false;
  }
  if (user.password !== password) {
    return false;
  }

  return true;
}
