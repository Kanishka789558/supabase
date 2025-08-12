// "use client";

// import { createContext, useContext, useEffect, useState, ReactNode } from "react";
// import { Session, User } from "@supabase/supabase-js";
// import { supabase } from "@/lib/supabaseClient";

// type AuthContextType = {
//   user: User | null;
//   session: Session | null;
//   loading: boolean;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [session, setSession] = useState<Session | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Get current session
//     supabase.auth.getSession().then(({ data }) => {
//       setSession(data.session);
//       setUser(data.session?.user ?? null);
//       setLoading(false);
//     });

//     // Listen for auth changes
//     const { data: listener } = supabase.auth.onAuthStateChange(
//       (_event, session) => {
//         setSession(session);
//         setUser(session?.user ?? null);
//       }
//     );

//     return () => {
//       listener.subscription.unsubscribe();
//     };
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, session, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// // Hook to use auth
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// }




"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { client } from "@api/client";


// type AuthContextType = {
//   user: User | null;
//   session: Session | null;
//   loading: boolean;
// };

const AuthContext = createContext(null);

const AuthProvider=({ children  })=> {
  const [user, setUser] = useState<User | null>(null);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get current session
    client.auth.getSession().then(({ data }) => {
     
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    // const { data: { subscription } } = supabase.auth.onAuthStateChange(
    //   (_event: any, session: { user: any; }) => {
    //     setSession(session);
    //     setUser(session?.user ?? null);
    //   }
    // );

    const {data:listener} =client.auth.onAuthstateChange((e,session)=>{
      setUser(session?.user || null);
    })

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user,  loading }}>
      {children}
    </AuthContext.Provider>
  );
}
export {AuthContext,AuthProvider}
// Hook to use auth
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
