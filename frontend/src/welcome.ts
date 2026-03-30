const logoutBtn = document.getElementById('sign-out-btn')

logoutBtn?.addEventListener('click', async () => {
    const logout = await fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    })
    if (logout.ok) {
        localStorage.removeItem('userId')
        sessionStorage.removeItem('username')
        window.location.href = '/'
    }
})
