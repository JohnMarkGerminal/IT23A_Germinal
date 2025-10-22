
// JavaScript to change background color when button is clicked
const button = document.getElementById('colorButton');
const colors = ['#172973', '#556AC2', '#624391', '#2D1273', '#000000']; // balanced dark-light tones
let index = 0;

button.addEventListener('click', () => {
  document.body.style.backgroundColor = colors[index];
  index = (index + 1) % colors.length; // loops back to first color
});

