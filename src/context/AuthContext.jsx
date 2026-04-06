import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('skillbridge_user')
      if (stored) setUser(JSON.parse(stored))
    } catch {}
    setLoading(false)
  }, [])

  const loginWithGoogle = (googleUser) => {
    const userData = {
      id: googleUser.id,
      name: googleUser.name,
      email: googleUser.email,
      picture: googleUser.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(googleUser.name)}&background=6c63ff&color=fff&size=128`,
      provider: 'google',
      loginTime: new Date().toISOString(),
    }
    setUser(userData)
    localStorage.setItem('skillbridge_user', JSON.stringify(userData))
    return userData
  }


  const loginWithEmail = async (email, password) => {
    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');
      
      const userData = { ...data.user, token: data.token, loginTime: new Date().toISOString() };
      setUser(userData);
      localStorage.setItem('skillbridge_user', JSON.stringify(userData));
      localStorage.setItem('skillbridge_token', data.token);
      return userData;
    } catch (err) {
      throw err;
    }
  }

  const registerWithEmail = async (name, email, password) => {
    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Registration failed');
      
      const userData = { ...data.user, token: data.token, loginTime: new Date().toISOString() };
      setUser(userData);
      localStorage.setItem('skillbridge_user', JSON.stringify(userData));
      localStorage.setItem('skillbridge_token', data.token);
      return userData;
    } catch (err) {
      throw err;
    }
  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem('skillbridge_user');
    // Also revoke Google token if available
    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, loginWithEmail, registerWithEmail, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
