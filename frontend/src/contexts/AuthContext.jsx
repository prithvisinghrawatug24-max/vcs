import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const isDemo = localStorage.getItem("demo_user") === "true";

  useEffect(() => {
    // Demo bypass: skip Supabase entirely to avoid auth state override
    if (isDemo) {
      setUser({ id: "demo-id", email: "demo@iilm.edu" });
      setLoading(false);
      return; // Do NOT set up subscription – prevents null override
    }

    // Real Supabase auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (localStorage.getItem("demo_user") === "true") return; // guard
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
