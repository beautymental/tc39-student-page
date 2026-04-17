# Практична робота: сторінка студента з TC39 proposal

## Що використано
- HTML5
- CSS3
- JavaScript
- Babel
- Експериментальна фіча TC39: **Pipeline Operator (`|>`)**

## Як запустити
```bash
npm install
npm run build
```

Після цього відкрийте файл `index.html` у браузері.

## Де використана експериментальна фіча
Файл: `src/app.js`

```js
const formattedReason = student.reason
  |> trimText(^^)
  |> normalizeSpaces(^^)
  |> capitalizeText(^^)
  |> addDot(^^);
```

## Перевірка валідності
HTML можна перевірити через W3C Validator.
CSS можна перевірити через W3C CSS Validator.

## Що завантажити в Git
У репозиторій додати:
- `index.html`
- `style.css`
- `src/app.js`
- `dist/app.js`
- `babel.config.json`
- `package.json`
- `README.md`

## Посилання для здачі
У LMS/викладачу найкраще надсилати **посилання на GitHub-репозиторій**.
