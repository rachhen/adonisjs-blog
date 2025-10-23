import Article from '#models/article'
import { articleValidator } from '#validators/article'
import { cuid } from '@adonisjs/core/helpers'
import type { HttpContext } from '@adonisjs/core/http'
import drive from '@adonisjs/drive/services/main'
import { DateTime } from 'luxon'

export default class ArticlesController {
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

    articles.baseUrl('/articles')

    return view.render('pages/articles/index', { articles, search })
  }

  async show({ view, params }: HttpContext) {
    const article = await Article.query().preload('user').where('slug', params.slug).firstOrFail()

    return view.render('pages/articles/show', { article })
  }

  async create({ view }: HttpContext) {
    return view.render('pages/articles/create')
  }

  async store({ request, response, auth }: HttpContext) {
    const { image, ...payload } = await request.validateUsing(articleValidator)

    if (image) {
      const key = `articles/${cuid()}.${image.extname}`
      await image.moveToDisk(key)

      await Article.create({ ...payload, userId: auth.user!.id, imageUrl: key })
    } else {
      await Article.create({ ...payload, userId: auth.user!.id })
    }

    return response.redirect().toRoute('articles.index')
  }

  async edit({ view, auth, params }: HttpContext) {
    const article = await Article.query()
      .where('id', params.id)
      .andWhere('user_id', auth.user!.id)
      .firstOrFail()

    return view.render('pages/articles/edit', { article })
  }

  async update({ request, response, auth, params }: HttpContext) {
    const { image, ...payload } = await request.validateUsing(articleValidator)

    const article = await Article.query()
      .where('id', params.id)
      .andWhere('user_id', auth.user!.id)
      .firstOrFail()

    const publishedAt =
      article.status === payload.status
        ? article.publishedAt
        : payload.status === 'published'
          ? DateTime.now()
          : null

    if (image) {
      const oldImage = article.imageUrl
      const key = `articles/${cuid()}.${image.extname}`
      await image.moveToDisk(key)

      await article.merge({ ...payload, publishedAt, imageUrl: key }).save()

      if (oldImage) {
        await this.deleteImage(oldImage)
      }
    } else {
      await article.merge({ ...payload, publishedAt }).save()
    }

    return response.redirect().toRoute('articles.index')
  }

  async destroy({ response, auth, session, params }: HttpContext) {
    const article = await Article.query()
      .where('id', params.id)
      .andWhere('user_id', auth.user!.id)
      .firstOrFail()

    if (article.imageUrl) {
      await this.deleteImage(article.imageUrl)
    }

    await article.delete()

    session.flash('success', 'Article deleted successfully')
    return response.redirect().toRoute('articles.index')
  }

  private async deleteImage(imageUrl: string) {
    if (imageUrl.startsWith('http')) return

    const disk = drive.use()
    if (await disk.exists(imageUrl)) {
      await disk.delete(imageUrl)
    }
  }
}
