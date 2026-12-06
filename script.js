
// ALL SKILLS ACADEMY WEBSITE

// Welcome message when the website loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to All Skills Academy!");

    // Highlight the current year in the footer
    const footerText = document.querySelector("footer p:last-child");

    if (footerText) {
        footerText.innerHTML =
            `&copy; ${new Date().getFullYear()} All Skills Academy. All rights reserved.`;
    }
});
