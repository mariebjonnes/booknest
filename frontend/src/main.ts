const loginBtns = document.querySelectorAll(
    '.log-in-btn, [data-open-modal="login"]'
)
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

const signUpBtns = document.querySelectorAll(
    '.sign-up-btn, [data-open-modal="signup"]'
)

const signUpModal = document.getElementById(
    'signup-modal'
) as HTMLElement | null

const closeSignUpBtn = document.getElementById(
    'close-signup'
) as HTMLButtonElement | null

const signUpForm = document.getElementById(
    'signup-form'
) as HTMLFormElement | null

const signUpErrorEl = document.getElementById(
    'signup-error'
) as HTMLElement | null
const signUpSuccessEl = document.getElementById(
    'signup-success'
) as HTMLElement | null

// Öppnar signup-modal (alla knappar — desktop har egna knappar i .nav-icons)
signUpBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault()
        signUpModal?.classList.remove('hidden')
    })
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

        // Om registrering lyckas: visa meddelande i signup-modalen
        signUpForm?.reset()
        if (signUpSuccessEl) {
            signUpSuccessEl.textContent = 'Registration successful! Please log in.'
            signUpSuccessEl.hidden = false
        }
    } catch {
        signUpErrorEl.textContent = 'An error occurred during registration'
    }
})

// Inte klar men snart klar. In progress.

loginBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault()
        loginModal?.classList.remove('hidden')
    })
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
        if (data.userId != null) {
            localStorage.setItem('userId', String(data.userId))
        }
        sessionStorage.setItem('username', username)
        window.location.href = '/home'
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
