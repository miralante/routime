/* ============================================================
   Routime — Texts for The Clock (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🕐 The Clock',
    instruction: 'Look at the clock. Choose the right time.',
    chooseMode: 'Choose an activity',
    chooseLevel: 'Choose a level',
    chooseOtherMode: 'Choose another mechanic',
    chooseOtherLevel: 'Choose another level',
    whatTime: 'What time is it?',
    ariaClock: 'Clock: {text}',
    finalSummary: 'You won {n} stars. You now have {total} stars.',
    explanationCorrect: "It's ",
    explanationIncorrectA: "❌ That is not the time. It's ",
    hintRead: '🤔 Try again. Look calmly at the clock.',
    hintMatch: '🤔 Try again. Think about that time of day.',
    hintPut: '🤔 Try again. Adjust the time with the buttons.',
    hintConvert: '🤔 Try again. Compare the clock face with the numbers.',
    convertAnalogToDigital: 'What time does this clock show?',
    convertDigitalToAnalog: 'Tap the clock that matches this time.',
    putLabel: 'Set the clock to:',
    putHour: 'Hour',
    putMinute: 'Minutes',
    putIncrement: 'Increment',
    putDecrement: 'Decrement',
    putConfirm: 'Check',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    transfer: 'It helps you read the time without asking. It works in the kitchen, at school or with your watch.',
    onTheHour: "{h} o'clock",
    quarterPast: 'quarter past {h}',
    halfPast: 'half past {h}',
    quarterTo: 'quarter to {h}',
    mode: {
      read: {
        name: 'Read the clock',
        description: 'Look at the clock and pick the right time.',
        question: 'What time is it?'
      },
      put: {
        name: 'Set the clock',
        description: 'Read the time and move the hands with the buttons.',
        question: 'Move the hands to the right time.'
      },
      convert: {
        name: 'Analog ↔ Digital',
        description: 'Match the analog clock with its digital twin.',
        question: 'Match the clock with its digital time.'
      },
      situations: {
        name: 'Moments of the day',
        description: 'Pick the clock that matches each moment of the day.',
        question: 'What time is this?'
      }
    },
    timeOfDay: {
      breakfast: { name: 'breakfast',   question: 'What time is breakfast?' },
      school:  { name: 'going to school', question: 'What time do you go to school?' },
      lunch:   { name: 'lunch',       question: 'What time is lunch?' },
      snack: { name: 'snack time',  question: 'What time is snack time?' },
      dinner:     { name: 'dinner',      question: 'What time is dinner?' },
      sleep:   { name: 'bedtime',     question: 'What time do you go to bed?' }
    },
    otherMode: 'Choose another mode'
  }, 'en');
})();