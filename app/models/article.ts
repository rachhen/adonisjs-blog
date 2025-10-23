import { ArticleStatus } from '#enums/article_status'
import string from '@adonisjs/core/helpers/string'
import { BaseModel, beforeCreate, belongsTo, column } from '@adonisjs/lucid/orm'
import { type BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import User from './user.js'

export default class Article extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare slug: string

  @column()
  declare body: string

  @column()
  declare userId: number

  @column()
  declare imageUrl: string | null

  @column()
  declare status: ArticleStatus

  @column.dateTime()
  declare publishedAt: DateTime | null

  @column.dateTime()
  declare deletedAt: DateTime | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, { foreignKey: 'userId' })
  declare user: BelongsTo<typeof User>

  @beforeCreate()
  static async slugify(article: Article) {
    if (article.slug) return

    const slug = string.slug(article.title, {
      replacement: '-',
      lower: true,
      strict: true,
    })

    const rows = await Article.query().select('slug').whereRaw('lower(??) = ?', ['slug', slug])

    if (!rows.length) {
      article.slug = slug
      return
    }

    const increment = rows.length ? rows.length + 1 : 1
    article.slug = `${slug}-${increment}`
  }
}
