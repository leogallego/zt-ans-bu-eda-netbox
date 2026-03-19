const asciidoctor = require('@asciidoctor/core')()
const asciidoctorRevealjs = require('@asciidoctor/reveal.js')
const fs = require('fs')
const path = require('path')

asciidoctorRevealjs.register()

const slidesDir = __dirname
const distDir = path.join(slidesDir, 'dist')

// Clean and create dist
fs.rmSync(distDir, { recursive: true, force: true })
fs.mkdirSync(distDir, { recursive: true })

// Convert slides.adoc → dist/index.html
const options = {
  safe: 'safe',
  backend: 'revealjs',
  to_file: path.join(distDir, 'index.html'),
  attributes: {
    'revealjsdir': 'reveal.js',
    'revealjs_theme': 'white',
    'customcss': 'theme/clean-light.css',
    'revealjs_hash': true,
    'revealjs_width': 1920,
    'revealjs_height': 1080,
    'source-highlighter': 'highlight.js',
    'icons': 'font',
    'imagesdir': 'images'
  }
}

asciidoctor.convertFile(path.join(slidesDir, 'slides.adoc'), options)
console.log('✓ Built dist/index.html')

// Copy reveal.js distribution
const revealjsSrc = path.join(slidesDir, 'node_modules', 'reveal.js')
const revealjsDst = path.join(distDir, 'reveal.js')
fs.cpSync(path.join(revealjsSrc, 'dist'), path.join(revealjsDst, 'dist'), { recursive: true })
fs.cpSync(path.join(revealjsSrc, 'plugin'), path.join(revealjsDst, 'plugin'), { recursive: true })
console.log('✓ Copied reveal.js assets')

// Copy custom theme
const themeDst = path.join(distDir, 'theme')
fs.mkdirSync(themeDst, { recursive: true })
fs.cpSync(path.join(slidesDir, 'theme'), themeDst, { recursive: true })
console.log('✓ Copied custom theme')

// Copy images
const imagesSrc = path.join(slidesDir, 'images')
if (fs.existsSync(imagesSrc)) {
  const imagesDst = path.join(distDir, 'images')
  fs.cpSync(imagesSrc, imagesDst, { recursive: true })
  console.log('✓ Copied images')
}
