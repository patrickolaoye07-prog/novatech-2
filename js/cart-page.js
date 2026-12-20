document.addEventListener("DOMContentLoaded", () => {
    const N = window.NOVATECH;
    const $ = id => document.getElementById(id);

    function render() {
        const items = Cart.items();
        $("cart-layout").hidden = items.length === 0;
        $("cart-empty").hidden = items.length !== 0;
        if (!items.length) return;

        $("cart-items").innerHTML = items.map(({ product: p, qty }) => `
            <article class="cart-item" data-id="${p.id}">
                <a href="details.html?id=${p.id}" class="cart-item-img">
                    <img src="${N.imageUrl(p)}" alt="${p.name}">
                </a>
                <div class="cart-item-info">
                    <p class="product-category">${p.categoryLabel}</p>
                    <h3><a href="details.html?id=${p.id}">${p.name}</a></h3>
                    <p class="unit-price">${N.formatPrice(p.price)} each</p>
                    <button type="button" class="text-btn remove-btn" data-action="remove">Remove</button>
                </div>
                <div class="qty small">
                    <button type="button" data-action="minus" aria-label="Decrease quantity">&minus;</button>
                    <span>${qty}</span>
                    <button type="button" data-action="plus" aria-label="Increase quantity">+</button>
                </div>
                <strong class="line-total">${N.formatPrice(p.price * qty)}</strong>
            </article>`).join("");

        const total = Cart.total();
        $("summary-count").textContent = Cart.count();
        $("summary-subtotal").textContent = N.formatPrice(total);
        $("summary-total").textContent = N.formatPrice(total);

        const lines = items.map(({ product: p, qty }) =>
            "• " + qty + " × " + p.name + " — " + N.formatPrice(p.price * qty));
        const msg = "Hello NOVATECH, I'd like to place an order:\n\n" + lines.join("\n") +
            "\n\nTotal: " + N.formatPrice(total) + "\n\nPlease confirm availability and delivery.";
        $("checkout-btn").href = "https://wa.me/" + N.whatsappNumber + "?text=" + encodeURIComponent(msg);
    }

    $("cart-items").addEventListener("click", e => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const row = btn.closest(".cart-item");
        const id = Number(row.dataset.id);
        const current = Cart.items().find(i => i.product.id === id);
        if (!current) return;
        const action = btn.dataset.action;
        if (action === "plus") Cart.setQty(id, current.qty + 1);
        if (action === "minus") Cart.setQty(id, current.qty - 1);
        if (action === "remove") Cart.remove(id);
    });

    $("clear-cart").addEventListener("click", () => {
        if (confirm("Remove all items from your cart?")) Cart.clear();
    });

    document.addEventListener("cart:changed", render);
    render();
});
