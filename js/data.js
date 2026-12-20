// Shared product data. Loaded by products, details and cart pages.
(function () {
    const groups = [
        { category: "audio", label: "AUDIO", products: [
            ["Portable Oval Speaker", "bluetooth speaker (1).png", 28000, "Pocket-friendly wireless speaker with a glowing accent light."],
            ["Black Cylinder Speaker", "bluetooth speaker (2).png", 35000, "Slim, rugged speaker with big sound for its size."],
            ["RGB Party Speaker", "bluetooth speaker (3).png", 75000, "Powerful party speaker with colourful lights and a carry strap."],
            ["Blue Waterproof Speaker", "bluetooth speaker (4).png", 45000, "Durable portable speaker for the beach, pool or backyard."],
            ["Premium Over-Ear Headphones", "headphone (1).png", 125000, "Rich, detailed sound with a premium over-ear fit."],
            ["Compact Wireless Headphones", "headphone (2).png", 30000, "Lightweight wireless headphones for everyday listening."],
            ["RGB Gaming Headset", "headphone (3).png", 55000, "Immersive gaming sound with lighting effects."],
            ["Red & Black Over-Ear Headphones", "headphone (4).png", 65000, "Bold design with deep bass and padded ear cups."],
            ["Wireless Headset with Mic", "headphone (5).png", 45000, "Clear calls and music with a built-in microphone."],
            ["Gaming Headset with Mic", "headphone (6).png", 58000, "Comfortable gaming headset with surround-style sound."],
            ["Red On-Ear Headphones", "headphone (7).png", 28000, "Stylish, lightweight headphones for daily use."]
        ]},
        { category: "accessories", label: "ACCESSORIES", products: [
            ["Fast Wall Charger", "charger (1).png", 12000, "Quick, compact charging for home or office."],
            ["Charger & Cable Set", "charger (2).png", 25000, "Multiple chargers and cables for all your devices."],
            ["Wired Gaming Mouse", "charger (3).png", 15000, "Responsive wired mouse with glowing lights for gaming."],
            ["Digital Display Power Bank", "powerbank (1).png", 22000, "Compact power bank with a live battery display."],
            ["Slim Aluminium Power Bank", "powerbank (2).png", 30000, "Sleek, durable power bank that slips into a bag."],
            ["Heavy-Duty Power Bank", "powerbank (3).png", 65000, "Big-capacity power for long trips and outages."],
            ["Pocket Power Bank", "powerbank (4).png", 12000, "Small, light backup power wherever you go."],
            ["Power Bank with Cable", "powerbank (5).png", 18000, "Portable charger with its own built-in cable."],
            ["50000mAh Power Bank", "powerbank (6).png", 55000, "Huge capacity to charge phones and tablets many times."],
            ["RGB Gaming Mouse", "mouse (1).png", 18000, "Precise gaming mouse with colour-changing lights."],
            ["Slim Rechargeable Mouse", "mouse (2).png", 8000, "Quiet, slim wireless mouse with a rechargeable battery."],
            ["Ergonomic Wireless Mouse", "mouse (3).png", 22000, "Comfortable all-day mouse for work and play."],
            ["Compact Gaming Mouse", "mouse (4).png", 12000, "Small, responsive mouse for gaming on the go."],
            ["Pro Gaming Mouse", "mouse (5).png", 35000, "High-precision mouse built for serious gamers."]
        ]},
        { category: "gaming", label: "GAMING", products: [
            ["Xbox Series X", "consoles (1).png", 1050000, "Powerful next-generation Xbox for fast, smooth gaming."],
            ["PlayStation 5 Disc Edition", "consoles (2).png", 950000, "PlayStation 5 with disc drive for games old and new."],
            ["PlayStation 5 Digital Edition", "consoles (3).png", 850000, "All-digital PlayStation 5 with ultra-fast loading."],
            ["Red Edition Gaming Console", "consoles (4).png", 650000, "Eye-catching console built for immersive gaming."],
            ["PlayStation 5 Slim", "consoles (5).png", 1000000, "Slimmer PlayStation 5 with the same power."],
            ["Xbox Series S", "consoles (6).png", 520000, "Compact, all-digital Xbox that fits any setup."],
            ["Black Wireless Controller", "controller (1).png", 35000, "Comfortable wireless controller with responsive buttons."],
            ["Midnight Controller", "controller (2).png", 38000, "Sleek dark controller with a smooth, grippy feel."],
            ["Red & Blue Controller Pair", "controller (3).png", 55000, "Two controllers, ready for head-to-head play."],
            ["Blue Pro Controller", "controller (4).png", 48000, "Precise pro-style controller with a bold blue finish."],
            ["Retro Gamepad", "controller (5).png", 22000, "Classic-style gamepad for casual and retro gaming."],
            ["Cyan Neon Controller", "controller (6).png", 45000, "Vivid translucent controller that stands out."],
            ["Classic Wired Controller", "controller (7).png", 20000, "Reliable wired controller with a familiar layout."],
            ["White Wireless Controller", "controller (8).png", 75000, "Premium white controller with advanced feedback."],
            ["Black Gamepad", "controller (9).png", 32000, "Everyday gamepad with a comfortable, durable build."]
        ]},
        { category: "devices", label: "DEVICES", products: [
            ["Smart Desk Gadget Set", "devices (1).png", 120000, "Handy desk gadgets and accessories for a smarter workspace."],
            ["Gaming Gadget Bundle", "devices (2).png", 250000, "A bundle of gaming and tech accessories in one."]
        ]},
        { category: "laptops", label: "LAPTOPS", products: [
            ["Ultra Slim Laptop", "laptop (1).png", 1250000, "Light, fast and ready for work or school."],
            ["Slim Business Laptop", "laptop (2).png", 950000, "Elegant, reliable laptop for professionals."],
            ["Gaming Laptop", "laptop (3).png", 1450000, "High-performance laptop with a vivid display for gaming."],
            ["Performance Laptop", "laptop (4).png", 1350000, "Powerful laptop for creators, gamers and multitasking."],
            ["Everyday Laptop", "laptop (5).png", 650000, "Dependable laptop for classes, browsing and projects."]
        ]},
        { category: "smartphones", label: "SMARTPHONES", products: [
            ["Black Flagship Smartphone", "smartphone (1).png", 1200000, "Premium build, sharp display and a pro-grade camera."],
            ["Premium Black Smartphone", "smartphone (2).png", 950000, "Smooth performance and a camera for every moment."],
            ["Stylus Flagship Smartphone", "smartphone (3).png", 1450000, "Top-tier phone with a large display and built-in stylus."],
            ["Blue Mid-Range Smartphone", "smartphone (4).png", 320000, "Great screen and battery life at a friendly price."],
            ["Mint Green Smartphone", "smartphone (5).png", 220000, "Fresh colour with dependable everyday performance."]
        ]},
        { category: "wearables", label: "WEARABLES", products: [
            ["Round Smartwatch", "smartwatch (1).png", 45000, "Affordable smartwatch to track steps and notifications."],
            ["Blue Sport Smartwatch", "smartwatch (2).png", 85000, "Large display and fitness tracking for active days."],
            ["Orange Ultra Smartwatch", "smartwatch (3).png", 65000, "Bold, rugged smartwatch with a bright big screen."],
            ["Classic Hybrid Smartwatch", "smartwatch (4).png", 95000, "Traditional watch looks with smart features."],
            ["Black Digital Smartwatch", "smartwatch (5).png", 55000, "Clean digital display with health and activity tracking."],
            ["White Square Smartwatch", "smartwatch (6).png", 120000, "Colourful square display with a comfortable white band."],
            ["Dark Digital Smartwatch", "smartwatch (7).png", 75000, "Stylish smartwatch with a sharp, easy-to-read screen."],
            ["Classic Wristwatch", "wristwatch.png", 150000, "A timeless timepiece with a premium look."]
        ]}
    ];

    // Highlights shown on the details page, per category
    const features = {
        audio: ["Clear, balanced sound", "Wireless connectivity", "Long-lasting battery", "Comfortable, durable build"],
        accessories: ["Reliable everyday performance", "Compact and portable", "Wide device compatibility", "Quality materials"],
        gaming: ["Smooth, responsive performance", "Comfortable for long sessions", "Easy setup", "Durable construction"],
        devices: ["Easy to set up", "Works with your connected devices", "Energy efficient", "Modern, clean design"],
        laptops: ["Fast, reliable performance", "Lightweight and portable", "All-day battery life", "Crisp, clear display"],
        smartphones: ["Sharp, vivid display", "Great camera system", "All-day battery life", "Fast and smooth performance"],
        wearables: ["Activity and step tracking", "Phone notifications", "Comfortable all-day fit", "Stylish design"]
    };

    const products = [];
    let id = 1;
    groups.forEach(g => g.products.forEach(p => products.push({
        id: id++, name: p[0], image: p[1], price: p[2], description: p[3],
        category: g.category, categoryLabel: g.label, features: features[g.category]
    })));


    // ---- Fallback illustrations (used when an image file is missing) ----
    const ICONS = {
        smartphone: '<rect x="68" y="25" width="64" height="150" rx="12" fill="#0f172a"/><rect x="74" y="37" width="52" height="118" rx="5" fill="#3b82f6"/><circle cx="100" cy="165" r="4" fill="#475569"/>',
        laptop: '<rect x="45" y="55" width="110" height="75" rx="6" fill="#0f172a"/><rect x="51" y="61" width="98" height="63" rx="3" fill="#3b82f6"/><path d="M30 135h140l-10 12H40z" fill="#64748b"/>',
        headphone: '<path d="M55 110V95a45 45 0 0 1 90 0v15" fill="none" stroke="#0f172a" stroke-width="10"/><rect x="42" y="105" width="26" height="50" rx="10" fill="#2563eb"/><rect x="132" y="105" width="26" height="50" rx="10" fill="#2563eb"/>',
        "bluetooth speaker": '<rect x="60" y="45" width="80" height="110" rx="18" fill="#0f172a"/><circle cx="100" cy="85" r="20" fill="#3b82f6"/><circle cx="100" cy="85" r="8" fill="#0f172a"/><circle cx="100" cy="127" r="11" fill="#334155"/>',
        smartwatch: '<rect x="80" y="20" width="40" height="30" rx="6" fill="#334155"/><rect x="80" y="150" width="40" height="30" rx="6" fill="#334155"/><rect x="62" y="48" width="76" height="104" rx="22" fill="#0f172a"/><rect x="70" y="58" width="60" height="84" rx="15" fill="#3b82f6"/>',
        wristwatch: '<rect x="82" y="20" width="36" height="30" rx="6" fill="#92400e"/><rect x="82" y="150" width="36" height="30" rx="6" fill="#92400e"/><circle cx="100" cy="100" r="46" fill="#cbd5e1"/><circle cx="100" cy="100" r="38" fill="#f8fafc"/><path d="M100 100V74M100 100l16 8" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>',
        consoles: '<rect x="35" y="80" width="130" height="50" rx="8" fill="#0f172a"/><rect x="48" y="96" width="55" height="6" rx="3" fill="#3b82f6"/><circle cx="142" cy="105" r="8" fill="#2563eb"/>',
        controller: '<path d="M55 70h90c20 0 30 30 33 60 2 18-14 18-24 4l-12-18H58l-12 18c-10 14-26 14-24-4 3-30 13-60 33-60z" fill="#0f172a"/><path d="M70 90v20M60 100h20" stroke="#3b82f6" stroke-width="5"/><circle cx="128" cy="95" r="5" fill="#3b82f6"/><circle cx="142" cy="107" r="5" fill="#60a5fa"/>',
        charger: '<rect x="72" y="50" width="56" height="70" rx="10" fill="#f1f5f9" stroke="#0f172a" stroke-width="5"/><rect x="86" y="30" width="8" height="22" fill="#475569"/><rect x="106" y="30" width="8" height="22" fill="#475569"/><path d="M104 66l-12 20h10l-4 18 14-24h-10z" fill="#2563eb"/>',
        powerbank: '<rect x="62" y="35" width="76" height="130" rx="14" fill="#0f172a"/><rect x="74" y="50" width="52" height="8" rx="4" fill="#3b82f6"/><rect x="74" y="66" width="38" height="8" rx="4" fill="#3b82f6"/><path d="M104 105l-14 24h11l-4 20 17-28h-11z" fill="#60a5fa"/>',
        mouse: '<path d="M100 30c-28 0-42 22-42 52v38c0 28 14 50 42 50s42-22 42-50V82c0-30-14-52-42-52z" fill="#0f172a"/><path d="M100 30v46" stroke="#475569" stroke-width="3"/><rect x="94" y="52" width="12" height="22" rx="6" fill="#3b82f6"/>',
        devices: '<rect x="45" y="70" width="70" height="70" rx="10" fill="#0f172a"/><circle cx="80" cy="105" r="18" fill="#3b82f6"/><rect x="125" y="95" width="35" height="45" rx="8" fill="#334155"/><circle cx="142" cy="110" r="5" fill="#60a5fa"/>'
    };

    function placeholderFor(product) {
        const key = product.image === "charger (3).png" ? "mouse" : product.image.replace(/\s*\(\d+\)|\.png/g, "").trim();
        const icon = ICONS[key] || ICONS.devices;
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f0ff"/><stop offset="1" stop-color="#dbe7fb"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/>' + icon + '</svg>';
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    // If a product image file is missing, swap in the illustration instead
    window.addEventListener("error", e => {
        const img = e.target;
        if (!img || img.tagName !== "IMG" || img.dataset.fallback) return;
        const p = products.find(x => img.getAttribute("src") === window.NOVATECH.imageUrl(x));
        if (!p) return;
        img.dataset.fallback = "1";
        img.src = placeholderFor(p);
    }, true);

    window.NOVATECH = {
        products,
        getProduct: pid => products.find(p => p.id === Number(pid)),
        formatPrice: n => "₦" + Number(n).toLocaleString("en-NG"),
        imageUrl: p => "images/" + encodeURIComponent(p.image).replace(/%2F/g, "/"),
        // Store WhatsApp number, international format with no + or spaces
        whatsappNumber: "2348163811657"
    };
})();
