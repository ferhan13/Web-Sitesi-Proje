
  const menuBar = document.querySelector('#menu_bar');
  const navlinks = document.querySelector('.nav_links');

  // Menü ilk başta yukarıda saklı
  navlinks.style.top = '-450px';

  menuBar.onclick = function () {
    if (navlinks.style.top === '-450px') {
      navlinks.style.top = '50px';
    } else {
      navlinks.style.top = '-450px';
    }
  }


 

