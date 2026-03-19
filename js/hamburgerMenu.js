const hamburgerMenu = document.querySelector('.hamburger-menu')
const navContainer = document.querySelector('.nav-container')

hamburgerMenu.addEventListener('click', () => {
    navContainer.classList.toggle('open')
})
