// SpeakGoodBye.js
// STEP 6: same idea as SpeakHello.js, wrapped inside an IIFE
(function () {

  // STEP 7: object that will hold the speak method
  var byeSpeaker = {};

  var speakWord = "Good Bye";

  // STEP 8: speak is attached to byeSpeaker
  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 9: expose byeSpeaker to the global scope
  window.byeSpeaker = byeSpeaker;

})();
