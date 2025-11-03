// Simple quiz score calculator
function calculateScore() {
  let score = 0;
  const answers = document.querySelectorAll('input[type="radio"]:checked');
  answers.forEach(a => {
    if (a.value === "correct") score++;
  });
  alert("Your score: " + score + "/3");
}
