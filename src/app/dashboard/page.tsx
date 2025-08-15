"use client";

import { Product, User } from "@/models/auth_models/userModel";
import {
  setCurrentProduct,
  twoFactorlogout,
  twoFactorSuccess,
} from "@/store/slices/auth/twoFactor.Slice";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
export default function Page() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const authToken = Cookies.get("authToken");
    const authUserCookie = Cookies.get("authUser");
    const currentProductCookie = Cookies.get("currentProduct");

    if (authToken && authUserCookie && currentProductCookie) {
      try {
        const user: User = JSON.parse(authUserCookie);
        const currentProduct: Product = JSON.parse(currentProductCookie);
        // Rehydrate the Redux state on initial load
        dispatch(twoFactorSuccess({ token: authToken, user }));
        dispatch(setCurrentProduct(currentProduct));
      } catch (error) {
        console.error("Error rehydrating auth state from cookies:", error);
        // Optionally clear cookies if there's an error
        Cookies.remove("authToken");
        Cookies.remove("authUser");
        Cookies.remove("currentProduct");
        // dispatch(twoFactorlogout()); // Or dispatch an action to clear the state
      }
    } else if (authToken && authUserCookie) {
      try {
        const user: User = JSON.parse(authUserCookie);
        dispatch(twoFactorSuccess({ token: authToken, user }));
      } catch (error) {
        console.error("Error rehydrating user from cookie:", error);
        Cookies.remove("authToken");
        Cookies.remove("authUser");
        // dispatch(twoFactorlogout());
      }
    }
  }, [dispatch]);
  return (
    <>
    </>
  );
}
