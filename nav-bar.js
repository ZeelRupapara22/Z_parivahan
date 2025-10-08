const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMobileMenu() {
  hamburger.classList.toggle('active');
  const isOpen = hamburger.classList.contains('active');
  mobileMenu.style.display = isOpen ? 'flex' : 'none';
}

const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.style.display = 'none';
  });
});

//Drop down
function toggleSubmenu(button) {
  const parent = button.parentElement;
  const submenu = button.nextElementSibling;

  if (submenu.style.display === "flex") {
    submenu.style.display = "none";
    parent.classList.remove("open");
  } else {
    submenu.style.display = "flex";
    parent.classList.add("open");
  }
}
