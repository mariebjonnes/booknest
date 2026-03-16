const logoutBtn = document.getElementById('logout-btn') as HTMLButtonElement
const username = sessionStorage.getItem('username')
const heading = document.getElementById('welcome-heading') as HTMLElement

heading.textContent = `Welcome, ${username}!`

logoutBtn.addEventListener('click', async () => {
    const logout = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    })
    if (logout.ok) {
        window.location.href = '/'
    }
})
