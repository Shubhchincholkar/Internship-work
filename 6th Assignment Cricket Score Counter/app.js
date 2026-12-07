let runs = 0;
let balls = 120;

console.log(" <-- Cricket Score Counter Initialized --> ");
console.log(`Total Balls: ${balls}`);
console.log(`Total Runs: ${runs}`);

// Add runs function
function addRuns(value) {
  if (balls <= 0) {
    alert(`🏏 Match is over`);
    console.log("Match Over!");
    return;
  }

  runs += value;
  balls--;

  // Update HTML
  document.getElementById("runsDisplay").innerText = runs;
  document.getElementById("ballsDisplay").innerText = balls;

  let overs = Math.floor((120 - balls) / 6);
  let ballInOver = (120 - balls) % 6;

  document.getElementById("overText").innerText = `Over ${overs}.${ballInOver}`;

  // Console activity
  console.log(`You scored ${value} run(s)`);
  console.log(`Total Runs: ${runs}`);
  console.log(`Balls Left: ${balls}`);
  console.log("---------------------");
}

// Show total score button
function showScore() {
  alert(`🏏 Cricket Score\n\nTotal Runs: ${runs}\nBalls Left: ${balls}`);
  console.log("Final Score");
  console.log(`Runs: ${runs}`);
  console.log(`Balls Left: ${balls}`);
}

// Reset game
function resetGame() {
  runs = 0;
  balls = 120;

  document.getElementById("runsDisplay").innerText = runs;
  document.getElementById("ballsDisplay").innerText = balls;
  document.getElementById("overText").innerText = "Over 0.0";

  console.log("Match Restarted");
  console.log(`Total Runs: ${runs}`);
  console.log(`Balls Left: ${balls}`);
  console.log("---------------------");
}
  