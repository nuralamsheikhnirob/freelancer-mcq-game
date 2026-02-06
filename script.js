const level1Questions = [
  {
    question: "Client last seen দিল, কোন reply safe হবে?",
    options: ["Ignore, busy", "Short polite follow-up", "Angry message", "Ghost"],
    answer: 1,
    correctMsg: "🔥 Perfect! Client impressed।",
    wrongMsg: "Oops 😅 Client ghost mode on!"
  },
  {
    question: "Freelancing এ hourly rate set করার best method?",
    options: ["Guess", "Research market + skills", "Random", "Copy others"],
    answer: 1,
    correctMsg: "💰 Smart! Rate justified।",
    wrongMsg: "😜 Wrong! Value undercut।"
  },
  {
    question: "Deadline miss হলে ঠিক first step?",
    options: ["Hide", "Inform client ASAP", "Excuse everywhere", "Panic"],
    answer: 1,
    correctMsg: "✅ Hero move! Transparency wins।",
    wrongMsg: "😅 Oh no! Client unhappy।"
  },
  {
    question: "Project start করার আগে কি অবশ্যই করা উচিত?",
    options: ["Nothing", "Contract + clear scope", "Chat only", "Guess requirements"],
    answer: 1,
    correctMsg: "👏 Pro! Scope set।",
    wrongMsg: "😜 Scope miss! Trouble incoming।"
  },
  {
    question: "Bug fix করতে 2 ঘণ্টা লাগল, client জানে না। কি করা উচিত?",
    options: ["Hide", "Update client honestly", "Ignore", "Blame software"],
    answer: 1,
    correctMsg: "💡 Transparency level 100%।",
    wrongMsg: "😅 Oops! Blame detected।"
  },
  {
    question: "Freelancing balance করতে গেলে গুরুত্বপূর্ণ skill কি?",
    options: ["Only coding", "Time management + client handling", "Just luck", "Money only"],
    answer: 1,
    correctMsg: "⌛ Smart! Balance mastered।",
    wrongMsg: "😜 Wrong! Chaos incoming।"
  },
  {
    question: "New client scam suspect হলে step?",
    options: ["Ignore warning", "Research + clarify terms", "Pay upfront blind", "Start immediately"],
    answer: 1,
    correctMsg: "🕵️ Good detective! Safe money।",
    wrongMsg: "😅 Scam alert missed!"
  },
  {
    question: "Portfolio ready না, project পাইলে কি করবি?",
    options: ["Fake portfolio", "Small test project first", "Ignore client", "Guess skills"],
    answer: 1,
    correctMsg: "💪 Test + confidence, hero move!",
    wrongMsg: "😜 Wrong! Risky start।"
  },
  {
    question: "Freelancing burn-out হলে কি করা উচিত?",
    options: ["Work nonstop", "Short break + plan", "Panic", "Quit immediately"],
    answer: 1,
    correctMsg: "🌱 Self-care = smart freelancer।",
    wrongMsg: "😅 Ouch! Burn-out alert!"
  },
  {
    question: "Project scale করার জন্য best next step?",
    options: ["Team up or learn + tools", "Guess everything", "Ignore planning", "Only solo"],
    answer: 0,
    correctMsg: "🚀 Growth mode ON! Team power।",
    wrongMsg: "😜 Wrong! Solo risk high।"
  }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  const q = level1Questions[currentQuestion];
  document.getElementById("question").innerText = q.question;
  const btns = document.querySelectorAll(".option-btn");
  btns.forEach((btn, idx) => {
    btn.innerText = q.options[idx];
  });
  document.getElementById("feedback").innerText = "";
}

function checkAnswer(idx) {
  const q = level1Questions[currentQuestion];
  if(idx === q.answer) {
    document.getElementById("feedback").innerText = q.correctMsg;
    score += 10;
    document.getElementById("score").innerText = "Score: " + score;
  } else {
    document.getElementById("feedback").innerText = q.wrongMsg;
  }
}

function nextQuestion() {
  if(currentQuestion < level1Questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    document.getElementById("feedback").innerText = "🎉 Level 1 Complete! Total Score: " + score;
    document.getElementById("nextBtn").style.display = "none";
  }
}

showQuestion();
