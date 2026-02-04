/**
 * Dmitri Korotkov Portfolio - Site Logic
 */

document.addEventListener('DOMContentLoaded', function () {
    console.log("Site loaded successfully.");

    // Select the Back to Top link in the footer
    const backToTop = document.querySelector('footer a[href="#"]');
    
    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Modal logic for the Work page (prepared for future use)
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('show.bs.modal', function (event) {
            const trigger = event.relatedTarget;
            const imgSrc = trigger.getAttribute('data-bs-img');
            const modalImage = document.getElementById('modalImageTarget');
            if (modalImage) {
                modalImage.src = imgSrc;
            }
        });
    }
});