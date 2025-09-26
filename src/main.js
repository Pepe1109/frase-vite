import {
  letters,
  words,
  upperString,
  titleString,
  backwardsLetters,
  backwardsWords,
  palindrome
} from './functions.js'



document.querySelector('#app').innerHTML = `
  <div>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Document</title>
    </head>
    <body>
      <h1>Abre la terminal</h1>
      <script src="function.js"></script>
      <script src="main.js"></script>
    </body>
  </div>
`

const text = prompt('Introduce una frase: ');
if (!text || !text.trim()){
    console.log('No ha introducido nada');
}else{
    console.log('Frase: "' + text + '"' );
    console.log(`${letters(text)} letras y ${words(text)} palabras`)
    console.log(upperString(text))
    console.log(titleString(text))
    console.log(backwardsLetters(text));
    console.log(backwardsWords(text));
    console.log( (palindrome(text)
      ? 'Sí'
      : 'No')
    + ' es un palíndromo')
}
