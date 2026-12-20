document.addEventListener("DOMContentLoaded", () => {
    const N = window.NOVATECH;
    const $ = id => document.getElementById(id);

    const id = new URLSearchParams(window.location.search).get("id");
    const product = N.getProduct(id);

    if (!product) {
        document.title = "Product not found | Novatech";
        $("header-title").textContent = "Product Not Found";
        $("crumb-category").parentElement.hidden = true;
        $("not-found").hidden = false;
        return;
    }

    // Deterministic pseudo-rating (4.5 - 4.9) so it doesn't change on refresh
    const rating = (4.5 + (product.id * 7 % 5) / 10).toFixed(1);

    document.title = product.name + " | Novatech";
    $("header-title").textContent = product.name;
    $("crumb-category").textContent = product.categoryLabel.charAt(0) + product.categoryLabel.slice(1).toLowerCase();
    $("crumb-category").href = "products.html?category=" + product.category;
    $("crumb-name").textContent = product.name;

    const img = $("detail-img");
    img.src = N.imageUrl(product);
    img.alt = product.name;

    $("detail-category").textContent = product.categoryLabel;
    $("detail-name").textContent = product.name;
    $("detail-rating").innerHTML = "★★★★★ <span>(" + rating + ")</span>";
    $("detail-price").textContent = N.formatPrice(product.price);
    $("detail-description").textContent = product.description;

    product.features.forEach(f => {
        const li = document.createElement("li");
        li.innerHTML = '<span class="material-symbols-outlined">check</span>';
        li.append(f);
        $("detail-features").appendChild(li);
    });

    // Quantity controls
    const qtyInput = $("qty");
    const getQty = () => Math.min(99, Math.max(1, parseInt(qtyInput.value, 10) || 1));
    const setQty = n => { qtyInput.value = Math.min(99, Math.max(1, n)); updateWhatsApp(); };

    $("qty-minus").addEventListener("click", () => setQty(getQty() - 1));
    $("qty-plus").addEventListener("click", () => setQty(getQty() + 1));
    qtyInput.addEventListener("change", () => setQty(getQty()));

    $("add-to-cart").addEventListener("click", () => {
        const q = getQty();
        Cart.add(product.id, q);
        Cart.toast(q + " × " + product.name + " added to cart");
    });

    function updateWhatsApp() {
        const q = getQty();
        const msg = "Hello NOVATECH, I'd like to order:\n" +
            q + " × " + product.name + " (" + N.formatPrice(product.price) + " each)\n" +
            "Total: " + N.formatPrice(product.price * q);
        $("whatsapp-btn").href = "https://wa.me/" + N.whatsappNumber + "?text=" + encodeURIComponent(msg);
    }
    updateWhatsApp();

    $("product-detail").hidden = false;

    // Related products: same category first, topped up from other categories
    const related = N.products.filter(p => p.category === product.category && p.id !== product.id);
    const shown = related.slice(0, 4);
    if (shown.length) {
        $("related-products").innerHTML = shown.map(p => `
            <article class="product-card">
                <div class="product-image">
                    <img src="${N.imageUrl(p)}" alt="${p.name}" loading="lazy"
                        >
                </div>
                <div class="product-details">
                    <p class="product-category">${p.categoryLabel}</p>
                    <h3>${p.name}</h3>
                    <p class="product-description">${p.description}</p>
                    <div class="product-price"><strong>${N.formatPrice(p.price)}</strong></div>
                    <a href="details.html?id=${p.id}" class="cart-btn details-btn">VIEW DETAILS</a>
                </div>
            </article>`).join("");
        $("related").hidden = false;
    }
});
