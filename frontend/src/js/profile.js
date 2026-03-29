document.addEventListener('DOMContentLoaded', () => {
    // ===== Random profile image (1..16) =====
    const imgEl = document.querySelector('#profile-picture img#profileImg')
    if (imgEl) {
        const n = Math.floor(Math.random() * 16) + 1
        const base = `/frontend/src/img/profile-pictures/profile-img${n}`
        const jpg = `${base}.jpg`
        const png = `${base}.png`
        imgEl.onerror = () => {
            imgEl.onerror = null
            imgEl.src = png
        }
        imgEl.src = jpg
    }
    // ===== Reviews demo (byt senare till backend-data) =====
    const reviewGrid = document.querySelector('#reviewGrid')
    const reviewCountEl = document.querySelector('#reviewCount')
    const reviews = [
        { title: 'The Great Gatsby', stars: 5 },
        { title: 'Dune', stars: 4 },
        { title: 'Pride and Prejudice', stars: 3 },
        { title: '1984', stars: 4 },
        { title: 'Frankenstein', stars: 2 },
        { title: 'To Kill a Mockingbird', stars: 5 }
    ]
    function renderStars(stars) {
        const total = 5
        let html = ''
        for (let i = 1; i <= total; i++) {
            const filled = i <= stars
            html += filled
                ? `<i class="fa-solid fa-star star filled"></i>`
                : `<i class="fa-regular fa-star star"></i>`
        }
        return html
    }
    if (reviewGrid && reviewCountEl) {
        reviewCountEl.textContent = `${reviews.length} reviews`
        reviewGrid.innerHTML = reviews
            .map(
                (r) => `
          <article class="review-card">
            <h3 class="review-title">${r.title}</h3>
            <div class="review-stars">${renderStars(r.stars)}</div>
            <div class="review-meta">Din rating: ${r.stars}/5</div>
          </article>
        `
            )
            .join('')
    }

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
})
