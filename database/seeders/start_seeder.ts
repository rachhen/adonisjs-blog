import { ArticleFactory } from '#database/factories/article_factory'
import { UserFactory } from '#database/factories/user_factory'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method

    await User.create({
      name: 'John Doe',
      email: 'test@example.com',
      password: '12345678',
    })
    await UserFactory.createMany(9)
    await ArticleFactory.createMany(100)
  }
}
