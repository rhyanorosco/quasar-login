// const routes = [
//   {
//     path: '/',
//     component: () => import('layouts/MainLayout.vue'),
//     children: [
//       { path: '', component: () => import('pages/IndexPage.vue') }
//     ]
//   },

//   // Always leave this as last one,
//   // but you can also remove it
//   {
//     path: '/:catchAll(.*)*',
//     component: () => import('pages/ErrorNotFound.vue')
//   }
// ]

// export default routes
import { useAuthStore } from 'stores/auth'

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { 
        path: '', 
        name: 'Home',
        component: () => import('pages/IndexPage.vue'),
        meta: { requiresAuth: true } // 👈 Protect this route
      },
      { 
        path: 'login', 
        name: 'Login',
        component: () => import('pages/Loginpage.vue')
      }
    ]
  },

  // Always leave this as last one, but you can also set up a 404 page in Quasar
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes