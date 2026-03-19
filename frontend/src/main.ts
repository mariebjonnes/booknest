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

const signUpBtn = document.querySelector(
    '.sign-up-btn'
) as HTMLButtonElement | null

const signUpModal = document.getElementById(
    'sign-up-modal'
) as HTMLElement | null

const closeSignUpBtn = document.getElementById(
    'close-sign-up'
) as HTMLButtonElement | null

const signUpForm = document.getElementById(
    'sign-up-form'
) as HTMLFormElement | null

const signUpErrorEl = document.getElementById(
    'signup-error'
) as HTMLElement | null

// Öppnar min signup-modal
signUpBtn?.addEventListener('click', () => {
    signUpModal?.classList.remove('hidden')
})

// Stänger min signup-modal
closeSignUpBtn?.addEventListener('click', () => {
    signUpModal?.classList.add('hidden')
})

signUpForm?.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (!signUpErrorEl) return
    const username = (
        document.getElementById('signup-username') as HTMLInputElement
    ).value
    const email = (document.getElementById('signup-email') as HTMLInputElement)
        .value
    const password = (
        document.getElementById('signup-password') as HTMLInputElement
    ).value
    signUpErrorEl.textContent = ''

    try {
        const signUp = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        })
        const data = await signUp.json()

        if (!signUp.ok) {
            signUpErrorEl.textContent = data.message || 'Signup failed'
            return
        }

        // Om registrering lyckas:

        signUpModal?.classList.add('hidden')
        messageEl!.textContent = 'Registration successful! Please log in.'
    } catch {
        signUpErrorEl.textContent = 'An error occurred during registration'
    }
})

// Inte klar men snart klar. In progress.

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
        window.location.href = '/welcome'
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
