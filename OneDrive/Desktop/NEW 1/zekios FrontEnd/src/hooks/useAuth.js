// @ts-nocheck
import { useSelector } from "react-redux";

export const useAuth = () => {
  const { user, token, isLoggedIn } = useSelector(s => s.auth);
  return { user, token, isLoggedIn, role: user?.role || null };
};
