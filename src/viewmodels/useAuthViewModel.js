import { useState } from "react";
import { login } from "../services/authService";
import { saveToken } from "../helpers/storage";

export default function useAuthViewModel() {
  const [error, setError] = useState("");

  const handleLogin = async (email, password, router) => {
    try {
      const res = await login(email, password);
      await saveToken(res.token);

      if (res.role === "admin") router.replace("/admin");
      else if (res.role === "staff") router.replace("/staff");
      else router.replace("/user");

    } catch (err) {
      setError(err);
    }
  };

  return { handleLogin, error };
}