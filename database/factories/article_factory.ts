import { ArticleStatus } from '#enums/article_status'
import Article from '#models/article'
import factory from '@adonisjs/lucid/factories'
import { DateTime } from 'luxon'
import crypto from 'node:crypto'

export const ArticleFactory = factory
  .define(Article, async ({ faker }) => {
    const rand = crypto.randomInt(0, 2)
    return {
      title: faker.lorem.sentence(),
      body: faker.lorem.paragraphs({ min: 1, max: 10 }, '<br/>\n'),
      imageUrl: faker.image.urlPicsumPhotos(),
      publishedAt: rand === 0 ? null : DateTime.fromISO(faker.date.past().toISOString()),
      userId: crypto.randomInt(1, 10),
      status: rand === 0 ? ArticleStatus.DRAFT : ArticleStatus.PUBLISHED,
    }
  })
  .build()
