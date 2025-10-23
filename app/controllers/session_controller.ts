import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  async create({ view }: HttpContext) {
    return view.render('pages/auth/login')
  }

  async store({ request, auth, session, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user)

    session.flash('success', 'You have been logged in successfully')

    return response.redirect().toRoute('dashboard.index')
  }

  async destroy({ auth, session, response }: HttpContext) {
    await auth.use('web').logout()

    session.flash('success', 'You have been logged out successfully')

    return response.redirect().toRoute('auth.login.create')
  }
}
