import { create } from 'zustand'

export const useAuthStore = create((set, get) => ({

    // state
    user : null,
    token : null,
    isAuthenticated : false,
    isLoading : true,

    // actions

    login  : ( {user, token}) => 
        set({
            user, 
            token,
            isAuthenticated : trueāś
        }),

    logout : ({user}) => 
        set({
            user : null,
            token: null,
            isAuthenticated: false,
        }),
    
    setUser : ({user}) => 
        set({
            user,
            isAuthenticated : true
        }),
    
    restoreSession : ( { user, token}) => 
        set({
            user,
            token,
            isAuthenticated : !!token,
            isLoading : false
        }),


    stopLoading : () => 
        set({
            isLoading : false
        })
}))