document.addEventListener("DOMContentLoaded", function() {
  const ticketForm = document.getElementById("ticketForm");

  ticketForm.addEventListener("submit", function(e) {
    e.preventDefault();

    // نمایش پیام پرداخت
    alert("✅ Your ticket purchase was successful!");

    // انتقال به صفحه اصلی (در صورت نیاز)
    window.location.href = "index.html";
  });
});
