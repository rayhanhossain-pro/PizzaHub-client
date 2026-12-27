import { createAuthClient } from "better-auth/react";
import { API_URL } from "./api";

// Better Auth is hosted by the Express server, not by this Next.js app.
export const authClient = createAuthClient({
    baseURL: `${API_URL}/api/auth`,
    fetchOptions: {
        credentials: "include",
    },
});
