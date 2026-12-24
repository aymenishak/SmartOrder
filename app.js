const seedOrders = [
    {
        id: "SO-1028",
        name: "Sarah Benali",
        phone: "0551 24 18 90",
        address: "Hai El Badr",
        wilaya: "Algiers",
        product: "Everyday Sneakers",
        qty: 1,
        price: 6200,
        variant: "White / 38",
        date: "2026-12-23",
        status: "Pending Confirmation",
        notes: "Call before delivery"
    },
    {
        id: "SO-1027",
        name: "Yacine Amrani",
        phone: "0662 18 40 21",
        address: "Akid Lotfi",
        wilaya: "Oran",
        product: "Wireless Earbuds",
        qty: 2,
        price: 3400,
        variant: "Black",
        date: "2026-12-23",
        status: "Confirmed",
        notes: ""
    },
    {
        id: "SO-1026",
        name: "Lina Haddad",
        phone: "0770 31 22 14",
        address: "Centre ville",
        wilaya: "Blida",
        product: "Classic Backpack",
        qty: 1,
        price: 4800,
        variant: "Sand",
        date: "2026-12-22",
        status: "Delivered",
        notes: ""
    },
    {
        id: "SO-1025",
        name: "Amine Kaci",
        phone: "0550 11 87 62",
        address: "Rue des Frères",
        wilaya: "Chlef",
        product: "Everyday Sneakers",
        qty: 1,
        price: 6200,
        variant: "Black / 42",
        date: "2026-12-22",
        status: "Preparing",
        notes: ""
    },
    {
        id: "SO-1024",
        name: "Meriem Saadi",
        phone: "0661 90 45 30",
        address: "Hai Sabah",
        wilaya: "Oran",
        product: "Wireless Earbuds",
        qty: 1,
        price: 3400,
        variant: "White",
        date: "2026-12-21",
        status: "Shipped",
        notes: ""
    },
    {
        id: "SO-1023",
        name: "Omar Belkacem",
        phone: "0790 14 63 28",
        address: "El Harrach",
        wilaya: "Algiers",
        product: "Classic Backpack",
        qty: 2,
        price: 4800,
        variant: "Black",
        date: "2026-12-21",
        status: "Delivered",
        notes: ""
    },
    {
        id: "SO-1022",
        name: "Nour Bensaid",
        phone: "0555 77 13 09",
        address: "Centre",
        wilaya: "Tipaza",
        product: "Everyday Sneakers",
        qty: 1,
        price: 6200,
        variant: "Grey / 39",
        date: "2026-12-20",
        status: "Cancelled",
        notes: "Customer cancelled"
    },
    {
        id: "SO-1021",
        name: "Riad Mansouri",
        phone: "0668 02 71 55",
        address: "Beni Mered",
        wilaya: "Blida",
        product: "Wireless Earbuds",
        qty: 1,
        price: 3400,
        variant: "Black",
        date: "2026-12-20",
        status: "Delivered",
        notes: ""
    },
    {
        id: "SO-1020",
        name: "Imane Cherif",
        phone: "0771 56 29 11",
        address: "Bir El Djir",
        wilaya: "Oran",
        product: "Classic Backpack",
        qty: 1,
        price: 4800,
        variant: "Olive",
        date: "2026-12-19",
        status: "New",
        notes: ""
    },
    {
        id: "SO-1019",
        name: "Walid Ferhat",
        phone: "0558 30 12 66",
        address: "Didouche Mourad",
        wilaya: "Constantine",
        product: "Everyday Sneakers",
        qty: 1,
        price: 6200,
        variant: "White / 41",
        date: "2026-12-19",
        status: "Delivered",
        notes: ""
    },
    {
        id: "SO-1018",
        name: "Aya Toumi",
        phone: "0660 91 25 44",
        address: "Tizi Ouzou Centre",
        wilaya: "Tizi Ouzou",
        product: "Wireless Earbuds",
        qty: 1,
        price: 3400,
        variant: "White",
        date: "2026-12-18",
        status: "Confirmed",
        notes: ""
    },
    {
        id: "SO-1017",
        name: "Karim Saouli",
        phone: "0799 16 03 82",
        address: "Sétif Centre",
        wilaya: "Setif",
        product: "Classic Backpack",
        qty: 1,
        price: 4800,
        variant: "Sand",
        date: "2026-12-18",
        status: "Delivered",
        notes: ""
    }
];

const KEY = "smartorder_demo_orders_v1";

let orders = loadOrders();
let activeFilter = "All";


function loadOrders() {
    try {
        const v = JSON.parse(localStorage.getItem(KEY));

        return Array.isArray(v)
            ? v
            : structuredClone(seedOrders);

    } catch {
        return structuredClone(seedOrders);
    }
}


function save() {
    localStorage.setItem(KEY, JSON.stringify(orders));

    renderAll();
}


function money(n) {
    return Number(n || 0).toLocaleString("en-US") + " DZD";
}


function initials(name) {
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map(x => x[0] || "")
        .join("")
        .toUpperCase();
}


function statusClass(s) {
    return "status-" + s.toLowerCase().replaceAll(" ", "-");
}


function escapeHtml(s) {
    return String(s ?? "").replace(
        /[&<>"']/g,
        c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c])
    );
}


function customerCell(o) {
    return `
        <div class="customer-cell">
            <span class="mini-avatar">
                ${initials(escapeHtml(o.name))}
            </span>
            <strong>${escapeHtml(o.name)}</strong>
        </div>
    `;
}


function row(o, withCheck = false) {
    return `
        <tr>
            ${withCheck
                ? '<td><input type="checkbox" aria-label="Select order"></td>'
                : ''
            }

            <td>
                <span class="order-id">
                    ${escapeHtml(o.id)}
                </span>
            </td>

            <td>${customerCell(o)}</td>

            <td>
                <span class="product-cell">
                    ${escapeHtml(o.product)}
                </span>
            </td>

            <td>${escapeHtml(o.date)}</td>

            <td>
                <strong>${money(o.price * o.qty)}</strong>
            </td>

            <td>
                <span class="status ${statusClass(o.status)}">
                    ${escapeHtml(o.status)}
                </span>
            </td>

            <td>
                <button
                    class="row-actions"
                    data-edit="${escapeHtml(o.id)}"
                    title="Edit order"
                >✎</button>

                <button
                    class="row-actions"
                    data-delete="${escapeHtml(o.id)}"
                    title="Delete order"
                >×</button>
            </td>
        </tr>
    `;
}


function renderRecent() {
    document.getElementById("recentRows").innerHTML =
        [...orders]
            .sort((a, b) => b.date.localeCompare(a.date))
            .slice(0, 5)
            .map(o => row(o))
            .join("")
        || '<tr><td colspan="7">No orders yet.</td></tr>';
}


function renderOrders() {
    let list = [...orders];

    const q = (
        document.getElementById("orderSearch")?.value || ""
    ).toLowerCase();

    if (activeFilter !== "All") {
        list = list.filter(o => o.status === activeFilter);
    }

    if (q) {
        list = list.filter(o =>
            [o.id, o.name, o.phone, o.product]
                .some(x => String(x).toLowerCase().includes(q))
        );
    }

    const sort =
        document.getElementById("sortOrders")?.value || "newest";

    list.sort((a, b) =>
        sort === "oldest"
            ? a.date.localeCompare(b.date)
            : sort === "amount"
                ? (b.price * b.qty - a.price * a.qty)
                : b.date.localeCompare(a.date)
    );

    document.getElementById("ordersRows").innerHTML =
        list.map(o => row(o, true)).join("")
        || `
            <tr>
                <td colspan="8" style="text-align:center;padding:30px;color:#aaa">
                    No matching orders found.
                </td>
            </tr>
        `;

    document.getElementById("resultsCount").textContent =
        `Showing ${list.length} of ${orders.length} orders`;

    document.getElementById("tabAll").textContent = orders.length;

    document.getElementById("navOrderCount").textContent = orders.length;
}


function renderStats() {
    const total = orders.length;

    const del = orders.filter(
        o => o.status === "Delivered"
    ).length;

    const cancel = orders.filter(
        o => o.status === "Cancelled"
    ).length;

    const progress = orders.filter(
        o => !["Delivered", "Cancelled"].includes(o.status)
    ).length;

    const pending = orders.filter(
        o => ["New", "Pending Confirmation"].includes(o.status)
    ).length;

    const rev = orders
        .filter(o => o.status !== "Cancelled")
        .reduce((s, o) => s + o.price * o.qty, 0);

    document.getElementById("statTotal").textContent =
        128 + total - seedOrders.length;

    document.getElementById("statPending").textContent = pending;

    document.getElementById("statCompleted").textContent =
        94 + del - seedOrders.filter(
            o => o.status === "Delivered"
        ).length;

    document.getElementById("statRevenue").innerHTML =
        rev.toLocaleString("en-US") + ' <small>DZD</small>';

    document.getElementById("donutTotal").textContent = total;

    document.getElementById("legendDelivered").textContent = del;

    document.getElementById("legendProgress").textContent = progress;

    document.getElementById("legendCancelled").textContent = cancel;
}


function renderCustomers() {
    const q = (
        document.getElementById("customerSearch")?.value || ""
    ).toLowerCase();

    const map = {};

    orders.forEach(o => {
        const k = o.phone;

        map[k] ??= {
            ...o,
            count: 0,
            total: 0
        };

        map[k].count++;
        map[k].total += o.price * o.qty;
    });

    const list = Object.values(map).filter(c =>
        [c.name, c.phone, c.wilaya]
            .some(x => String(x).toLowerCase().includes(q))
    );

    document.getElementById("customerRows").innerHTML =
        list.map(c => `
            <tr>
                <td>${customerCell(c)}</td>
                <td>${escapeHtml(c.phone)}</td>
                <td>${escapeHtml(c.wilaya || "—")}</td>
                <td><strong>${c.count}</strong></td>
                <td><strong>${money(c.total)}</strong></td>
            </tr>
        `).join("")
        || '<tr><td colspan="5">No customers found.</td></tr>';
}


function renderProducts() {
    const products = [
        {
            name: "Everyday Sneakers",
            cat: "Footwear · 3 variants",
            price: 6200,
            emoji: "👟"
        },
        {
            name: "Wireless Earbuds",
            cat: "Electronics · 2 variants",
            price: 3400,
            emoji: "🎧"
        },
        {
            name: "Classic Backpack",
            cat: "Accessories · 3 variants",
            price: 4800,
            emoji: "🎒"
        }
    ];

    document.getElementById("productGrid").innerHTML =
        products.map(p => `
            <article class="product-card">
                <div class="product-visual">${p.emoji}</div>

                <h3>${p.name}</h3>

                <p>${p.cat}</p>

                <div class="product-meta">
                    <strong>${money(p.price)}</strong>

                    <span>
                        ${orders.filter(o => o.product === p.name).length}
                        orders
                    </span>
                </div>
            </article>
        `).join("");
}


function renderAll() {
    renderRecent();
    renderOrders();
    renderStats();
    renderCustomers();
    renderProducts();
}


function showPage(page) {
    document.querySelectorAll(".page").forEach(p =>
        p.classList.toggle("active", p.id === "page-" + page)
    );

    document.querySelectorAll(".nav-item[data-page]").forEach(b =>
        b.classList.toggle("active", b.dataset.page === page)
    );

    const label = {
        dashboard: "Dashboard",
        orders: "All orders",
        customers: "Customers",
        products: "Products",
        analytics: "Analytics",
        settings: "Settings"
    }[page] || "Dashboard";

    document.getElementById("crumb").textContent = label;

    document.getElementById("sidebar").classList.remove("open");

    window.scrollTo(0, 0);
}


document.querySelectorAll(".nav-item[data-page]").forEach(b =>
    b.addEventListener("click", () => showPage(b.dataset.page))
);


document.querySelectorAll("[data-goto]").forEach(b =>
    b.addEventListener("click", () => showPage(b.dataset.goto))
);


function openModal(order) {
    document.getElementById("orderForm").reset();

    document.getElementById("editId").value = order?.id || "";

    document.getElementById("modalTitle").textContent =
        order ? "Edit order" : "Create new order";

    if (order) {
        document.getElementById("customerName").value = order.name;

        document.getElementById("customerPhone").value = order.phone;

        document.getElementById("customerAddress").value =
            order.address || "";

        document.getElementById("customerWilaya").value =
            order.wilaya || "";

        document.getElementById("productName").value = order.product;

        document.getElementById("quantity").value = order.qty;

        document.getElementById("unitPrice").value = order.price;

        document.getElementById("variant").value =
            order.variant || "";

        document.getElementById("orderStatus").value = order.status;

        document.getElementById("orderNotes").value =
            order.notes || "";
    }

    updateTotal();

    document.getElementById("orderModal").classList.add("open");
}


function closeModal() {
    document.getElementById("orderModal").classList.remove("open");
}


function updateTotal() {
    const q =
        Number(document.getElementById("quantity").value) || 0;

    const p =
        Number(document.getElementById("unitPrice").value) || 0;

    document.getElementById("totalAmount").value = money(q * p);
}


["quantity", "unitPrice"].forEach(id =>
    document.getElementById(id).addEventListener("input", updateTotal)
);


["quickAdd", "addOrderBtn"].forEach(id =>
    document.getElementById(id).addEventListener(
        "click",
        () => openModal()
    )
);


["closeModal", "cancelModal"].forEach(id =>
    document.getElementById(id).addEventListener("click", closeModal)
);


document.getElementById("orderModal").addEventListener("click", e => {
    if (e.target.id === "orderModal") {
        closeModal();
    }
});


document.getElementById("orderForm").addEventListener("submit", e => {
    e.preventDefault();

    const edit = document.getElementById("editId").value;

    const q = Number(
        document.getElementById("quantity").value
    );

    const price = Number(
        document.getElementById("unitPrice").value
    );

    if (q < 1 || price < 0) {
        alert("Please enter a valid quantity and price.");
        return;
    }

    const data = {
        id: edit || "SO-" + (1029 + orders.length - seedOrders.length),

        name: document.getElementById("customerName").value.trim(),

        phone: document.getElementById("customerPhone").value.trim(),

        address: document.getElementById("customerAddress").value.trim(),

        wilaya: document.getElementById("customerWilaya").value,

        product: document.getElementById("productName").value.trim(),

        qty: q,
        price: price,

        variant: document.getElementById("variant").value.trim(),

        status: document.getElementById("orderStatus").value,

        notes: document.getElementById("orderNotes").value.trim(),

        date: edit
            ? (
                orders.find(o => o.id === edit)?.date
                || new Date().toISOString().slice(0, 10)
            )
            : new Date().toISOString().slice(0, 10)
    };

    if (edit) {
        orders = orders.map(o => o.id === edit ? data : o);
    } else {
        orders.unshift(data);
    }

    save();

    closeModal();

    showToast(edit ? "Order updated" : "Order created");
});


document.addEventListener("click", e => {
    const edit = e.target.closest("[data-edit]");

    if (edit) {
        const o = orders.find(x => x.id === edit.dataset.edit);

        if (o) {
            openModal(o);
        }
    }

    const del = e.target.closest("[data-delete]");

    if (del) {
        const o = orders.find(x => x.id === del.dataset.delete);

        if (
            o &&
            confirm(
                `Delete ${o.id}? This only removes it from this browser's demo data.`
            )
        ) {
            orders = orders.filter(x => x.id !== o.id);

            save();

            showToast("Order deleted");
        }
    }
});


document.getElementById("statusTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-filter]");

    if (!b) {
        return;
    }

    activeFilter = b.dataset.filter;

    document.querySelectorAll(".tab").forEach(t =>
        t.classList.toggle("active", t === b)
    );

    renderOrders();
});


document.getElementById("orderSearch").addEventListener(
    "input",
    renderOrders
);


document.getElementById("sortOrders").addEventListener(
    "change",
    renderOrders
);


document.getElementById("customerSearch").addEventListener(
    "input",
    renderCustomers
);


document.getElementById("resetData").addEventListener("click", () => {
    if (
        confirm(
            "Restore the original sample orders? Your local demo changes will be lost."
        )
    ) {
        orders = structuredClone(seedOrders);

        save();

        showToast("Demo data restored");
    }
});


document.getElementById("mobileMenu").addEventListener("click", () =>
    document.getElementById("sidebar").classList.toggle("open")
);


let toastTimer;


function showToast(msg) {
    const t = document.getElementById("toast");

    t.querySelector("strong").textContent = msg;

    t.querySelector("small").textContent =
        "Changes saved in this browser.";

    t.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(
        () => t.classList.remove("show"),
        2600
    );
}


renderAll();