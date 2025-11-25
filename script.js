document.addEventListener('DOMContentLoaded', function() {
    
    // --- LOGIN PAGE LOGIC ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent actual form submission
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const errorMessage = document.getElementById('login-error');
            
            let isValid = true;
            let errors = [];

            // Validation checks
            if (username.length < 4) {
                isValid = false;
                errors.push("Username must be at least 4 characters long.");
            }
            if (password.length < 6) {
                isValid = false;
                errors.push("Password must be at least 6 characters long.");
            }
            if (username === "" || password === "") {
                isValid = false;
                errors = ["Both fields are required."]; // Overwrite other errors for this case
            }

            if (isValid) {
                errorMessage.textContent = '';
                // On successful login, redirect to the home page
                window.location.href = 'home.html';
            } else {
                errorMessage.textContent = errors.join(' ');
            }
        });
    }

    // --- HOME PAGE LOGIC ---
    // Check if we are on a page that needs dynamic content (i.e., not the login page)
    if (document.getElementById('date-time')) {
        
        // Dynamic Date and Time
        function updateDateTime() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
            document.getElementById('date-time').textContent = now.toLocaleDateString('en-US', options);
        }
        updateDateTime(); // Initial call
        setInterval(updateDateTime, 1000); // Update every second

        // Slideshow
        let slideIndex = 0;
        showSlides();

        function showSlides() {
            let i;
            let slides = document.getElementsByClassName("slide");
            if (slides.length === 0) return;

            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            slideIndex++;
            if (slideIndex > slides.length) {
                slideIndex = 1;
            }
            slides[slideIndex - 1].style.display = "block";
            setTimeout(showSlides, 4000); // Change image every 4 seconds
        }
    }
});

// Global functions for slideshow navigation (needed because of inline onclick)
let slideIndex = 1;
showSlidesManual(slideIndex);

function plusSlides(n) {
  showSlidesManual(slideIndex += n);
}

function showSlidesManual(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
   if (slides.length === 0) return;
  
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  
  slides[slideIndex-1].style.display = "block";
}