// Default votes
let votes = {
  "Candidate A": 0,
  "Candidate B": 0,
  "Candidate C": 0
};

// Load saved votes if available
if (localStorage.getItem("electionVotes")) {
  votes = JSON.parse(localStorage.getItem("electionVotes"));
}

let chart;

// Handle vote submission
document.getElementById("vote-form").addEventListener("submit", function (e) {
  e.preventDefault();

  if (localStorage.getItem("hasVoted")) {
    alert("You have already voted!");
    return;
  }

  const choice = document.querySelector("input[name='candidate']:checked");
  if (!choice) {
    alert("Please select a candidate!");
    return;
  }

  // Count vote
  votes[choice.value]++;
  localStorage.setItem("electionVotes", JSON.stringify(votes));
  localStorage.setItem("hasVoted", "true");

  // Show results
  showResults();
});

// Show results in chart
function showResults() {
  document.getElementById("vote-section").classList.add("hidden");
  document.getElementById("result-section").classList.remove("hidden");

  const ctx = document.getElementById("resultChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.keys(votes),
      datasets: [{
        label: "Number of Votes",
        data: Object.values(votes),
        backgroundColor: ["#e74c3c", "#3498db", "#2ecc71"]
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// Reset vote (for demo/testing)
function resetVote() {
  localStorage.removeItem("hasVoted");
  alert("Vote reset. You can vote again.");
  location.reload();
}

// If already voted, show results on load
if (localStorage.getItem("hasVoted")) {
  showResults();
}
