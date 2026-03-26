//Hämta böcker från API till startsidan
fetch('/api/books')
.then(res => res.json())
.then(data => {
    const grid1 = document.getElementById('books-grid')
    const grid2 = document.getElementById('books-grid-2')
    const half = Math.ceil(data.results.length / 2)

    data.results.forEach((book, i) => {
        const card = document.createElement('a')
        card.href = `/review/${book.id}`
        card.classList.add('book-card')
        card.innerHTML = `
        <img src="${book.formats?.['image/jpeg'] || ''}" alt="${book.title}" />
        <h3>${book.title}</h3>
        <p>${book.authors?.[0]?.name || 'Unknown'}</p>
        `
        if (i < half) {
            grid1.appendChild(card)
        } else {
            grid2.appendChild(card)
        }
    })
})