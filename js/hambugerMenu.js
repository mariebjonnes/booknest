const hamburgerMenu = document.querySelector('.hambuger-menu')
const navbar = document.querySelector('.navbar')

hamburgerMenu.addEventListener('click', () => {
    navbar.classList.toggle('open')
})
