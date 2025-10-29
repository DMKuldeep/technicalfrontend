const bundleBoxes = document.querySelectorAll('.bundle-box');

bundleBoxes.forEach((box) => {
  box.addEventListener('click', () => {
    bundleBoxes.forEach(b => b.classList.remove('active'));
    box.classList.add('active');
    box.querySelector('input[type="radio"]').checked = true;
  });
});
