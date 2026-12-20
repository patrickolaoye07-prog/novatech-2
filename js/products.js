
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. PRODUCT DATA (shared, see js/data.js)
    // ==========================================

    const products = window.NOVATECH.products;


    // ==========================================
    // 2. GET HTML ELEMENTS
    // ==========================================

    const productsContainer = document.getElementById("products");
    const searchInput = document.getElementById("search");
    const categoryFilter = document.getElementById("category-filter");
    const priceFilter = document.getElementById("price-filter");

    const resultCount = document.getElementById("result-count");
    const noResults = document.getElementById("no-results");
    const pagination = document.getElementById("pagination");

    if (!productsContainer) {
        console.error("Products container was not found.");
        return;
    }


    // ==========================================
    // 3. SETTINGS
    // ==========================================

    const productsPerPage = 12;

    let currentPage = 1;
    let filteredProducts = [...products];

    const formatPrice = price => {
        return "₦" + price.toLocaleString("en-NG");
    };


    // ==========================================
    // 4. CREATE PRODUCT CARDS
    // ==========================================

    function createProductCard(product) {

        return `
            <article class="product-card"
                data-category="${product.category}"
                data-price="${product.price}">

                <div class="product-image">

                    <img
                        src="${window.NOVATECH.imageUrl(product)}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                </div>

                <div class="product-details">

                    <p class="product-category">
                        ${product.categoryLabel}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-price">
                        <strong>${formatPrice(product.price)}</strong>
                    </div>

                    <a href="details.html?id=${product.id}"
                       class="cart-btn details-btn">
                        VIEW DETAILS
                    </a>

                    <button type="button" class="cart-btn add-btn"
                        data-add-to-cart="${product.id}">
                        ADD TO CART +
                    </button>

                </div>

            </article>
        `;

    }


    // ==========================================
    // 5. DISPLAY PRODUCTS
    // ==========================================

    function displayProducts() {

        productsContainer.innerHTML = "";

        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;

        const productsToDisplay = filteredProducts.slice(
            startIndex,
            endIndex
        );

        productsToDisplay.forEach(product => {

            productsContainer.insertAdjacentHTML(
                "beforeend",
                createProductCard(product)
            );

        });

        // Update product count
        if (resultCount) {

            resultCount.textContent =
                `Showing ${filteredProducts.length} of ${products.length} products`;

        }

        // Handle no results
        if (noResults) {

            noResults.style.display =
                filteredProducts.length === 0 ? "block" : "none";

        }

        displayPagination();

    }


    // ==========================================
    // 6. SEARCH AND FILTER PRODUCTS
    // ==========================================

    function filterProducts() {

        const searchTerm = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        const selectedPrice = priceFilter
            ? priceFilter.value
            : "all";

        filteredProducts = products.filter(product => {

            // Search by name, description or category
            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.categoryLabel.toLowerCase().includes(searchTerm);

            // Category filter
            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            // Price filter
            let matchesPrice = true;

            if (selectedPrice !== "all") {

                const numbers = selectedPrice.match(/\d+/g);

                if (numbers && numbers.length >= 2) {

                    const min = Number(numbers[0]);
                    const max = Number(numbers[1]);

                    matchesPrice =
                        product.price >= min &&
                        product.price <= max;

                } else if (numbers && numbers.length === 1) {

                    matchesPrice = product.price >= Number(numbers[0]);

                }

            }

            return matchesSearch &&
                   matchesCategory &&
                   matchesPrice;

        });

        currentPage = 1;

        displayProducts();

    }


    // ==========================================
    // 7. PAGINATION
    // ==========================================

    function displayPagination() {

        if (!pagination) return;

        pagination.innerHTML = "";

        const totalPages = Math.ceil(
            filteredProducts.length / productsPerPage
        );

        if (totalPages <= 1) return;


        // Previous button
        const previousButton = document.createElement("button");

        previousButton.textContent = "Previous";
        previousButton.disabled = currentPage === 1;

        previousButton.addEventListener("click", () => {

            if (currentPage > 1) {

                currentPage--;
                displayProducts();

            }

        });

        pagination.appendChild(previousButton);


        // Page number buttons
        for (let page = 1; page <= totalPages; page++) {

            const pageButton = document.createElement("button");

            pageButton.textContent = page;

            if (page === currentPage) {
                pageButton.classList.add("active");
            }

            pageButton.addEventListener("click", () => {

                currentPage = page;
                displayProducts();

            });

            pagination.appendChild(pageButton);

        }


        // Next button
        const nextButton = document.createElement("button");

        nextButton.textContent = "Next";
        nextButton.disabled = currentPage === totalPages;

        nextButton.addEventListener("click", () => {

            if (currentPage < totalPages) {

                currentPage++;
                displayProducts();

            }

        });

        pagination.appendChild(nextButton);

    }


    // ==========================================
    // 8. CATEGORY CHIPS
    // ==========================================

    const categoryChips = document.querySelectorAll(
        ".category-chips .chip"
    );

    function updateActiveChip(category) {

        categoryChips.forEach(chip => {

            chip.classList.toggle(
                "active",
                chip.dataset.category === category
            );

        });

    }

    categoryChips.forEach(chip => {

        chip.addEventListener("click", () => {

            const category = chip.dataset.category;

            if (categoryFilter) {
                categoryFilter.value = category;
            }

            updateActiveChip(category);

            filterProducts();

        });

    });


    // ==========================================
    // 9. EVENT LISTENERS
    // ==========================================

    if (searchInput) {

        searchInput.addEventListener("input", filterProducts);

    }

    if (categoryFilter) {

        categoryFilter.addEventListener("change", () => {

            updateActiveChip(categoryFilter.value);

            filterProducts();

        });

    }

    if (priceFilter) {

        priceFilter.addEventListener("change", filterProducts);

    }


    // ==========================================
    // 10. READ CATEGORY FROM URL
    // ==========================================

    const urlParams = new URLSearchParams(window.location.search);

    const urlCategory = urlParams.get("category");

    if (urlCategory && categoryFilter) {

        const categoryExists = Array.from(
            categoryFilter.options
        ).some(option => option.value === urlCategory);

        if (categoryExists) {

            categoryFilter.value = urlCategory;

        }

    }


    // ==========================================
    // 11. INITIALIZE PAGE
    // ==========================================

    updateActiveChip(categoryFilter?.value || "all");

    filterProducts();

    console.log(`${products.length} NOVATECH products loaded.`);

});
 