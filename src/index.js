import { marked } from 'marked'

const elemContent = document.getElementById('mdContainer')

fetch('../README.md')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`README.md の取得に失敗しました: ${response.status}`)
    }
    return response.text()
  })
  .then((markdown) => {
    elemContent.innerHTML = marked.parse(markdown)
  })
