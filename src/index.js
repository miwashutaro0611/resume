import { marked } from 'marked'
// index.html を直接開いても（file://）表示できるよう、ビルド時に README.md を埋め込む
import readme from 'bundle-text:../README.md'

document.getElementById('mdContainer').innerHTML = marked.parse(readme)
