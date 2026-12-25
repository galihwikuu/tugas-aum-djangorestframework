
document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.getElementById("admin-loading-overlay");

    if (!overlay) return;

    const forms = document.querySelectorAll(
        "#content form"
    );

    forms.forEach(function (form) {
        form.addEventListener("submit", function (event) {
            // Jangan tampilkan loading jika validasi HTML gagal
            if (!form.checkValidity()) return;

            // Cegah loading muncul jika form sudah dikirim
            if (form.dataset.submitting === "true") {
                event.preventDefault();
                return;
            }

            form.dataset.submitting = "true";

            overlay.classList.add("active");

            // Nonaktifkan tombol submit untuk mencegah klik berulang
            const buttons = form.querySelectorAll(
                'input[type="submit"], button[type="submit"]'
            );

            buttons.forEach(function (button) {
                button.classList.add("admin-saving");
            });
        });
    });
});
