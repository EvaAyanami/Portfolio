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

// CV et lettre : affiche les boutons si le PDF est en ligne

document.querySelectorAll('[data-pdf]').forEach(async doc => {
  try {
    const response = await fetch(doc.dataset.pdf, {method:'HEAD'});
    if (!response.ok) return;
    doc.querySelector('.doc-actions').hidden = false;
    doc.querySelector('.doc-wait').hidden = true;
  } catch (e) {}
});

// CV affiché dans la page Profil (le PDF n'est chargé qu'à l'ouverture)

const cvBtn = document.getElementById('cvBtn');

if (cvBtn) {
  const viewer = document.getElementById('cvViewer');
  const frame = viewer.querySelector('iframe');

  const toggleCv = open => {
    if (open && !frame.src) frame.src = frame.dataset.src;
    viewer.hidden = !open;
    cvBtn.setAttribute('aria-expanded', String(open));
    cvBtn.textContent = open ? 'Masquer le CV' : 'Afficher le CV';
    if (open) viewer.scrollIntoView();
  };

  // Sans lecteur PDF intégré (la plupart des mobiles Android), le bouton ouvre le fichier
  const canEmbed = navigator.pdfViewerEnabled !== false;

  cvBtn.addEventListener('click', () => {
    if (canEmbed) toggleCv(viewer.hidden);
    else location.href = 'docs/cv.pdf';
  });

  if (canEmbed && location.hash === '#cv') toggleCv(true);
}
