// SpeakHello.js
// STEP 2: everything is wrapped inside an IIFE so nothing leaks to the global scope
(function () {

  // STEP 3: object that will hold the speak method
  var helloSpeaker = {};

  // speakWord stays local to the IIFE, it is not attached to helloSpeaker
  var speakWord = "Hello";

  // STEP 4: speak is attached to helloSpeaker instead of being a standalone function
  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 5: expose helloSpeaker to the global scope
  window.helloSpeaker = helloSpeaker;

})();
