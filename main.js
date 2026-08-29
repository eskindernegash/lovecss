const buttonEl = document.getElementById('without');
const links = document.querySelector('Link');

buttonEl.addEventListener('click', toggleCSS);

function toggleCSS() {
  if (links.getAttribute('href') == 'mystyle.css') {
    links.setAttribute('href', 'without.css')
    buttonEl.innerText = 'With CSS'
  } else {
    links.setAttribute('href', 'mystyle.css')
    buttonEl.innerText = 'Without CSS'
  }

}
