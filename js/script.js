
// Open intro modal with jQuery
$("#openIntro").click(function () {
    $("#introModal").modal("show");
});

// Enable Bootstrap tooltips
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
});