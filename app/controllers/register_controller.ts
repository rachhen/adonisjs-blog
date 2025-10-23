import User from '#models/user'
import { registerValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class RegisterController {
  async create({ view }: HttpContext) {
    return view.render('pages/auth/register')
  }

  async store({ request, auth, response, session }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    console.log(payload)

    const user = await User.create(payload)

    await auth.use('web').login(user)

    session.flash('success', 'Account created successfully')

    return response.redirect().toRoute('auth.login.create')
  }
}
