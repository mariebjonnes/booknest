//Läs bok-id från URL/adressen. Exempel: /review/3
const bookIdFromPath = window.location.pathname.split('/review/')[1]?.trim()
const bookIdFromQuery = new URLSearchParams(window.location.search).get('id')
//Använda path först, om det inte finns så använder vi query
const bookId = bookIdFromPath || bookIdFromQuery

// Håller koll på om vi redigerar en recension
let editingReviewId = null
const loggedInUserId = localStorage.getItem('userId')

//Visa rätt navbar beroende på inloggningsstatus
document.querySelectorAll('[data-review-nav="guest"]').forEach(el => {
    el.hidden = !!loggedInUserId
})
document.querySelectorAll('[data-review-nav="auth"]').forEach(el => {
    el.hidden = !loggedInUserId
})

const activeReviewNav = document.querySelector(
    loggedInUserId ? '[data-review-nav="auth"]' : '[data-review-nav="guest"]'
)
if (activeReviewNav) {
    const hamburger = activeReviewNav.querySelector('.hamburger-menu')
    const navContainer = activeReviewNav.querySelector('.nav-container')
    hamburger?.addEventListener('click', () => {
        navContainer?.classList.toggle('open')
    })
}

if (loggedInUserId) {
    document.querySelectorAll('.sign-out-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const logout = await fetch('/logout', { method: 'POST', credentials: 'include' })
            if (logout.ok) {
                localStorage.removeItem('userId')
                sessionStorage.removeItem('username')
                window.location.href = '/'
            }
        })
    })
}

//Hämtar bokens detaljer från MySQL
async function loadBook() {
    //Om det inte är bok-ID i url så visas ett "Hjälpmeddelande"
    if (!bookId) {
        document.getElementById('book-title').textContent = 'Ange bok-ID i URL:en'
        document.getElementById('book-description').textContent = 'Gå till http://localhost:3000/review/1'
        return
    }
    try {
        //Anropa MySQL-API:t
        const res = await fetch(`/api/books/${bookId}`)
        const book = await res.json()

        if (book.error) {
            document.getElementById('book-title').textContent = 'Boken hittades inte'
            return
        }

        //Visa bokens titel
        document.getElementById('book-title').textContent = book.title

        //Visa omslagsbild från covers-mappen
        const imgEl = document.getElementById('book-cover-img')
        imgEl.alt = book.title
        const coverUrl = getCoverUrl(book.title)
        if (coverUrl) {
            imgEl.src = coverUrl
        } else {
            imgEl.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"><rect fill="%23eee" width="200" height="300"/><text fill="%23999" x="100" y="150" text-anchor="middle" font-family="sans-serif" font-size="14">Ingen omslag</text></svg>'
        }

        //Visa författare (komma-separerad sträng från MySQL JOIN)
        if (book.authors) {
            document.getElementById('book-author').textContent = book.authors
        }

        //Visa genrer
        if (book.genres) {
            const subjectsElem = document.getElementById('book-subjects')
            if (subjectsElem) subjectsElem.textContent = book.genres
        }

        //Favorit-knapp visas bara om man är inloggad
        if (loggedInUserId) {
            const heartBtn = document.createElement('button')
            heartBtn.classList.add('favorite-btn')
            heartBtn.innerHTML = '<i class="bi bi-heart"></i>'

            //Hämtar användarens favoriter från MySQL
            const favRes = await fetch(`/api/favorites/${loggedInUserId}`)
            const favorites = await favRes.json()
            //Jämför med MySQL book_id (heltal)
            const isFav = favorites.some(f => f.book_id === parseInt(bookId))
            if (isFav) heartBtn.innerHTML = '<i class="bi bi-heart-fill"></i>'

            heartBtn.addEventListener('click', async () => {
                if (heartBtn.querySelector('.bi-heart-fill')) {
                    //Ta bort favorit via body (MySQL)
                    await fetch('/api/favorites', {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            user_id: parseInt(loggedInUserId),
                            book_id: parseInt(bookId)
                        })
                    })
                    heartBtn.innerHTML = '<i class="bi bi-heart"></i>'
                } else {
                    //Lägg till favorit (MySQL)
                    await fetch('/api/favorites', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            user_id: parseInt(loggedInUserId),
                            book_id: parseInt(bookId)
                        })
                    })
                    heartBtn.innerHTML = '<i class="bi bi-heart-fill"></i>'
                }
            })
            document.querySelector('.book-cover').appendChild(heartBtn)
        }
    } catch (error) {
        console.error('Error loading book:', error)
        document.getElementById('book-title').textContent = 'Error loading book'
    }
}

//Hämtar alla recensioner för boken (MongoDB)
async function loadReviews() {
    try {
        const res = await fetch(`/books/${bookId}/reviews`)
        const reviews = await res.json()
        const list = document.getElementById('reviews-list')
        list.innerHTML = ''

        reviews.forEach(review => {
            const div = document.createElement('div')
            div.classList.add('review-card')
            const actionsHtml = loggedInUserId ? `
                    <span class="review-actions">
                        <button class="edit-review-btn" title="Redigera"><i class="bi bi-pencil"></i></button>
                        <button class="delete-review-btn" title="Ta bort"><i class="bi bi-trash"></i></button>
                    </span>` : ''

            div.innerHTML = `
                <div class="review-header">
                    <strong>${review.userName}</strong>
                    <span class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                    ${actionsHtml}
                </div>
                <p>${review.reviewText}</p>
                <small>${new Date(review.createdAt).toLocaleDateString()}</small>
            `
            list.appendChild(div)

            if (loggedInUserId) {
                //Redigera-knapp: fyll i formuläret med befintlig data
                div.querySelector('.edit-review-btn').addEventListener('click', () => {
                    editingReviewId = review.reviewId
                    const form = document.getElementById('review-form')
                    form.userName.value = review.userName
                    form.reviewText.value = review.reviewText
                    selectedRating = review.rating
                    document.getElementById('rating-value').value = selectedRating
                    document.querySelectorAll('.star').forEach(s => {
                        s.classList.toggle('active', parseInt(s.dataset.value) <= selectedRating)
                    })
                    const submitBtn = form.querySelector('button[type="submit"]')
                    if (submitBtn) submitBtn.textContent = 'Uppdatera recension'
                })

                //Ta bort-knapp
                div.querySelector('.delete-review-btn').addEventListener('click', async () => {
                    await fetch(`/books/${bookId}/review/${review.reviewId}`, { method: 'DELETE' })
                    loadReviews()
                })
            }
        })
    } catch (error) {
        console.error('Error loading reviews:', error)
    }
}

//Göm formuläret om man inte är inloggad
const reviewForm = document.getElementById('review-form')
if (!loggedInUserId) {
    reviewForm.style.display = 'none'
    const msg = document.createElement('p')
    msg.classList.add('login-prompt')
    msg.textContent = 'Vänligen logga in för att skriva en recension'
    reviewForm.parentNode.insertBefore(msg, reviewForm)
}

//Betygsval med stjärnor
let selectedRating = 0
document.querySelectorAll('.star').forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.value)
        document.getElementById('rating-value').value = selectedRating

        document.querySelectorAll('.star').forEach(s => {
            const value = parseInt(s.dataset.value)
            s.classList.toggle('active', value <= selectedRating)
        })
    })
})

//Skicka ny recension eller uppdatera befintlig
document.getElementById('review-form').addEventListener('submit', async (e) => {
    e.preventDefault()

    const form = e.target

    if (editingReviewId) {
        //PUT — uppdatera befintlig recension
        try {
            await fetch(`/books/${bookId}/review/${editingReviewId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    rating: selectedRating,
                    reviewText: form.reviewText.value
                })
            })
            editingReviewId = null
            form.reset()
            selectedRating = 0
            document.querySelectorAll('.star').forEach(s => s.classList.remove('active'))
            const submitBtn = form.querySelector('button[type="submit"]')
            if (submitBtn) submitBtn.textContent = 'Skicka recension'
            loadReviews()
        } catch (error) {
            console.error('Error updating review:', error)
        }
    } else {
        //POST — skapa ny recension
        const data = {
            userName: form.userName.value,
            rating: selectedRating,
            reviewText: form.reviewText.value,
            bookId: bookId,
            reviewId: crypto.randomUUID()
        }
        try {
            await fetch(`/books/${bookId}/review`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            form.reset()
            selectedRating = 0
            document.querySelectorAll('.star').forEach(s => s.classList.remove('active'))
            loadReviews()
        } catch (error) {
            console.error('Error adding review:', error)
        }
    }
})

async function init() {
    const loadingEl = document.getElementById('loading-screen')
    try {
        if (bookId) {
            await Promise.all([loadBook(), loadReviews()])
        } else {
            await loadBook()
        }
    } finally {
        loadingEl.classList.add('hidden')
        setTimeout(() => loadingEl.remove(), 300)
    }
}
init()
