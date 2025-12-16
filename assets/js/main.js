
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".row-container").forEach(box => {
    const row = box.querySelector(".row");
    const left = box.querySelector(".arrow.left");
    const right = box.querySelector(".arrow.right");

    if (!row || !left || !right) return;

    const update = () => {
      const overflow = row.scrollWidth > row.clientWidth + 5;
      left.classList.toggle("hidden", !overflow);
      right.classList.toggle("hidden", !overflow);
    };

    left.onclick = () => row.scrollBy({ left: -600, behavior: "smooth" });
    right.onclick = () => row.scrollBy({ left: 600, behavior: "smooth" });

    window.addEventListener("resize", update);
    update();
  });

});
