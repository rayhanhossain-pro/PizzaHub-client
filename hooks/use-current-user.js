'use client';
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function useCurrentUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    try {
      const session = await authClient.getSession();
      if (!session.data?.user) { setUser(null); return null; }
      const result = await api("/users/me", { auth: true });
      setUser(result.data);
      return result.data;
    } catch { setUser(null); return null; }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return { user, loading, refresh, setUser };
}
