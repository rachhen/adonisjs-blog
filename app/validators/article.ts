import { ArticleStatus } from '#enums/article_status'
import vine from '@vinejs/vine'

export const articleValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(2),
    body: vine.string().minLength(2),
    image: vine.file({ size: '2mb', extnames: ['jpg', 'png', 'jpeg'] }).optional(),
    status: vine.enum(ArticleStatus),
  })
)
