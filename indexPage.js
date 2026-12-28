// Find all project buttons
const projectButtons = document.querySelectorAll("[data-detail]");


// Loop through every project button
projectButtons.forEach((button) => {

    // Get the corresponding project popup
    const dialog = document.getElementById(
        button.dataset.detail
    );


    // Open the popup when clicking the project
    button.addEventListener("click", () => {

        dialog.showModal();

    });


    // Close the popup when clicking outside
    dialog.addEventListener("click", (event) => {

        const rect = dialog.getBoundingClientRect();

        const outsideLeft = event.clientX < rect.left;

        const outsideRight = event.clientX > rect.right;

        const outsideTop = event.clientY < rect.top;

        const outsideBottom = event.clientY > rect.bottom;


        if (
            outsideLeft ||
            outsideRight ||
            outsideTop ||
            outsideBottom
        ) {
            dialog.close();
        }

    });

});