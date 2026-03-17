const loginBtn = document.querySelector(
    '.log-in-btn'
) as HTMLButtonElement | null
const loginModal = document.getElementById('login-modal') as HTMLElement | null
const closeBtn = document.getElementById(
    'close-login'
) as HTMLButtonElement | null
const loginForm = document.getElementById(
    'login-form'
) as HTMLFormElement | null
const messageEl = document.getElementById('message') as HTMLElement | null
const errorEl = document.getElementById('error') as HTMLElement | null
const submitButton = document.querySelector(
    '#login-form button[type="submit"]'
) as HTMLButtonElement | null
loginBtn?.addEventListener('click', () => {
    loginModal?.classList.remove('hidden')
})
closeBtn?.addEventListener('click', () => {
    loginModal?.classList.add('hidden')
})
loginForm?.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (!errorEl || !submitButton) return
    const username = (document.getElementById('username') as HTMLInputElement)
        .value
    const password = (document.getElementById('password') as HTMLInputElement)
        .value
    errorEl.textContent = ''
    setloading(true)
    try {
        const loginRes = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ username, password })
        })
        const data = await loginRes.json()
        if (!loginRes.ok) {
            errorEl.textContent = data.message || 'Login failed'
            return
        }
        sessionStorage.setItem('username', username)
        window.location.href = '/welcome' // din befintliga welcome-route
    } catch {
        errorEl.textContent = 'An error occurred while logging in'
    } finally {
        setloading(false)
    }
})
function setloading(isLoading: boolean) {
    if (!submitButton) return
    submitButton.disabled = isLoading
    submitButton.textContent = isLoading ? 'Logging in...' : 'Login'
}
