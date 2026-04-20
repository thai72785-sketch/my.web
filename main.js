// ====== DATA SẢN PHẨM ======
const products = [
    {
        name: "Trà Chanh",
        price: 25000,
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87"
    },
    {
        name: "Cà Phê Sữa",
        price: 30000,
        img: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6"
    },
    {
        name: "Trà Đào",
        price: 25000,
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc"
    }
];

// ====== GIỎ HÀNG ======
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    saveCart();
    renderCart();
    
    showToast("Đã thêm vào giỏ");
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
}

function renderCart() {
    let cartBox = document.getElementById("cart");
    let totalBox = document.getElementById("total");

    cartBox.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartBox.innerHTML = "<p>Chưa có món nào</p>";
        totalBox.innerText = "Tổng: 0đ";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartBox.innerHTML += `
            <div>
        ${item.name}
        <button onclick="changeQuantity(${index}, -1)">➖</button>
        ${item.quantity}
        <button onclick="changeQuantity(${index}, 1)">➕</button>
        x ${item.price.toLocaleString()}đ
        <button onclick="removeItem(${index})">❌</button> 
            </div>
        `;
    });

    totalBox.innerText = "Tổng: " + total.toLocaleString() + "đ";
}

// ====== RENDER MENU ======
function renderProducts() {
    let menu = document.getElementById("menu");
    menu.innerHTML = "";

    products.forEach(p => {
        menu.innerHTML += `
            <div class="card">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>${p.price.toLocaleString()}đ</p>
                <button onclick="addToCart('${p.name}', ${p.price})">
                    thêm vào giỏ
                </button>
            </div>
        `;
    });
}
function showToast(message) {
    let toast = document.getElementById("toast");
    toast.innerText = message;
    toast. style.opacity = 1;
    setTimeout(() => {
        toast.style.opacity = 0;
    }, 2000);
}
function toggleCart() {
    let cartPopup = document.getElementById("cartPopup");
    cartPopup.classList.toggle("active");
}

function searchProduct() {
    let keywword = document.getElementById("search").value.tolowerCase();
    let menu = document.getAnimations("menu");

    menu.innerHTML ="";

    let filtered = products.filter(p => 
        p.name.tolowerCase().includes(keywword)
    );
    filtered.forEach(p => {
        menu.innerHTML += `
        <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()}đ</p>
    <button onclick="addToCart('${p.name}', ${p.price})">
                    thêm vào giỏ
                </button>
            </div>
        `;
    });
}
function placeOrder() {
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();
    if (cart.length === 0) {
        showToast("Giỏ hàng đang trống!");
        return;
    }
    if (!name || !phone || !address) {
        showToast("Vui lòng nhập đầy đủ thông tin!");
        return;
    }
let confirmOrder = confirm("Bạn có chắc chắn muốn đặt hàng?");
if (!confirmOrder) {
    return; // nếu bấm Hủy thì dừng
}
    showToast("Đặt hàng thành công 🎉");
    // reset
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";
}

// ====== CHẠY ======
renderProducts();
renderCart();