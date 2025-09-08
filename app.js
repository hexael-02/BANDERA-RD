document.addEventListener('DOMContentLoaded', () => {
    const quadrants = document.querySelectorAll('.quadrant');
    const cross = document.querySelector('.cross');
    const coatOverlays = document.querySelectorAll('.coat-overlay');
    const infoBox = document.getElementById('infoBox');

    // Función para mostrar información
    function showInfo(event) {
        const info = event.target.dataset.info;
        if (info) {
            infoBox.textContent = info;
            infoBox.classList.add('visible');
        }
    }

    // Función para ocultar información
    function hideInfo() {
        infoBox.classList.remove('visible');
    }

    // Event listeners para los cuadrantes
    quadrants.forEach(quadrant => {
        quadrant.addEventListener('mouseenter', showInfo);
        quadrant.addEventListener('mouseleave', hideInfo);
    });

    // Event listeners para la cruz
    cross.addEventListener('mouseenter', showInfo); // Reutiliza showInfo, ya que el dataset se puede poner en el HTML
    cross.addEventListener('mouseleave', hideInfo);

    // Event listeners para los overlays del escudo
    coatOverlays.forEach(overlay => {
        overlay.addEventListener('mouseenter', showInfo);
        overlay.addEventListener('mouseleave', hideInfo);
    });
});