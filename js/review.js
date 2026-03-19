// Plockar ut Bok id från Url (antingen /review/1342 eller ?id=1342)
const bookIdFromPath = window.location.pathname.split('/review/')[1]?.trim()
const bookIdFromQuery = new URLSearchParams(window.location.search).get('id')
const bookId = bookIdFromPath || bookIdFromQuery

// Hämtar bokdata från vår backend (som i sin tur hämtar från Gutendex)
async function loadBook() {
    if (!bookId) {
        document.getElementById('book-title').textContent = 'Ange bok-ID i URL:en'
        document.getElementById('book-description').textContent = 'Starta servern (npm run dev) och gå till http://localhost:3000/review/1342'
        return
    }
    try {
        const res = await fetch(`/api/books/${bookId}`)
        const book = await res.json()

        if (book.error) {
            document.getElementById('book-title').textContent = 'Boken hittades inte'
            return
        }

    document.getElementById('book-title').textContent = book.title

    // Omslagsbild - hämtas via vår backend som proxar från flera källor
    const imgEl = document.getElementById('book-cover-img')
    imgEl.src = `/api/books/${bookId}/cover`
    imgEl.onerror = () => {
        imgEl.onerror = null
        imgEl.alt = 'No book cover available'
        imgEl.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"><rect fill="%23eee" width="200" height="300"/><text fill="%23999" x="100" y="150" text-anchor="middle" font-family="sans-serif" font-size="14">Ingen omslag</text></svg>'
    }

    if (book.authors && book.authors[0]) {
        document.getElementById('book-author').textContent = book.authors[0].name
    }

    // description är normaliserad av backend (hanterar både sträng och objekt)
    if (book.description) {
        document.getElementById('book-description').textContent = book.description
    }

    if(book.subjects && book.subjects.length > 0) {
        const subjectsText = book.subjects.slice(0, 5).join(', ')
        const subjectsElem = document.getElementById('book-subjects')
        if (subjectsElem) subjectsElem.textContent = subjectsText
    }
} catch (error) {
    console.error('Error loading book:', error)
    document.getElementById('book-title').textContent = 'Error loading book'
}
}

//Hämtar reviews från min Backend
async function loadReviews(){
    try {
    const res = await fetch(`/books/${bookId}/reviews`)
    const reviews = await res.json()
    const list = document.getElementById('reviews-list')
    list.innerHTML = ''

    reviews.forEach(review => {
        const div = document.createElement('div')
        div.classList.add('review-card')
    div.innerHTML = `
    <div class="review-header">
    <strong>${review.userName}</strong>
    <span class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
    </div>
    <p>${review.reviewText}</p>
    <small>${new Date(review.createdAt).toLocaleDateString()}</small>
    `
    list.appendChild(div)
    })
    } catch (error) {
        console.error('Error loading reviews:', error)
    }
}

//Stjärnrating så användaren kan välja betyg
let selectedRating = 0

document.querySelectorAll('.star').forEach(star =>{
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.value)
        document.getElementById('rating-value').value = selectedRating

        document.querySelectorAll('.star').forEach(s => {
            const value = parseInt(s.dataset.value)
            s.classList.toggle('active', value <= selectedRating)
        })
    })
})

//Skicka review när användaren har fyllt i formuläret

document.getElementById('review-form').addEventListener('submit', async (e)=>{
    e.preventDefault()

    const form = e.target
    const data = {
        userName: form.userName.value,
        rating: selectedRating,
        reviewText: form.reviewText.value,
        bookId: bookId,
        reviewId: crypto.randomUUID()
    }
    try  {
        await fetch(`/books/${bookId}/review`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        })

        form.reset()
        selectedRating = 0
        document.querySelectorAll('.star').forEach(s => s.classList.remove('active'))
        loadReviews()
    } catch (error) {
        console.error('Error adding review:', error)
    }
})


// loadBook()
// loadReviews()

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
