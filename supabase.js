import { createClient } from'@supabase/supabase-js';
import { boot } from 'quasar/wrappers';

// Replace with your actual Supabase URL and Public Anon Key
const supabaseUrl = 'https://jtlqxjdrmidbbzaytmtc.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0bHF4amRybWlkYmJ6YXl0bXRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MzAzMjgsImV4cCI6MjA4MDMwNjMyOH0.88aEGp6--JvzYNExvKvZNHTczz2XyT5ubOtA0vZBV2k'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default boot(({ app, router, store }) => {
  // Make Supabase client globally available via Vue&#039;s prototype/globalProperties
  app.config.globalProperties.$supabase = supabase

  // Optional: Set up a listener for auth changes (useful for updating Pinia store)
  supabase.auth.onAuthStateChange((event, session) => {
    // You would typically call a Pinia action here
    const authStore = store.auth // Assumes you named your store &#039;auth&#039;
    if (event === 'SIGNED_IN' && session) {
      // router.push(&#039;/&#039;) // Redirect on login if not already done in LoginPage
      console.log("User signed in:", session.user.email)
    }
  })
})

export { supabase}