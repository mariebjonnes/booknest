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
        //Om användaren inte är inloggad så visas ett meddelande
        grid.innerHTML = '<p>You need to log in to see your favorites.</p>'
    } else {
        //Ta bara bort favorit om man klickar på hjärtknappen
        grid.addEventListener('click', async (e) => {
            const btn = e.target.closest('button[data-book-id]')
            if (!btn) return
            try {
                //Ta bort favorit från backend
                const res = await fetch(
                    `/api/favorites/${userId}/${encodeURIComponent(btn.dataset.bookId)}`,
                    { method: 'DELETE' }
                )
                if (!res.ok) throw new Error()
                //Om det lyckas, ta bort favorit från sidan
                btn.closest('.book-card')?.remove()
            } catch {
                alert('Could not remove favorite.')
            }
        })

        //Hämtar alla favoriter till användaren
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
                //Skapar ett kort för varje favorit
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
                    //Fyll i bild, titel och författare från API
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
}