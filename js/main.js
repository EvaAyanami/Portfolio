const root = document.documentElement;
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const submenu = document.getElementById('submenu');
const btnProjets = document.getElementById('btnProjets');
const themeBtn = document.getElementById('themeBtn');

// Menu

btnProjets.addEventListener('click', () => {
  submenu.hidden = !submenu.hidden;
  btnProjets.setAttribute('aria-expanded', String(!submenu.hidden));
});

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

// Mode sombre

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0e1117' : '#f5f7fa';
}

setTheme(root.dataset.theme);

themeBtn.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
});

// CV de la page Profil : sans lecteur PDF intégré (la plupart des mobiles Android),
// on cache le cadre et on propose d'ouvrir le fichier

const cvFrame = document.getElementById('cvFrame');

if (cvFrame && navigator.pdfViewerEnabled === false) {
  cvFrame.hidden = true;
  document.getElementById('cvOpen').hidden = false;
}
