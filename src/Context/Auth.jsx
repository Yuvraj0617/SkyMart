import { createContext, useCallback, useEffect, useMemo, useState } from "react";

const AuthContext = createContext();

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => readStorage("skymartUsers", []));
  const [user, setUser] = useState(() => readStorage("skymartUser", null));

  useEffect(() => {
    localStorage.setItem("skymartUsers", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("skymartUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("skymartUser");
    }
  }, [user]);

  const registerUser = useCallback(({ name, email, password }) => {
    const normalizedEmail = normalizeEmail(email);
    const alreadyExists = users.some((item) => item.email === normalizedEmail);

    if (alreadyExists) {
      return { success: false, message: "Email already registered" };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);
    setUser(newUser);

    return { success: true, user: newUser };
  }, [users]);

  const loginUser = useCallback(({ email, password }) => {
    const normalizedEmail = normalizeEmail(email);
    const matchedUser = users.find(
      (item) => item.email === normalizedEmail && item.password === password,
    );

    if (!matchedUser) {
      return { success: false, message: "Invalid email or password" };
    }

    setUser(matchedUser);
    return { success: true, user: matchedUser };
  }, [users]);

  const logoutUser = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      users,
      isAuthenticated: Boolean(user),
      registerUser,
      loginUser,
      logoutUser,
    }),
    [loginUser, logoutUser, registerUser, user, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthContext, AuthProvider };
