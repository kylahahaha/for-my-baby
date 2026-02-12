document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');
    const valentineQuestionContainer = document.getElementById('valentine-question-container');
    const mainContent = document.getElementById('main-content');
    const photoGallery = document.getElementById('photo-gallery');
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackAcknowledgement = document.getElementById('feedback-acknowledgement');
    const feedbackMessageInput = document.getElementById('feedback-message'); // Added reference to the textarea itself

    // --- 'No' Button Interactive Logic ---
    let noClickCount = 0; // Tracks how many times the 'No' button has been clicked.

    // A collection of playful and persuasive messages for the 'No' button.
    const noMessages = []; // Corrected initialization of noMessages

    /**
     * Moves the 'No' button to a random position within its parent container.
     * This creates the interactive, elusive behavior.
     */
    function moveNoButton() {
        const containerRect = valentineQuestionContainer.getBoundingClientRect();
        const buttonRect = noButton.getBoundingClientRect();

        // Define a padding to ensure the button doesn't go too close to the edges or off-screen.
        const padding = 30; // Increased padding for better visibility

        // Calculate the maximum X and Y coordinates the button can move to.
        const maxX = containerRect.width - buttonRect.width - padding;
        const maxY = containerRect.height - buttonRect.height - padding;

        // Generate random X and Y coordinates within the allowed range.
        const randomX = Math.max(padding, Math.floor(Math.random() * maxX)); // Fixed Math.random() syntax
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY)); // Fixed Math.random() syntax

        // Apply the new random position to the 'No' button using absolute positioning.
        noButton.style.position = 'absolute';
        noButton.style.left = `${randomX}px`;
        noButton.style.top = `${randomY}px`;
        // Add a smooth transition for the movement.
        noButton.style.transition = 'all 0.15s ease-out';
    }

    // Event listener for when the mouse hovers over the 'No' button.
    noButton.addEventListener('mouseover', () => {
        // Only move if there are still unique messages to show.
        if (noClickCount < noMessages.length) {
            moveNoButton(); // Make it move away!
        }
    });

    // Event listener for when the 'No' button is clicked.
    noButton.addEventListener('click', () => {
        if (noClickCount < noMessages.length) {
            // Display a playful alert message from the array.
            alert(noMessages[noClickCount]); // Show the specific message from the array.
            noClickCount++; // Increment the counter.
            moveNoButton(); // Move it again after clicking.
        } else {
            // If all 'No' messages have been exhausted, the button gives up.
            alert("TANGGALIN KO NA BAHALA KA JAN");
            noButton.style.display = 'none'; // Make the 'No' button disappear.
            // Change the 'Yes' button's text to encourage the only remaining option.
            yesButton.textContent = "Yes, my only Valentine! ❤️";
            // Add a pulsating animation to the 'Yes' button to make it more enticing.
            yesButton.classList.add('pulse');
        }
    });

    // --- 'Yes' Button Transition Logic ---
    yesButton.addEventListener('click', () => {
        // Fade out the initial question container gracefully.
        valentineQuestionContainer.style.opacity = '0';
        valentineQuestionContainer.style.transition = 'opacity 0.5s ease-out';

        // After the fade-out transition completes, hide it and show the main content.
        setTimeout(() => {
            valentineQuestionContainer.style.display = 'none'; // Hide the initial screen.
            mainContent.style.display = 'block'; // Make main content visible.
            mainContent.style.opacity = '0'; // Start the main content faded out.

            setTimeout(() => {
                mainContent.style.opacity = '1'; // Fade in the main content.
                mainContent.style.transition = 'opacity 0.8s ease-in';
            }, 50); // Small delay to ensure 'display: block' takes effect before opacity transition.

            generateFloatingHearts(); // Initiate the romantic floating hearts animation.
            populateGallery(); // Dynamically load and display the memory photo gallery.

            // Smoothly scroll the window to the top of the page.
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500); // Matches the opacity transition duration of the initial screen.
    });

    // --- Personalized Memories Data ---
    // CUSTOMIZE THIS ARRAY! Add your own cherished memories with real image URLs and messages.
    const memories = []; // Corrected initialization of memories

    /**
     * Dynamically populates the photo gallery section with memory items.
     */
    function populateGallery() {
        photoGallery.innerHTML = ''; // Clear any existing content.
        memories.forEach(memory => {
            const memoryItem = document.createElement('div'); // Create a new div for each memory.
            memoryItem.classList.add('memory-item'); // Add class for CSS styling.
            memoryItem.innerHTML = `
                <img src="${memory.image}" alt="${memory.title}">
                <div class="description">
                    <h3>${memory.title}</h3>
                    <p>${memory.message}</p>
                </div>
            `;
            photoGallery.appendChild(memoryItem); // Add the newly created memory item to the gallery.
        });
    }

    // --- Feedback Form Submission Logic ---
    feedbackForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent the default form submission.
        const feedbackMessage = feedbackMessageInput.value.trim(); // Get the value from the textarea.

        if (feedbackMessage === '') { // Check if the message is not empty.
            alert('Please write something in your feedback! Your thoughts mean a lot.');
            return; // Stop the function if message is empty.
        }

        // Create a FormData object from your form.
        const formData = new FormData(feedbackForm);

        try {
            // Send the form data to Formspree using fetch.
            const response = await fetch(feedbackForm.action, {
                method: feedbackForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json' // Essential for Formspree to return JSON.
                }
            });

            if (response.ok) { // Form submission was successful.
                feedbackForm.reset(); // Clear the text in the textarea after submission.
                feedbackAcknowledgement.style.display = 'block'; // Show the "Thank you" message.

                // Hide the acknowledgement message after a few seconds.
                setTimeout(() => {
                    feedbackAcknowledgement.style.display = 'none';
                }, 6000); // Message will be visible for 6 seconds.
            } else { // Form submission failed.
                alert('Oops! There was a problem sending your feedback. Please try again.');
                const errorData = await response.json(); // Attempt to read error message from Formspree.
                console.error('Formspree error:', errorData);
            }
        } catch (error) { // Network error.
            console.error('Network error submitting form:', error);
            alert('A network error occurred. Please check your internet connection and try again.');
        }
    });

    // --- Floating Hearts Animation Logic ---
    function generateFloatingHearts() {
        const heartsCount = 25; // Number of hearts to generate.
        for (let i = 0; i < heartsCount; i++) {
            // Use setTimeout to stagger the appearance of hearts.
            setTimeout(() => {
                const heart = document.createElement('span'); // Create a new span element for each heart.
                heart.classList.add('heart'); // Add class for CSS styling and animation.
                heart.innerHTML = '❤️'; // The actual heart emoji.

                // Randomize various properties for each heart for a natural look.
                heart.style.left = `${Math.random() * 100}vw`; // Random horizontal starting position.
                heart.style.animationDuration = `${Math.random() * 8 + 6}s`; // Random animation duration (6-14 seconds).
                heart.style.animationDelay = `${Math.random() * 5}s`; // Random delay before animation starts.
                heart.style.fontSize = `${Math.random() * 1.5 + 1.5}em`; // Random font size (1.5em to 3em).
                heart.style.opacity = `${Math.random() * 0.5 + 0.5}`; // Random initial opacity (0.5 to 1).

                document.body.appendChild(heart); // Append the heart to the body.

                // Event listener to remove the heart from the DOM once its animation completes.
                heart.addEventListener('animationend', () => {
                    heart.remove(); // Clean up the heart element.
                });
            }, i * 50); // Stagger each heart creation by 50ms.
        }
    }

    // Uncomment to generate hearts when the page loads, or call after 'Yes' button click.
    //generateFloatingHearts();
});