// ===========================
// ===== DOM QUERIES =====
// ===========================

// Query 1: Button to change heading color (simple DOM interaction)
const colorBtn = document.getElementById("colorBtn");
const mainHeading = document.getElementById("mainHeading");

// Query 2: Titles on future page
const topicTitles = document.querySelectorAll(".topic-title");

// Query 3: Daily insight box on future page
const dailyInsightBox = document.getElementById("dailyInsight");

// Year for footer (all pages)
const yearSpan = document.getElementById("year");


// ================================
// ===== Helper: Current Year =====
// ================================
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


// ===========================================================
// ===== FUNCTION 1: Change main heading color on click ======
// ===== Updates CSS (Simplest possible JS interaction) ======
// ===========================================================
function changeHeadingColor() {
  const colors = ["#e5b75a", "#80bfff", "#ff9999", "#cc99ff", "#99ffcc"];
  const random = Math.floor(Math.random() * colors.length);
  mainHeading.style.color = colors[random];
}

// Add event listener if the button exists
if (colorBtn) {
  colorBtn.addEventListener("click", changeHeadingColor);
}


// ===================================================================
// ===== FUNCTION 2: Reveal hidden text (future.html) ================
// ===================================================================
function revealTopicText(event) {
  const article = event.target.closest("article");
  const extraText = article.querySelector(".extra-text");

  if (!extraText) return;

  const isHidden = extraText.classList.contains("hidden");

  if (isHidden) {
    extraText.classList.remove("hidden");
    extraText.classList.add("revealed");
  } else {
    extraText.classList.add("hidden");
    extraText.classList.remove("revealed");
  }
}

topicTitles.forEach(title => {
  title.addEventListener("click", revealTopicText);
});


// ===============================================================
// ===== DAILY INSIGHT — Communication Philosophy Edition ========
// ===============================================================
if (dailyInsightBox) {
  const d = new Date();
  let day = d.getDay();

  let insight = "";

  if (day === 0) {
    insight = "Sunday Insight: Meaning is co-created — not simply transmitted.";
  } else if (day === 1) {
    insight = "Monday Insight: Ethical communication begins with awareness.";
  } else if (day === 2) {
    insight = "Tuesday Insight: Algorithms shape visibility, not truth.";
  } else if (day === 3) {
    insight = "Wednesday Insight: Slow communication can be ethical communication.";
  } else if (day === 4) {
    insight = "Thursday Insight: What you share helps shape the public sphere.";
  } else if (day === 5) {
    insight = "Friday Insight: Not every provocation deserves your attention.";
  } else if (day === 6) {
    insight = "Saturday Insight: Attention is a moral resource.";
  }

  dailyInsightBox.textContent = insight;
}
