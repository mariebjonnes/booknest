;(function () {
    const loggedIn = Boolean(localStorage.getItem('userId'))

    document.querySelectorAll('[data-contact-nav="guest"]').forEach((el) => {
        el.hidden = loggedIn
    })
    document.querySelectorAll('[data-contact-nav="auth"]').forEach((el) => {
        el.hidden = !loggedIn
    })

    const activeNavRoot = document.querySelector(
        loggedIn ? '[data-contact-nav="auth"]' : '[data-contact-nav="guest"]'
    )
    if (activeNavRoot) {
        const hamburger = activeNavRoot.querySelector('.hamburger-menu')
        const navContainer = activeNavRoot.querySelector('.nav-container')
        hamburger?.addEventListener('click', () => {
            navContainer?.classList.toggle('open')
        })
    }

    if (loggedIn) {
        document.querySelectorAll('.sign-out-btn').forEach((btn) => {
            btn.addEventListener('click', async () => {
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
        })
    }

    const form = document.getElementById('contact-form')
    const statusEl = document.getElementById('contact-form-status')
    form?.addEventListener('submit', (e) => {
        e.preventDefault()
        if (statusEl) {
            statusEl.textContent =
                'Thanks — we have received your message. (Demo: no email sent yet.)'
        }
        form.reset()
    })
})()
