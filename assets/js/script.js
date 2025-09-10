// Sidebar function

function openNav() {
  document.getElementById('mySidenav').style.width = '250px';
}

function closeNav() {
  document.getElementById('mySidenav').style.width = '0';
}

// Open and close window function for portfolio site

const details = document.querySelector('.details');
const blur = document.querySelector('.blur');
const openCali = document.querySelector('.california');
const openShop = document.querySelector('.design-shop');
const shopDetails = document.querySelector('.detailsShop');
const closeDetails = document.querySelector('.close-details');
const closeShop = document.querySelector('.close-shop');
const openCss = document.querySelector('.css-portfolio');
const cssDetails = document.querySelector('.details-css');
const closeCss = document.querySelector('.close-css');
const openMowee = document.querySelector('.mowee');
const moweeDetails = document.querySelector('.details-mowee');
const closeMowee = document.querySelector('.close-mowee');
const openHeadphone = document.querySelector('.headphone');
const headphoneDetails = document.querySelector('.details-headphone');
const closeHeadphone = document.querySelector('.close-headphone');

openCali.addEventListener('click', function () {
  //   console.log('button test');
  details.classList.remove('hidden');
  blur.classList.remove('hidden');
});

openShop.addEventListener('click', function () {
  shopDetails.classList.remove('hidden');
  blur.classList.remove('hidden');
});

openCss.addEventListener('click', function () {
  cssDetails.classList.remove('hidden');
  blur.classList.remove('hidden');
});

openMowee.addEventListener('click', function () {
  moweeDetails.classList.remove('hidden');
  blur.classList.remove('hidden');
});

openHeadphone.addEventListener('click', function () {
  headphoneDetails.classList.remove('hidden');
  blur.classList.remove('hidden');
});

closeDetails.addEventListener('click', function () {
  // console.log('closing test');
  details.classList.add('hidden');
  blur.classList.add('hidden');
});

closeShop.addEventListener('click', function () {
  shopDetails.classList.add('hidden');
  blur.classList.add('hidden');
});

closeCss.addEventListener('click', function () {
  // console.log('closing test');
  cssDetails.classList.add('hidden');
  blur.classList.add('hidden');
});

closeMowee.addEventListener('click', function () {
  // console.log('closing test');
  moweeDetails.classList.add('hidden');
  blur.classList.add('hidden');
});

closeHeadphone.addEventListener('click', function () {
  headphoneDetails.classList.add('hidden');
  blur.classList.add('hidden');
});
