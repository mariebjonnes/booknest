const logoutBtn = document.getElementById('sign-out-btn') as HTMLButtonElement
const username = sessionStorage.getItem('username')
const heading = document.getElementById('welcome-heading') as HTMLElement

logoutBtn.addEventListener('click', async () => {
    const logout = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    })
    if (logout.ok) {
        window.location.href = '/'
    }
})
