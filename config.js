/* Everything personal to this site. app.js and style.css are shared.
   Answers are stored as checksums so view-source doesn't spoil them. To change one,
   open the site, run hashAnswer("new answer") in the browser console and paste the result.
   For the base64 values, run btoa("text") in the console. */
const CONFIG = {
  name: 'Eliza',
  nickname: 'Eliza', // shown on the box lid and the final screen
  themeColor: '#5b4e7c',
  puzzleImage: 'assets/face.png',
  puzzleLookalikes: [], // tiles that look identical, counted from 0 (left to right, top to bottom)
  puzzleGap: 8, // the tile left out while playing, counted the same way

  riddle: {
    prompt: 'knock knock knock knock knock',
    answers: ['1bv2rqkgtgp'],
  },

  pigLatin: {
    phrase: 'Enbayway Iswayway Ilarioushayway',
    answers: ['1wqbcn38cty'],
  },

  unknowable: {
    question: 'What is your biggest fear?',
    answers: ['1k69lp6emox'],
    reveal: 'c3RhaXJz', // base64, shown after three wrong guesses
  },

  finalUrl: 'aHR0cHM6Ly9lbGl6YWJldGhobWlsbGVyLmNvbQ==', // base64
};
