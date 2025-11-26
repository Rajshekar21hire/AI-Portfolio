// ======== Your skill list (edit this) =========
const mySkills = [
  "python",
  "machine learning",
  "deep learning",
  "computer vision",
  "opencv",
  "pytorch",
  "ocr",
  "nlp",
  "data science",
  "data analysis",
  "pandas",
  "numpy",
  "scikit-learn",
  "sql",
  "git",
  "github",
  "docker",
  "linux",
  "fastapi",
  "flask",
  "rest api",
  "object detection",
  "image classification",
  "rpa",
  "uipath",
  "blue prism",
  "power automate"
];

// ======== Matching logic =========
//
// matched = how many of MY skills appear in JD
// rawCount = matched.length
// score = matched.length * 10 (max 100)
//
function analyzeMatch(jdText) {
  const text = jdText.toLowerCase();

  const matched = mySkills.filter(skill =>
    text.includes(skill.toLowerCase())
  );

  const missing = mySkills.filter(skill =>
    !text.includes(skill.toLowerCase())
  );

  const rawMatchedCount = matched.length;
  const score = Math.min(100, rawMatchedCount * 10); // each skill worth 10 points, capped at 100

  return {
    score,
    matched,
    missing,
    rawMatchedCount
  };
}

// ======== DOM wiring =========
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const analyzeBtn = document.getElementById("analyze-btn");
  const jdInput = document.getElementById("jd-input");
  const resultBox = document.getElementById("result");
  const scoreP = document.getElementById("score");
  const matchedSpan = document.getElementById("matched-skills");
  const missingSpan = document.getElementById("missing-skills");

  if (!analyzeBtn) return;

  analyzeBtn.addEventListener("click", () => {
    const jdText = jdInput.value.trim();

    if (!jdText) {
      alert("Please paste a job description first.");
      return;
    }

    const { score, matched, missing, rawMatchedCount } = analyzeMatch(jdText);

    // Show score + counts
   scoreP.textContent =
  `Skill match score: ${score}% (matched ${rawMatchedCount} of ${mySkills.length} skills from my list)`;

matchedSpan.textContent = matched.length
  ? matched.join(", ")
  : "No overlapping skills detected between my skill set and this job description.";

missingSpan.textContent = missing.length
  ? missing.join(", ")
  : "This job description covers most of the skills from my list.";


    resultBox.classList.remove("hidden");
  });
});
