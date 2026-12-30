// =====================================
// SELECT ALL PROJECT BUTTONS
// =====================================

const projectButtons = document.querySelectorAll("[data-detail]");


// =====================================
// PROJECT POPUP FUNCTIONALITY
// =====================================

projectButtons.forEach((button) => {

    // Get the corresponding popup ID

    const projectID = button.dataset.detail;


    // Find the corresponding dialog

    const dialog = document.getElementById(projectID);


    // Skip if the dialog does not exist

    if (!dialog) {
        return;
    }


    // =====================================
    // OPEN PROJECT POPUP
    // =====================================

    button.addEventListener("click", () => {

        dialog.showModal();

        // Reset popup scroll position

        dialog.scrollTop = 0;

    });


    // =====================================
    // CLOSE POPUP WHEN CLICKING OUTSIDE
    // =====================================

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