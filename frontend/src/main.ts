const loginForm = document.getElementById('login-form') as HTMLFormElement
const messageEl = document.getElementById('message') as HTMLElement
const errorEl = document.getElementById('error') as HTMLElement
const submitButton = document.querySelector(
    'button[type="submit"]'
) as HTMLButtonElement

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault()

    const username = (document.getElementById('username') as HTMLInputElement)
        .value
    const password = (document.getElementById('password') as HTMLInputElement)
        .value

    errorEl.textContent = ''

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
        window.location.href = '/welcome'
    } catch {
        errorEl.textContent = 'An error occurred while logging in'
    } finally {
        setloading(false)
    }
})

function setloading(isLoading: boolean) {
    submitButton.disabled = isLoading
    submitButton.textContent = isLoading ? 'Logging in...' : 'Login'
}
