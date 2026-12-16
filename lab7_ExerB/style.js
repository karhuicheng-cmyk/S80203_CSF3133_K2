// Track all 4 required form fields to update progress bar by 25% each
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgressBar");
const progressStatus = document.getElementById("progressStatus");
const membershipForm = document.getElementById("membershipForm");
const submitFeedback = document.getElementById("submitFeedback");

function updateFormProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

// Listen for typing and selection changes on every field
fields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const memberName = document.getElementById("memberName").value.trim();
  submitFeedback.textContent = "Welcome to KampusFit, " + memberName + "! Your registration is confirmed.";
  membershipForm.reset();
  updateFormProgress();
});
