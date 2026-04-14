// =======================
// DEBUG (REMOVE LATER)
// =======================

// =======================
// BACK TO TOP BUTTON
// =======================
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (topBtn) {
    topBtn.style.display =
      document.documentElement.scrollTop > 100 ? "block" : "none";
  }
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// =======================
// FORM HANDLING
// =======================
// =======================
// FORM HANDLING (MULTIPLE SAVE)
// =======================

const form = document.getElementById("courseForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value.trim();

    let gender = document.querySelector('input[name="gender"]:checked');

    let skills = [];
    document.querySelectorAll('input[type="checkbox"]:checked')
      .forEach(cb => skills.push(cb.value));

    let course = document.getElementById("course").value;
    let message = document.getElementById("message").value;

    if (!name || !email || !age || !gender || !course) {
      alert("Please fill all required fields!");
      return;
    }

    // 🔥 NEW: GET OLD DATA OR CREATE EMPTY ARRAY
    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    // 🔥 ADD NEW DATA
    submissions.push({
      name,
      email,
      age,
      gender: gender.value,
      skills: skills.join(", "),
      course,
      message
    });

    // 🔥 SAVE BACK
    localStorage.setItem("submissions", JSON.stringify(submissions));

    // Redirect
    window.location.href = "page5.html";
  });
}

// =======================
// DISPLAY RESULTS
// =======================
// =======================
// DISPLAY MULTIPLE RESULTS
// =======================

// =======================
// DISPLAY + DELETE RESULTS
// =======================

const table = document.getElementById("resultTable");

if (table) {
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  if (submissions.length === 0) {
    table.innerHTML = "<tr><td>No data found</td></tr>";
  } else {

    // HEADER
    let header = table.insertRow();
    ["Name", "Email", "Age", "Gender", "Skills", "Course", "Message", "Action"]
      .forEach(text => {
        let th = document.createElement("th");
        th.textContent = text;
        header.appendChild(th);
      });

    // ROWS
    submissions.forEach((data, index) => {
      let row = table.insertRow();

      Object.values(data).forEach(value => {
        let cell = row.insertCell();
        cell.textContent = value || "-";
      });

      // DELETE BUTTON
      let actionCell = row.insertCell();
      let btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.classList.add("delete-btn");

      btn.addEventListener("click", () => {
        deleteRow(index);
      });

      actionCell.appendChild(btn);
    });
  }
}

// DELETE FUNCTION
function deleteRow(index) {
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  submissions.splice(index, 1); // remove one item

  localStorage.setItem("submissions", JSON.stringify(submissions));

  location.reload(); // refresh page
}
// =======================
// HERO IMAGE SLIDER
// =======================

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".slider-dots");
let currentSlide = 0;
let slideTimer;

function goToSlide(slideIndex) {
  slides[currentSlide].classList.remove("active");
  dotsContainer?.children[currentSlide]?.classList.remove("active");

  currentSlide = slideIndex;

  const nextSlide = slides[currentSlide];
  nextSlide.classList.add("active");
  dotsContainer?.children[currentSlide]?.classList.add("active");

  nextSlide.style.animation = "none";
  nextSlide.offsetWidth;
  nextSlide.style.animation = "fadeScale 0.9s ease both";
}

function startSlider() {
  slideTimer = setInterval(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, 3000);
}

if (slides.length > 0) {
  if (dotsContainer) {
    slides.forEach((_, slideIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = slideIndex === 0 ? "active" : "";
      dot.setAttribute("aria-label", `Show slide ${slideIndex + 1}`);
      dot.addEventListener("click", () => {
        clearInterval(slideTimer);
        goToSlide(slideIndex);
        startSlider();
      });
      dotsContainer.appendChild(dot);
    });
  }

  goToSlide(0);
  startSlider();
}

function clearAll() {
  if (confirm("Are you sure you want to delete all data?")) {
    localStorage.removeItem("submissions");
    location.reload();
  }
}