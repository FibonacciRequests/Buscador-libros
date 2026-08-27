// ==========================================
// 1. CONFIGURACIÓN DE LA API
// ==========================================


// URL principal de búsqueda de Open Library

const API_URL = "https://openlibrary.org/search.json";


// ==========================================
// 2. OBTENER ELEMENTOS DEL HTML
// ==========================================

// Obtenemos el formulario

const searchForm = document.getElementById("search-form");

// Obtenemos el campo donde el usuario escribe

const searchInput = document.getElementById("search-input");

// Obtenemos el contenedor donde aparecerán los resultados

const results = document.getElementById("results");


// ==========================================
// 3. EVENTO DEL FORMULARIO
// ==========================================


// Detectamos cuando el usuario presiona el botón "Buscar"

searchForm.addEventListener("submit", function(event) {

    // Evitamos que la página se recargue
    event.preventDefault();

    // Obtenemos el texto escrito por el usuario
    const searchText = searchInput.value.trim();


    // --------------------------------------
    // Comprobar que haya texto
    // --------------------------------------

    if (searchText === "") {

        results.innerHTML =
        `<p>Por favor, escribe el título de un libro o un autor.</p>`;

        return;
    }

    searchBooks(searchText);
});


// ==========================================
// 4. FUNCIÓN PARA BUSCAR LIBROS
// ==========================================

async function searchBooks(query) {

    try {

        // Mensaje mientras se realiza la búsqueda

        results.innerHTML = `<p>Buscando libros...</p>`;


        // --------------------------------------
        // Preparar el texto para la URL
        // --------------------------------------

        // encodeURIComponent permite enviar correctamente
        // espacios, tildes y otros caracteres.

        const encodedQuery = encodeURIComponent(query);


        // --------------------------------------
        // Crear URL de búsqueda
        // --------------------------------------

        // limit=12 significa que pediremos
        // solamente 12 resultados.

        const url = `${API_URL}?q=${encodedQuery}&limit=12`;


        // --------------------------------------
        // Realizar petición a Open Library
        // --------------------------------------

        const response = await fetch(url);


        // Comprobar si la respuesta fue correcta

        if (!response.ok) {

            throw new Error("No se pudo conectar con Open Library");

        }


        // --------------------------------------
        // Convertir respuesta a JSON
        // --------------------------------------

        const data = await response.json();


        // --------------------------------------
        // Mostrar resultados
        // --------------------------------------

        displayBooks(data.docs);


    } catch (error) {

        // Mostrar error en la consola

        console.error("Error:", error);


        // Mostrar mensaje al usuario

        results.innerHTML =
        `<p>
            Ocurrió un error al buscar los libros.
            Intenta nuevamente.
        </p>`;

    }
}


// ==========================================
// 5. MOSTRAR LOS LIBROS
// ==========================================

function displayBooks(books) {

    // Limpiamos los resultados anteriores

    results.innerHTML = "";


    // --------------------------------------
    // Comprobar si encontramos libros
    // --------------------------------------

    if (books.length === 0) {

        results.innerHTML = `<p>No se encontraron libros.</p>`;

        return;
    }


    // ======================================
    // RECORRER LOS LIBROS
    // ======================================

    books.forEach(function(book) {


        // --------------------------------------
        // Crear tarjeta
        // --------------------------------------

        const bookCard = document.createElement("article");

        bookCard.classList.add("book-card");


        // --------------------------------------
        // Obtener información
        // --------------------------------------

        // Título del libro

        const title = book.title || "Título desconocido";


        // Autor del libro

        const author = book.author_name
            ? book.author_name.join(", ")
            : "Autor desconocido";


        // Año de publicación

        const year = book.first_publish_year || "Desconocido";


        // ID de la portada

        const coverId = book.cover_i;


        // --------------------------------------
        // Crear portada
        // --------------------------------------

        let coverHTML;


        if (coverId) {

            // Si existe portada

            coverHTML = `
                <img
                    src="https://covers.openlibrary.org/b/id/${coverId}-M.jpg"
                    alt="Portada de ${title}"
                >
            `;

        } else {

            // Si el libro no tiene portada

            coverHTML = `
                <div class="no-cover">
                    Sin portada
                </div>
            `;
        }


        // --------------------------------------
        // Crear contenido de la tarjeta
        // --------------------------------------

        bookCard.innerHTML =
        `${coverHTML}

            <div class="book-info">

                <h3>${title}</h3>

                <p>
                    <strong>Autor:</strong>
                    ${author}
                </p>

                <p>
                    <strong>Año:</strong>
                    ${year}
                </p>

            </div>
        `;


        // --------------------------------------
        // Agregar tarjeta a la página
        // --------------------------------------

        results.appendChild(bookCard);

    });
}