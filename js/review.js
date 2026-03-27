//Läs bok-id från URL/adressen. Exempel: /review/23
const bookIdFromPath = window.location.pathname.split('/review/')[1]?.trim()
const bookIdFromQuery = new URLSearchParams(window.location.search).get('id')
//Använda path först, om det inte finns så använder vi query
const bookId = bookIdFromPath || bookIdFromQuery

//Hämtar bokens detaljer från backend
async function loadBook() {
    //Om det inte är bok-ID i url så visas ett "Hjälpmeddelande"
    if (!bookId) {
        document.getElementById('book-title').textContent = 'Ange bok-ID i URL:en'
        document.getElementById('book-description').textContent = 'Starta servern (npm run dev) och gå till http://localhost:3000/review/1342'
        return
    }
    try {
        //Anropa server
        const res = await fetch(`/api/books/${bookId}`)
        //Gör om svaret till JSON
        const book = await res.json()
        //Om boken inte hittas så visas ett meddelande
        if (book.error) {
            document.getElementById('book-title').textContent = 'Boken hittades inte'
            return
        }

        //Visa bokens titel på sidan
        document.getElementById('book-title').textContent = book.title

        //Hämtar bokens bild från HTML
        const imgEl = document.getElementById('book-cover-img')
        //Hämtar bokens bild URL
        const coverUrl = book.formats?.['image/jpeg']
        if (coverUrl) {
            imgEl.src = coverUrl
        }
        //Om bilden inte laddas så visas en default bild
        imgEl.onerror = () => {
            imgEl.onerror = null
            imgEl.alt = 'No book cover available'
            imgEl.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"><rect fill="%23eee" width="200" height="300"/><text fill="%23999" x="100" y="150" text-anchor="middle" font-family="sans-serif" font-size="14">Ingen omslag</text></svg>'
        }

        if (book.authors && book.authors[0]) {
            document.getElementById('book-author').textContent = book.authors[0].name
        }

        if (book.summaries && book.summaries[0]) {
            document.getElementById('book-description').textContent = book.summaries[0]
        }

        if (book.subjects && book.subjects.length > 0) {
            const subjectsText = book.subjects.slice(0, 5).join(', ')
            const subjectsElem = document.getElementById('book-subjects')
            if (subjectsElem) subjectsElem.textContent = subjectsText
        }
       
        //När en användare loggar in sparar vi id i localStorage
        //Get item hämtar värdet från localStorage. Om inget är sparat blir resultatet null
        const userId = localStorage.getItem('userId')
        //Favorit knappen syns bara om man är inloggad
        if (userId) {
            //Skapar en knapp som ska visa "favorit-knappen"/hjärtat
        const heartBtn = document.createElement('button')
        heartBtn.classList.add('favorite-btn')
        heartBtn.innerHTML = '<i class="bi bi-heart"></i>'
            //Hämtar användarens favoriter
        const favRes = await fetch(`/api/favorites/${userId}`)
        const favorites = await favRes.json()
            //Kollar om boken finns i användarens favoriter
        const isFav = favorites.some(f => f.bookId === bookId)
            //Om ja så visas hjörtat ifylld
        if (isFav) heartBtn.innerHTML = '<i class="bi bi-heart-fill"></i>'

        //Om man klickar så ska den växla mellan tomt och ifyllt hjärta
        heartBtn.addEventListener('click', async () => {
            if (heartBtn.querySelector('.bi-heart-fill')) {
                //Om hjärtat är ifyllt så raderas boken från favoriter
                await fetch(`/api/favorites/${userId}/${bookId}`, { method: 'DELETE' })
                heartBtn.innerHTML = '<i class="bi bi-heart"></i>'
            } else {
                //Om den inte är favoriserad redan, så sparas den nu som favorit
                await fetch('/api/favorites', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        userId,
                        bookId,
                        title: book.title,
                        author: book.authors?.[0]?.name || 'Unknown',
                        coverUrl: book.formats?.['image/jpeg'] || ''
                    })
                })
                heartBtn.innerHTML = '<i class="bi bi-heart-fill"></i>'
            }
        })
        //Lägger till hjärtat i bokens omslag
        document.querySelector('.book-cover').appendChild(heartBtn)
    }
    } catch (error) {
        console.error('Error loading book:', error)
        document.getElementById('book-title').textContent = 'Error loading book'
    }
}

//Hämtar alla recensioner för boken
async function loadReviews() {
    try {
        const res = await fetch(`/books/${bookId}/reviews`)
        const reviews = await res.json()
        const list = document.getElementById('reviews-list')
        list.innerHTML = ''

        reviews.forEach(review => {
            const div = document.createElement('div')
            div.classList.add('review-card')
            //Ett kort för varje recension med namn, stjärnor och datum 
            div.innerHTML = `
                <div class="review-header">
                    <strong>${review.userName}</strong>
                    <span class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                    <button class="delete-review-btn"><i class="bi bi-trash"></i></button>
                </div>
                <p>${review.reviewText}</p>
                <small>${new Date(review.createdAt).toLocaleDateString()}</small>
            `
            list.appendChild(div)
            //Papperskorg så man kan ta bort recensionen
            div.querySelector('.delete-review-btn').addEventListener('click', async () => {
            await fetch(`/books/${bookId}/review/${review.reviewId}`, { method: 'DELETE' })
            loadReviews()
            })
        })
    } catch (error) {
        console.error('Error loading reviews:', error)
    }
}

//Hömtar användarens betyg
let selectedRating = 0
//Klicka på stjärnor för att välja betyg och färga dom (active styrs i css)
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
//Skicka ny recension till servern utan att sidan laddas om
document.getElementById('review-form').addEventListener('submit', async (e) => {
    e.preventDefault()

    const form = e.target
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
