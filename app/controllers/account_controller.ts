import { updateAccountValidator } from '#validators/account'
import { cuid } from '@adonisjs/core/helpers'
import type { HttpContext } from '@adonisjs/core/http'
import drive from '@adonisjs/drive/services/main'

export default class AccountController {
  public async edit({ view, auth }: HttpContext) {
    const user = auth.user

    return view.render('pages/account/edit', { user })
  }

  async update({ request, response, session, auth }: HttpContext) {
    const { avatar, ...payload } = await request.validateUsing(updateAccountValidator)

    const user = auth.user!

    const oldAvatarUrl = user.avatarUrl
    if (avatar) {
      /**
       * Step 2: Move the image with a unique name using Drive
       */
      const key = `avatar/${cuid()}.${avatar.extname}`
      await avatar.moveToDisk(key)

      /**
       * Step 3: Update the user's avatar URL
       */
      user.avatarUrl = key

      /**
       * Respond with the file's public URL
       */
    }

    await user.merge(payload).save()

    if (oldAvatarUrl && avatar) {
      const disk = drive.use()
      if (await disk.exists(oldAvatarUrl)) {
        await disk.delete(oldAvatarUrl)
      }
    }

    session.flash('success', 'Account updated successfully')
    return response.redirect().back()
  }
}
