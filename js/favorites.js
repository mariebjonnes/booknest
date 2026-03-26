const userId = localStorage.getItem('userId')
const grid = document.getElementById('favorites-grid')

if (!userId) {
    grid.innerHTML = '<p>You need to log in to see your favorites.</p>'
} else {
    grid.addEventListener('click', async (e) => {
        const btn = e.target.closest('button[data-book-id]')
        if (!btn) return
        try {
            const res = await fetch(
                `/api/favorites/${userId}/${encodeURIComponent(btn.dataset.bookId)}`,
                { method: 'DELETE' }
            )
            if (!res.ok) throw new Error()
            btn.closest('.book-card')?.remove()
        } catch {
            alert('Could not remove favorite.')
        }
    })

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
                const card = document.createElement('div')
                card.classList.add('book-card')
                card.innerHTML = `
                    <div class="book-card-cover">
                        <a class="book-card-link" href="/review/${f.bookId}">
                            <img class="book-cover" src="" alt="">
                        </a>
                        <button type="button" class="favorite-btn remove-favorite-btn"
                            data-book-id="${f.bookId}" aria-label="Remove from favorites">
                            <i class="bi bi-heart-fill"></i>
                        </button>
                    </div>
                    <a class="book-card-text" href="/review/${f.bookId}">
                        <h3 class="book-title"></h3>
                        <p class="book-author"></p>
                    </a>`
                card.querySelector('.book-cover').src = f.coverUrl || ''
                card.querySelector('.book-cover').alt = f.title
                card.querySelector('.book-title').textContent = f.title
                card.querySelector('.book-author').textContent = f.author
                grid.appendChild(card)
            })
        })
        .catch(() => {
            grid.innerHTML = '<p>Could not load favorites.</p>'
        })
}