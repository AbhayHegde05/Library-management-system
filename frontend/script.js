async function searchBooks(query) {
    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`);
    const data = await response.json();
    
    if (data.items) {
        return data.items.map(book => ({
            title: book.volumeInfo.title,
            author: book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : "Unknown Author",
            publishedDate: book.volumeInfo.publishedDate || "Unknown",
            thumbnail: book.volumeInfo.imageLinks ? book.volumeInfo.imageLinks.thumbnail : "https://via.placeholder.com/150"
        }));
    } else {
        return [];
    }
}

async function handleBookSearch() {
    const query = document.getElementById("bookSearch").value;
    const books = await searchBooks(query);
    
    let resultsDiv = document.getElementById("bookResults");
    resultsDiv.innerHTML = ""; // Clear previous results

    books.forEach(book => {
        const bookElement = document.createElement("div");
        bookElement.innerHTML = `
            <img src="${book.thumbnail}" alt="Book Cover">
            <p><strong>Title:</strong> ${book.title}</p>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Published:</strong> ${book.publishedDate}</p>
            <button onclick="addBookToDatabase('${book.title}', '${book.author}')">Add to Library</button>
            <hr>
        `;
        resultsDiv.appendChild(bookElement);
    });
}

function addBookToDatabase(title, author) {
    fetch('/add-book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author })
    }).then(response => response.json())
    .then(data => {
        console.log("Book Added:", data);
        alert("Book added successfully!");
    });
}
