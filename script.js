// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function() {
    
    // Select the form element
    const bookingForm = document.getElementById("bookingForm");

    // Add an event listener for the 'submit' event
    bookingForm.addEventListener("submit", function(event) {
        
        // Prevent the form from actually submitting to a server (since we don't have one)
        event.preventDefault();

        // Get values from the form inputs
        const name = document.getElementById("name").value;
        const date = document.getElementById("date").value;
        const guests = document.getElementById("guests").value;

        // Simple validation check
        if(name && date) {
            // Show a success message (In a real app, you would send this to a backend)
            alert(`Thank you, ${name}! \nYour table for ${guests} people on ${date} has been successfully booked.`);
            
            // Reset the form
            bookingForm.reset();
        } else {
            alert("Please fill in all details.");
        }
    });
});