//Hämta böcker från API till startsidan
fetch('/api/books')
.then(res => res.json())
.then(books => {
    //Första karusell rad
    const grid1 = document.getElementById('books-grid')
    //Andra karusell rad
    const grid2 = document.getElementById('books-grid-2')
    //Delar bok listan i två olika delar så man kan ha två karuseller
    const half = Math.ceil(books.length / 2)

    books.forEach((book, i) => {
        //Skapar ett kort för varje bok
        const card = document.createElement('a')
        //Länkar till review sidan med MySQL book_id
        card.href = `/review/${book.book_id}`
        card.classList.add('book-card')
        const coverUrl = getCoverUrl(book.title)
        card.innerHTML = `
        ${coverUrl ? `<img src="${coverUrl}" alt="" />` : '<div class="book-cover-placeholder"></div>'}
        <h3></h3>
        <p class="book-author"></p>
        <p class="book-genre"></p>
        `
        if (!coverUrl) card.querySelector('.book-cover-placeholder').textContent = book.title
        card.querySelector('h3').textContent = book.title
        card.querySelector('.book-author').textContent = book.authors || 'Okänd författare'
        card.querySelector('.book-genre').textContent = book.genres || ''
        if (i < half) {
            //Första karusell rad
            grid1.appendChild(card)
        } else {
            //Andra karusell rad
            grid2.appendChild(card)
        }
    })
})
