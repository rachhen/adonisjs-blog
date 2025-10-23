import Article from '#models/article'
import type { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {
  async index({ view, request, auth }: HttpContext) {
    const search = request.input('search', '')
    const page = request.input('page', 1)
    const limit = 10

    const articles = await Article.query()
      .where('user_id', auth.user!.id)
      .andWhere('title', 'like', `%${search}%`)
      .orderBy('created_at', 'desc')
      .preload('user')
      .paginate(page, limit)

    articles.baseUrl('/dashboard')

    return view.render('pages/dashboard', { articles, search })
  }
}
