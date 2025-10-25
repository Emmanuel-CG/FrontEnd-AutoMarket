"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string, phone: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Verificar si hay un usuario guardado en localStorage
    const savedUser = localStorage.getItem("automarket_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulación de login - en producción esto sería una llamada a API
    const mockUser: User = {
      id: "user1",
      email,
      name: "Usuario Demo",
      phone: "55-1234-5678",
      createdAt: new Date(),
    }
    setUser(mockUser)
    localStorage.setItem("automarket_user", JSON.stringify(mockUser))
    return true
  }

  const register = async (email: string, password: string, name: string, phone: string): Promise<boolean> => {
    // Simulación de registro - en producción esto sería una llamada a API
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      name,
      phone,
      createdAt: new Date(),
    }
    setUser(newUser)
    localStorage.setItem("automarket_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("automarket_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
