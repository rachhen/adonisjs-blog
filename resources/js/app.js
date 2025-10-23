import 'preline'

import {
  Bold,
  ClassicEditor,
  Essentials,
  Font,
  Heading,
  HeadingButtonsUI,
  Italic,
  Paragraph,
} from 'ckeditor5'

import 'ckeditor5/ckeditor5.css'

const avatarUrl = document.getElementById('avatarUrl')
const avatarPreview = document.getElementById('avatar-preview')

avatarUrl?.addEventListener('change', () => {
  avatarPreview.src = URL.createObjectURL(avatarUrl.files[0])
})

const image = document.getElementById('image')
const imagePreview = document.getElementById('image-preview')

image?.addEventListener('change', () => {
  imagePreview.src = URL.createObjectURL(image.files[0])
  imagePreview.classList.remove('hidden')
  document.getElementById('image-placeholder').classList.add('hidden')
})

const editor = document.querySelector('#editor')
if (editor) {
  ClassicEditor.create(editor, {
    licenseKey: 'GPL', // Or 'GPL'.
    plugins: [Essentials, Heading, HeadingButtonsUI, Paragraph, Bold, Font, Italic],
    toolbar: [
      'undo',
      'redo',
      '|',
      'heading',
      '|',
      'bold',
      'italic',
      '|',
      'fontSize',
      'fontFamily',
      'fontColor',
      'fontBackgroundColor',
      // '|',
      // 'formatPainter',
    ],
  }).catch((error) => {
    console.error(error)
  })
}
