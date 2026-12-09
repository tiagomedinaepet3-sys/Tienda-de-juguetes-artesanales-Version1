export type AuthInput = {
  name?: string;
  email: string;
  phone?: string;
  password: string;
};

export type AuthUser = { name: string; email: string };

const API_ROOT = "/api";

// Uses Payload's standard users endpoints when available. Until the backend is
// connected, the local fallback keeps the prototype fully testable.
export async function authenticate(mode: "login" | "register", input: AuthInput): Promise<AuthUser> {
  try {
    const endpoint = mode === "login" ? `${API_ROOT}/users/login` : `${API_ROOT}/users`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });
    if (response.ok) {
      const data = await response.json();
      return {
        name: data.user?.name || data.doc?.name || input.name || input.email.split("@")[0],
        email: data.user?.email || data.doc?.email || input.email,
      };
    }
  } catch {
    // The same UI works before Payload is provisioned.
  }

  const user = { name: input.name || input.email.split("@")[0], email: input.email };
  localStorage.setItem("nido-user", JSON.stringify(user));
  return user;
}

export async function signOut() {
  try {
    await fetch(`${API_ROOT}/users/logout`, { method: "POST", credentials: "include" });
  } catch {
    // Local fallback has no remote session.
  }
  localStorage.removeItem("nido-user");
}
