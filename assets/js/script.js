/* ============================
   1. PROJECTS TOGGLE
   ============================ */

const moreProjects = document.getElementById('more-projects');
const moreButton = document.querySelector('.projects__more-button');

if (moreProjects && moreButton) {
  moreButton.addEventListener('click', () => {
    const wasOpen = !moreProjects.hidden;

    moreProjects.hidden = wasOpen;
    moreButton.textContent = wasOpen
      ? 'View all projects'
      : 'Show less';

    moreButton.setAttribute('aria-expanded', String(!wasOpen));

    if (wasOpen) {
      moreButton.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  });
}



/* ============================
   2. RESUME PDF PREVIEW
   ============================ */

if (typeof pdfjsLib !== 'undefined') {

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  async function displayResume() {
    const canvas = document.getElementById('resume-pdf-preview');

    if (!canvas) return;

    const pdf = await pdfjsLib.getDocument(
      'CV-Nikita-KUZNETSOV.pdf'
    ).promise;

    const page = await pdf.getPage(1);

    const context = canvas.getContext('2d');

    // Rendu haute résolution
    const scale = 4;
    const viewport = page.getViewport({ scale });

    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    canvas.style.width = '100%';
    canvas.style.height = '100%';

    await page.render({
      canvasContext: context,
      viewport: viewport
    }).promise;
  }

  displayResume().catch(error => {
    console.error('Impossible de charger le CV :', error);
  });

} else {
  console.error('PDF.js n’a pas été chargé correctement.');
}
