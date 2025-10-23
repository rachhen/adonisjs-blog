/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const RegisterController = () => import('#controllers/register_controller')
const SessionController = () => import('#controllers/session_controller')
const DashboardController = () => import('#controllers/dashboard_controller')
const HomeController = () => import('#controllers/home_controller')
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const AccountController = () => import('#controllers/account_controller')
const ArticlesController = () => import('#controllers/articles_controller')

router.get('/', [HomeController, 'index']).as('home.index')

router.get('/register', [RegisterController, 'create']).as('auth.register.create')
router.post('/register', [RegisterController, 'store']).as('auth.register.store')
router.get('/login', [SessionController, 'create']).as('auth.login.create')
router.post('/login', [SessionController, 'store']).as('auth.login.store')

router
  .group(() => {
    router.delete('/logout', [SessionController, 'destroy']).as('auth.logout')
    router.get('/dashboard', [DashboardController, 'index']).as('dashboard.index')

    router.get('/account', [AccountController, 'edit']).as('account.edit')
    router.put('/account', [AccountController, 'update']).as('account.update')

    router.get('/articles', [ArticlesController, 'index']).as('articles.index')
    router.get('/articles/create', [ArticlesController, 'create']).as('articles.create')
    router.post('/articles', [ArticlesController, 'store']).as('articles.store')
    router.get('/articles/:id/edit', [ArticlesController, 'edit']).as('articles.edit')
    router.put('/articles/:id', [ArticlesController, 'update']).as('articles.update')
    router.delete('/articles/:id', [ArticlesController, 'destroy']).as('articles.destroy')
  })
  .middleware(middleware.auth())

router.get('/blog/:slug', [ArticlesController, 'show']).as('articles.show')
