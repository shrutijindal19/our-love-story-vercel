import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { UNLOCK_KEY } from "@/lib/passcode";

/** Pages after the passcode only show once the secret code was entered. */
export function useUnlocked(): boolean {
  const navigate = useNavigate();
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(UNLOCK_KEY) === "1") {
      setUnlocked(true);
    } else {
      void navigate({ to: "/passcode" });
    }
  }, [navigate]);

  return unlocked;
}
