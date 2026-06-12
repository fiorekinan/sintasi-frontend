export default ({ router }) => {
    router.beforeEach((to, from, next) => {
      const token = localStorage.getItem('token')
  
      if (to.meta.requiresAuth && !token) {
        next('/login')
      } else {
        next()
      }
    })
  }