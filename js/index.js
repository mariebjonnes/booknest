//Hämta böcker från API till startsidan
fetch('/api/books')
.then(res => res.json())
.then(data => {
    //Första karusell rad
    const grid1 = document.getElementById('books-grid')
    //Andra karusell rad
    const grid2 = document.getElementById('books-grid-2')
    //Delar bok listan i två olika delar så man kan ha två karuseller
    const half = Math.ceil(data.results.length / 2)

    data.results.forEach((book, i) => {
        //Skapar ett kort för varje bok
        const card = document.createElement('a')
        //Länkar till review sidan
        card.href = `/review/${book.id}`
        card.classList.add('book-card')
        card.innerHTML = `
        <img src="${book.formats?.['image/jpeg'] || ''}" alt="${book.title}" />
        <h3>${book.title}</h3>
        <p>${book.authors?.[0]?.name || 'Unknown'}</p>
        `
        if (i < half) {
            //Första karusell rad
            grid1.appendChild(card)
        } else {
            //Andra karusell rad
            grid2.appendChild(card)
        }
    })
})