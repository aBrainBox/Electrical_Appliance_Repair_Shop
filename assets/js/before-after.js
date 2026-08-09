/* ==========================================================================
   VoltCraft - Interactive Before & After Image Slider JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const sliders = document.querySelectorAll('.ba-container');

  sliders.forEach(slider => {
    const afterImg = slider.querySelector('.ba-after');
    const handle = slider.querySelector('.ba-handle');
    let isDragging = false;

    if (!afterImg || !handle) return;

    function moveSlider(x) {
      const rect = slider.getBoundingClientRect();
      let posX = x - rect.left;
      
      if (posX < 0) posX = 0;
      if (posX > rect.width) posX = rect.width;
      
      const percentage = (posX / rect.width) * 100;
      afterImg.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
      handle.style.left = `${percentage}%`;
    }

    handle.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    // Touch events for mobile responsiveness
    handle.addEventListener('touchstart', () => { isDragging = true; });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    });
  });
});
