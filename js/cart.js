// Cart stored in localStorage. Loaded on every page.
(function () {
    const KEY = "novatech_cart";
    const N = window.NOVATECH;

    function read() {
        try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
    }
    function write(items) {
        try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
        updateBadge();
        document.dispatchEvent(new CustomEvent("cart:changed"));
    }

    const Cart = {
        items() {
            // [{product, qty}] — ignores ids no longer in the catalogue
            return read().map(i => ({ product: N.getProduct(i.id), qty: i.qty })).filter(i => i.product);
        },
        count() { return read().reduce((n, i) => n + i.qty, 0); },
        total() { return Cart.items().reduce((s, i) => s + i.product.price * i.qty, 0); },
        add(id, qty = 1) {
            const items = read();
            const found = items.find(i => i.id === Number(id));
            if (found) found.qty = Math.min(found.qty + qty, 99);
            else items.push({ id: Number(id), qty: Math.min(qty, 99) });
            write(items);
        },
        setQty(id, qty) {
            let items = read();
            if (qty < 1) items = items.filter(i => i.id !== Number(id));
            else items.forEach(i => { if (i.id === Number(id)) i.qty = Math.min(qty, 99); });
            write(items);
        },
        remove(id) { write(read().filter(i => i.id !== Number(id))); },
        clear() { write([]); },
        toast(message) {
            let t = document.getElementById("toast");
            if (!t) {
                t = document.createElement("div");
                t.id = "toast";
                t.setAttribute("role", "status");
                document.body.appendChild(t);
            }
            t.textContent = message;
            t.classList.add("show");
            clearTimeout(Cart._timer);
            Cart._timer = setTimeout(() => t.classList.remove("show"), 2200);
        }
    };

    function updateBadge() {
        const badge = document.querySelector(".cart-link .cart-count");
        if (badge) {
            const c = Cart.count();
            badge.textContent = c;
            badge.hidden = c === 0;
        }
    }

    // Inject a cart link into the navbar (before the Contact button)
    function injectCartLink() {
        const navbar = document.querySelector(".navbar");
        if (!navbar || navbar.querySelector(".cart-link")) return;
        const a = document.createElement("a");
        a.href = "cart.html";
        a.className = "cart-link";
        a.setAttribute("aria-label", "View cart");
        a.innerHTML = '<span class="material-symbols-outlined">shopping_cart</span><span class="cart-count" hidden>0</span>';
        const btn = navbar.querySelector(".nav-btn");
        navbar.insertBefore(a, btn || null);
    }

    // Wire up any button with data-add-to-cart="<product id>" (e.g. homepage featured cards)
    document.addEventListener("click", e => {
        const btn = e.target.closest("[data-add-to-cart]");
        if (!btn) return;
        const p = N.getProduct(btn.dataset.addToCart);
        if (!p) return;
        Cart.add(p.id, 1);
        Cart.toast(p.name + " added to cart");
    });

    window.Cart = Cart;
    document.addEventListener("DOMContentLoaded", () => { injectCartLink(); updateBadge(); });
})();
