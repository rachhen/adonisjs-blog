import Article from '#models/article'
import type { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
  async index({ view, request }: HttpContext) {
    const search = request.input('search', '')
    const page = request.input('page', 1)
    const limit = 10

    const articles = await Article.query()
      .where('status', 'published')
      .andWhere('title', 'like', `%${search}%`)
      .whereNotNull('published_at')
      .orderBy('created_at', 'desc')
      .preload('user')
      .paginate(page, limit)

    articles.baseUrl('/')

    return view.render('pages/home', { articles })
  }
}
