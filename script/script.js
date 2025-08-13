const toggleBtn = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  toggleBtn.addEventListener("click", () => {
    const isShown = menu.classList.toggle("show");
    toggleBtn.innerHTML = isShown
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
    toggleBtn.setAttribute("aria-expanded", isShown);
  });

  // Dropdown toggle on mobile
  document.querySelectorAll('.dropdown > a').forEach(item => {
    item.addEventListener('click', e => {
      // Only toggle if mobile menu is open
      if(window.innerWidth <= 768){
        e.preventDefault(); // prevent link
        item.parentElement.classList.toggle('open');
      }
    });
  });
  document.querySelectorAll('.dropdown > a').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const dropdown = btn.parentElement;
    dropdown.classList.toggle('open');
  });
});
document.querySelectorAll('.dropdown > a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // Prevent default anchor behavior
    const dropdown = this.parentElement;

    // Toggle open class
    dropdown.classList.toggle('open');
  });
});
