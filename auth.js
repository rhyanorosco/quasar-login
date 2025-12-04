import { defineStore } from 'pinia'
import { supabase } from 'boot/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    error: null
  }),

  actions: {
    async signIn(email, password) {
      this.loading = true
      this.error = null
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
      })

      this.loading = false

      if (error) {
        this.error = error.message
        return false // Indicate failure
      }
      
      this.user = data.user
      return true // Indicate success
    },

    async signOut() {
      // Implement sign out logic here
      await supabase.auth.signOut()
      this.user = null
    },

    async fetchUser() {
      // Check for current user on app load
      const { data: { user } } = await supabase.auth.getUser()
      this.user = user
    }
  }
})

