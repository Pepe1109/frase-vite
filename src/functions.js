function letters(str) {
    return str.length;
}

function words(str) {
  let words = str.split(" ");
    return words.length;
}

function upperString(str) {
    return str.toUpperCase();
}

function titleString(str) {
  let words = str.split(" ");
    for (let i = 0; i < words.length; i++) {
      if (words[i].length > 0) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
      }
    }
  return words.join(" ");
}

function backwardsLetters(str) {
    return str.split("").reverse().join("");
}

function backwardsWords(str) {
    let words = str.split(" ");
    words.reverse();
    return words.join(" ");
}

function palindrome(str) {
    let cleanStr = str.toLowerCase().replace(/ /g, "");
    let reversedStr = cleanStr.split("").reverse().join("");
    return cleanStr === reversedStr;
}

export {
  letters,
  words,
  upperString,
  titleString,
  backwardsLetters,
  backwardsWords,
  palindrome
}

