const books = [
    {
        id: 1,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "fiction",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "A romantic novel of manners that follows the emotional development of Elizabeth Bennet.",
        content: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife..."
    },
    {
        id: 2,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "science",
        cover: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "Explores fundamental questions about the universe and our existence.",
        content: "We live in a strange and wonderful universe..."
    },
    {
        id: 3,
        title: "The Art of War",
        author: "Sun Tzu",
        category: "non-fiction",
        cover: "https://images.unsplash.com/photo-1546521343-4eb2c01aa44b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "An ancient Chinese military treatise dating from the Late Spring and Autumn Period.",
        content: "The art of war is of vital importance to the state..."
    },
    {
        id: 4,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "fiction",
        cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "A story of the fabulously wealthy Jay Gatsby and his love for Daisy Buchanan.",
        content: "In my younger and more vulnerable years my father gave me some advice..."
    },
    {
        id: 5,
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        category: "history",
        cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "Explores the history of humankind from the evolution of archaic human species in the Stone Age.",
        content: "About 13.5 billion years ago, matter, energy, time and space came into being..."
    },
    {
        id: 6,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "fiction",
        cover: "https://images.unsplash.com/photo-1584824486539-53bb4646bdbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "A novel about the serious issues of rape and racial inequality.",
        content: "When he was nearly thirteen, my brother Jem got his arm badly broken at the elbow..."
    },
    {
        id: 7,
        title: "The Origin of Species",
        author: "Charles Darwin",
        category: "science",
        cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "The foundation of evolutionary biology introducing the scientific theory of natural selection.",
        content: "When on board H.M.S. Beagle, as naturalist, I was much struck with certain facts..."
    },
    {
        id: 8,
        title: "1984",
        author: "George Orwell",
        category: "fiction",
        cover: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        description: "A dystopian social science fiction novel about totalitarianism and mass surveillance.",
        content: "It was a bright cold day in April, and the clocks were striking thirteen..."
    }
];

const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const bookModal = document.getElementById('bookModal');
const closeBtn = document.querySelector('.close-btn');
const modalTitle = document.getElementById('modalTitle');
const modalAuthor = document.getElementById('modalAuthor');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalCover = document.getElementById('modalCover');
const bookContent = document.getElementById('bookContent');

let currentCategory = 'all';
let currentSearch = '';

function initLibrary() {
    displayBooks(books);
    setupEventListeners();
}

function displayBooks(booksToDisplay) {
    bookGrid.innerHTML = '';
    
    booksToDisplay.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <img src="${book.cover}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
            </div>
        `;
        
        bookCard.addEventListener('click', () => openBookModal(book));
        bookGrid.appendChild(bookCard);
    });
}

function filterBooks() {
    let filteredBooks = books;
    
    if (currentCategory !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.category === currentCategory);
    }
    
    if (currentSearch) {
        const searchTerm = currentSearch.toLowerCase();
        filteredBooks = filteredBooks.filter(book => 
            book.title.toLowerCase().includes(searchTerm) || 
            book.author.toLowerCase().includes(searchTerm)
        );
    }
    displayBooks(filteredBooks);
}

function openBookModal(book) {
    modalTitle.textContent = book.title;
    modalAuthor.textContent = book.author;
    modalCategory.textContent = book.category;
    modalDescription.textContent = book.description;
    modalCover.src = book.cover;
    modalCover.alt = book.title;
    bookContent.textContent = book.content;
    
    bookModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeBookModal() {
    bookModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function setupEventListeners() {
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            filterBooks();
        });
    });
    
    searchBtn.addEventListener('click', () => {
        currentSearch = searchInput.value.trim();
        filterBooks();
    });
    
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            currentSearch = searchInput.value.trim();
            filterBooks();
        }
    });
    
    closeBtn.addEventListener('click', closeBookModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === bookModal) {
            closeBookModal();
        }
    });
}

document.addEventListener('DOMContentLoaded', initLibrary);