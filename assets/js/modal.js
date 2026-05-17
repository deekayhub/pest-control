document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("inspection-modal");
  const backdrop = overlay.querySelector(".modal-backdrop");
  const closeBtn = overlay.querySelector(".modal-close");
  const openBtns = document.querySelectorAll("[data-open-modal]");

  function open() {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  openBtns.forEach(function (btn) {
    btn.addEventListener("click", open);
  });

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });
});
