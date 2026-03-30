//Hämtar användarens id från LocalStorage
const userId = localStorage.getItem('userId')
//Hämtar rutnätet för favoriter från HTML
const grid = document.getElementById('favorites-grid')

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

if (grid) {
    if (!userId) {
        grid.innerHTML = '<p>You need to log in to see your favorites.</p>'
    } else {
        //Ta bort favorit via body-baserad DELETE (MySQL)
        grid.addEventListener('click', async (e) => {
            const btn = e.target.closest('button[data-book-id]')
            if (!btn) return
            try {
                const res = await fetch('/api/favorites', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        user_id: parseInt(userId),
                        book_id: parseInt(btn.dataset.bookId)
                    })
                })
                if (!res.ok) throw new Error()
                btn.closest('.book-card')?.remove()
            } catch {
                alert('Could not remove favorite.')
            }
        })

        //Hämtar alla favoriter från MySQL (med title, authors, genres)
        fetch(`/api/favorites/${userId}`)
            .then((res) => {
                if (!res.ok) throw new Error()
                return res.json()
            })
            .then((list) => {
                grid.innerHTML = ''
                if (list.length === 0) {
                    grid.innerHTML = '<p>You have no favorites yet.</p>'
                    return
                }
                list.forEach((f) => {
                    const coverUrl = getCoverUrl(f.title)
                    const card = document.createElement('div')
                    card.classList.add('book-card')
                    card.innerHTML = `
                    <div class="book-card-cover">
                        <a class="book-card-link" href="/review/${f.book_id}">
                            ${coverUrl
                                ? `<img class="book-cover" src="${coverUrl}" alt="">`
                                : `<div class="book-cover-placeholder"></div>`}
                        </a>
                        <button type="button" class="favorite-btn remove-favorite-btn"
                            data-book-id="${f.book_id}" aria-label="Remove from favorites">
                            <i class="bi bi-heart-fill"></i>
                        </button>
                    </div>
                    <a class="book-card-text" href="/review/${f.book_id}">
                        <h3 class="book-title"></h3>
                        <p class="book-author"></p>
                        <p class="book-genre"></p>
                    </a>`
                    if (!coverUrl) {
                        const ph = card.querySelector('.book-cover-placeholder')
                        if (ph) ph.textContent = f.title
                    }
                    card.querySelector('.book-title').textContent = f.title
                    card.querySelector('.book-author').textContent = f.authors || 'Okänd författare'
                    card.querySelector('.book-genre').textContent = f.genres || ''
                    grid.appendChild(card)
                })
            })
            .catch(() => {
                grid.innerHTML = '<p>Could not load favorites.</p>'
            })
    }
}
