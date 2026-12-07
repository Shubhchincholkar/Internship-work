import { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import axios from "axios";

const NavBar = () => {
   const [profileOpen, setProfileOpen] = useState(false);
  const { isLoading, isAuthenticated, user, loginWithRedirect, logout } = useAuth0();

  const handleLogin = () => loginWithRedirect();

  const handleSignup = () => {
    loginWithRedirect({
      authorizationParams: { screen_hint: "signup" },
    });
  };

  const saveUser = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/users", {
        name: user.name,
        email: user.email,
        auth0Id: user.sub,
      });
      console.log(response.data);
    } catch (error) {
      console.error("Error saving user:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      saveUser();
    }
  }, [isAuthenticated, user]);

  const handleLogout = () => {
    logout({ logoutParams: { returnTo: window.location.origin } });
  };

  // ✅ Only return after hooks are declared
  if (isLoading) return null;
  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-4">
      <nav className="mx-auto max-w-6xl">
        <div className="relative flex items-center justify-between h-16 px-3 pl-5 rounded-full bg-black/80 backdrop-blur-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
          {/* LOGO */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg transition-transform duration-300 group-hover:rotate-12">
              N
            </div>
            <span className="text-white text-lg font-semibold tracking-tight">Nexora</span>
          </a>

          {/* CENTER NAVIGATION */}
          <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            <a href="/" className="px-4 py-2 text-sm text-white rounded-full hover:bg-white/10 transition-all duration-300">Home</a>
            <a href="/features" className="px-4 py-2 text-sm text-white/60 rounded-full hover:text-white hover:bg-white/10 transition-all duration-300">Features</a>
            <a href="/solutions" className="px-4 py-2 text-sm text-white/60 rounded-full hover:text-white hover:bg-white/10 transition-all duration-300">Solutions</a>
            <a href="/pricing" className="px-4 py-2 text-sm text-white/60 rounded-full hover:text-white hover:bg-white/10 transition-all duration-300">Pricing</a>
          </div>

          {/* RIGHT SIDE */}
          {!isAuthenticated ? (
            <div className="flex items-center gap-2">
              <button onClick={handleLogin} className="hidden sm:block px-4 py-2 text-sm text-white/80 hover:text-white transition">Log in</button>
              <button onClick={handleSignup} className="relative px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold overflow-hidden transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)]">Get started</button>
            </div>
          ) : (
            <div className="relative">
              {/* PROFILE BUTTON */}
              <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white/10 border border-white/10 hover:bg-white/15 transition">
                {user?.picture ? (
                  <img src={user.picture} alt="Profile" className="w-9 h-9 rounded-full" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center font-semibold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
                <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* PROFILE DROPDOWN */}
              {profileOpen && (
                <div className="absolute right-0 top-14 w-64 p-2 rounded-2xl bg-[#111111]/95 backdrop-blur-2xl border border-white/10 shadow-2xl">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm font-medium text-white">{user?.name || "User"}</p>
                    <p className="text-xs text-white/40 mt-1 truncate">{user?.email}</p>
                  </div>
                  <button className="w-full text-left px-4 py-3 mt-1 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/10 transition">Profile</button>
                  <button className="w-full text-left px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/10 transition">Settings</button>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition">Log out</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
