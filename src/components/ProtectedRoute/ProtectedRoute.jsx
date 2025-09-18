import { useAuth } from "../../contexts/AuthContext";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      window.location.href = "/login.html";
    }
  }, [currentUser]);

  return currentUser ? children : null;
}
