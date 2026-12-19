// JavaScript source code
/* ==========================================
   PART 1: Registration Form Validation (register.html)
   ========================================== */
const regForm = document.getElementById("regForm");

if (regForm) {
    regForm.addEventListener("submit", function (event) {
        // Stop the browser from refreshing the page
        event.preventDefault();

        // Clear old error messages
        const errorIds = [
            "nameError", "emailError", "phoneError", "ageError",
            "planError", "dateError", "timeError", "goalsError", "termsError"
        ];
        for (let i = 0; i < errorIds.length; i++) {
            document.getElementById(errorIds[i]).textContent = "";
        }

        const errors = [];

        // Read all form values
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const ageValue = document.getElementById("age").value.trim();
        const ageNum = Number(ageValue);
        const plan = document.getElementById("membershipType").value;
        const startDate = document.getElementById("startDate").value;
        const goals = document.getElementById("goals").value.trim();
        const termsChecked = document.getElementById("terms").checked;

        // Check which preferred workout time radio button is selected
        const timeRadios = document.getElementsByName("workoutTime");
        let selectedTime = "";
        for (let i = 0; i < timeRadios.length; i++) {
            if (timeRadios[i].checked) {
                selectedTime = timeRadios[i].value;
            }
        }

        // Regex patterns for email and phone (555-123-4567 or (555) 123-4567)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^(\(\d{3}\)\s?|\d{3}-)\d{3}-\d{4}$/;

        // Validate each field
        if (fullName.length < 2) {
            document.getElementById("nameError").textContent = "Please enter your full name (at least 2 characters).";
            errors.push("Full Name is required.");
        }

        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Please enter a valid email (example: name@domain.com).";
            errors.push("Valid Email Address is required.");
        }

        if (!phonePattern.test(phone)) {
            document.getElementById("phoneError").textContent = "Use 555-123-4567 or (555) 123-4567 format.";
            errors.push("Phone Number must match 555-123-4567 or (555) 123-4567.");
        }

        if (ageValue === "" || isNaN(ageNum) || ageNum < 16 || ageNum > 99) {
            document.getElementById("ageError").textContent = "Please enter an age between 16 and 99.";
            errors.push("Age must be between 16 and 99.");
        }

        if (plan === "") {
            document.getElementById("planError").textContent = "Please choose a membership plan.";
            errors.push("Membership Type is required.");
        }

        if (startDate === "") {
            document.getElementById("dateError").textContent = "Please pick a preferred start date.";
            errors.push("Preferred Start Date is required.");
        }

        if (selectedTime === "") {
            document.getElementById("timeError").textContent = "Please select a preferred workout time.";
            errors.push("Preferred Workout Time is required.");
        }

        if (goals.length < 10) {
            document.getElementById("goalsError").textContent = "Please write at least 10 characters about your fitness goals.";
            errors.push("Fitness Goals must be at least 10 characters.");
        }

        if (!termsChecked) {
            document.getElementById("termsError").textContent = "You must agree to the Terms & Conditions.";
            errors.push("Terms & Conditions checkbox must be checked.");
        }

        // Show error list OR show success message
        const errorSummary = document.getElementById("errorSummary");
        const errorList = document.getElementById("errorList");
        const successBox = document.getElementById("successBox");

        if (errors.length > 0) {
            errorList.innerHTML = "";
            for (let i = 0; i < errors.length; i++) {
                errorList.innerHTML += "<li>" + errors[i] + "</li>";
            }
            errorSummary.classList.remove("hidden");
            successBox.classList.add("hidden");
        } else {
            errorSummary.classList.add("hidden");
            regForm.classList.add("hidden");
            document.getElementById("successMessage").textContent =
                "Welcome to F@RM., " + fullName + "! Your " + plan + " membership (" + selectedTime + " sessions) starts on " + startDate + ".";
            successBox.classList.remove("hidden");
        }
    });
}

/* ==========================================
   PART 2: Member Stories Slideshow (creativity.html)
   ========================================== */
const slideImg = document.getElementById("slideImg");

if (slideImg) {
    // Array storing image paths, titles, and captions
    const slides = [
        {
            src: "images/alex-working.jpg",
            alt: "Alex deadlifting in strength class",
            title: "Story 1: Alex's Strength Milestone",
            caption: "Alex started with beginner barbell sessions."
        },
        {
            src: "images/coach-helping-with-weights.jpg",
            alt: "John Benchpressing",
            title: "Story 2: John's Bench Personal Record",
            caption: "No bench press personal record is too hard to challenge "
        },
        {
            src: "images/coach-working-people.jpg",
            alt: "Jordan, Clara, Sarah doing mobility stretches",
            title: "Story 3: Jordan",
            caption: "Jordan, Clara, Sarah doing mobility stretches."
        }
      
    ];

    let currentSlide = 0;
    let isPlaying = true;
    let slideTimer = setInterval(nextSlide, 4000);

    const slideTitle = document.getElementById("slideTitle");
    const slideCaption = document.getElementById("slideCaption");
    const slideCounter = document.getElementById("slideCounter");
    const playBtn = document.getElementById("playBtn");
    const thumbButtons = document.querySelectorAll(".thumb-btn");

    function showSlide(index) {
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        slideImg.src = slides[currentSlide].src;
        slideImg.alt = slides[currentSlide].alt;
        slideTitle.textContent = slides[currentSlide].title;
        slideCaption.textContent = slides[currentSlide].caption;
        slideCounter.textContent = "Slide " + (currentSlide + 1) + " of " + slides.length;

        // Loop through thumbnail buttons to highlight the active one
        for (let i = 0; i < thumbButtons.length; i++) {
            thumbButtons[i].classList.remove("active");
        }
        thumbButtons[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    document.getElementById("nextBtn").addEventListener("click", nextSlide);
    document.getElementById("prevBtn").addEventListener("click", prevSlide);

    playBtn.addEventListener("click", function () {
        if (isPlaying) {
            clearInterval(slideTimer);
            playBtn.textContent = "Play";
            isPlaying = false;
        } else {
            slideTimer = setInterval(nextSlide, 4000);
            playBtn.textContent = "Pause";
            isPlaying = true;
        }
    });

    // Add click listeners to all 5 direct selector buttons
    for (let i = 0; i < thumbButtons.length; i++) {
        thumbButtons[i].addEventListener("click", function () {
            const targetIndex = Number(this.getAttribute("data-index"));
            showSlide(targetIndex);
        });
    }

    // Load the first slide on page open
    showSlide(0);
}