// Form Validation and Additional Interactivity
document.addEventListener("DOMContentLoaded", function() {
    const applyForm = document.querySelector("form[action='php/apply.php']");
    const meetingForm = document.querySelector("form[action='php/meeting_register.php']");

    // Form Validation
    if (applyForm) {
        applyForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent default form submission
            if (validateForm(applyForm)) {
                applyForm.submit(); // Submit the form if valid
            }
        });
    }

    if (meetingForm) {
        meetingForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent default form submission
            if (validateForm(meetingForm)) {
                meetingForm.submit(); // Submit the form if valid
            }
        });
    }

    // Basic form validation function
    function validateForm(form) {
        const name = form.querySelector("input[name='name']");
        const email = form.querySelector("input[name='email']");
        let valid = true;

        if (!name.value.trim()) {
            alert("Name is required.");
            valid = false;
        }

        if (!email.value.trim()) {
            alert("Email is required.");
            valid = false;
        } else if (!validateEmail(email.value)) {
            alert("Please enter a valid email address.");
            valid = false;
        }

        return valid;
    }

    // Email validation function using regex
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Additional Interactivity
    // Example: Toggle navbar in mobile view
    const navbarToggle = document.querySelector(".navbar-toggler");

    if (navbarToggle) {
        navbarToggle.addEventListener("click", function() {
            const navbarCollapse = document.querySelector(".navbar-collapse");
            if (navbarCollapse) {
                navbarCollapse.classList.toggle("show");
            }
        });
    }

    // Example: Smooth scrolling for anchor links
    const scrollLinks = document.querySelectorAll('a.scroll-link');

    scrollLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Example: Add animations to elements on scroll
    const animatedElements = document.querySelectorAll('.animate');

    function scrollHandler() {
        animatedElements.forEach(element => {
            if (isElementInViewport(element)) {
                element.classList.add('animated');
            }
        });
    }

    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    window.addEventListener('scroll', scrollHandler);
    scrollHandler(); // Check initial state
});
