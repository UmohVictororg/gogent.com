// =============================================
// SIDEBAR TOGGLE (Mobile)
// =============================================
const sidebarToggle  = document.getElementById('sidebarToggle');
const sidebar        = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

sidebarToggle.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});

sidebarOverlay.addEventListener('click', closeSidebar);

// Close sidebar on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 992) closeSidebar();
});

// =============================================
// SAVE PROPERTY TOGGLE
// =============================================
document.querySelectorAll('.prop-save-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    this.classList.toggle('saved');
    const icon = this.querySelector('i');
    if (this.classList.contains('saved')) {
      icon.className = 'bi bi-heart-fill';
    } else {
      icon.className = 'bi bi-heart';
    }
  });
});