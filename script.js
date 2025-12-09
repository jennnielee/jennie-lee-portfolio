// OPEN ASSIGNMENT PAGES
function openAssignment(num) {
    // hide all assignment pages first
    document.querySelectorAll(".assignment-page").forEach(page => {
        page.classList.add("hidden");
    });

    // scroll to that section
    document.getElementById(`assignment${num}`).classList.remove("hidden");
    window.location.hash = `assignment${num}`;
}



// PROCESS EXPAND BOXES
function toggleProcess(num) {
    const box = document.getElementById(`process${num}`);

    if (box.classList.contains("hidden")) {
        box.classList.remove("hidden");
    } else {
        box.classList.add("hidden");
    }
}
