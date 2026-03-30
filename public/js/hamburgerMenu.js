//Hämtar hamburger-meny ikonen från HTML
const hamburgerMenu = document.querySelector('.hamburger-menu')
//Hitta containern med meny länkarna
const navContainer = document.querySelector('.nav-container')

//När man klickar på hamburger ikonen ska meny länkarna visas på mindre skärmar
hamburgerMenu.addEventListener('click', () => {
    navContainer.classList.toggle('open')
})
