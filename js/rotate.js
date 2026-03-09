// Rotate all images in .child1 containers randomly
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('.child1 img');
  images.forEach(img => {
    const rotation = Math.floor(Math.random() * 359);
    img.style.transform = `rotate(${rotation}deg)`;
  });
});
