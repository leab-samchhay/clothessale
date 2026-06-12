function menue() {
    const menues = document.getElementById("menue");
    if (menues) {
        menues.classList.toggle("hidden");
    }
}

// ===========>> in home product
const products = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fb/ad/57/fbad57cf59bae57a9192f0e9506abbfc.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/0e/95/0d/0e950dc355875f21818b09dcc9cc9285.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fe/83/0b/fe830be11ca14495bc0844b2a3a6f21c.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/71/82/c5/7182c52128e44d9288019fac6f5a9a9a.jpg" },
    { id: 5, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/ac/ff/04/acff04966ccc2fcfdb30a8a9a04782b3.jpg" },
    { id: 6, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/81/b2/eb/81b2ebc66d2e6d67fac2e9b0c39f8eb7.jpg" },
    { id: 7, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg", imgout: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg" },
    { id: 8, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg", imgout: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg" }
];

const bestsale = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fb/ad/57/fbad57cf59bae57a9192f0e9506abbfc.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/0e/95/0d/0e950dc355875f21818b09dcc9cc9285.jpg", imgout: "https://i.pinimg.com/736x/0e/95/0d/0e950dc355875f21818b09dcc9cc9285.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/fe/83/0b/fe830be11ca14495bc0844b2a3a6f21c.jpg", imgout: "https://i.pinimg.com/1200x/fe/83/0b/fe830be11ca14495bc0844b2a3a6f21c.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/71/82/c5/7182c52128e44d9288019fac6f5a9a9a.jpg", imgout: "https://i.pinimg.com/1200x/71/82/c5/7182c52128e44d9288019fac6f5a9a9a.jpg" }
];


// ==========================>> page girls product

const girlsproduct = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/c0/86/5a/c0865aff3ca474fe99e14d04c2758251.jpg", imgout: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/10/4e/c4/104ec4633e5e21b8ee10eaed76f7a35b.jpg", imgout: "https://i.pinimg.com/736x/49/19/a0/4919a067b0a131e484a1cba793a186ac.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/f1/ec/09/f1ec093c81edf6a6d9064d522c390af7.jpg", imgout: "https://i.pinimg.com/736x/6b/9b/73/6b9b73a727d139c0e1f8f62ade76a9f0.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/d0/b6/5b/d0b65bb09f27eb19c23fa2e48d646c38.jpg", imgout: "https://i.pinimg.com/736x/7b/3d/59/7b3d59143f624747ecb328ef85d1ba00.jpg" },
    { id: 5, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/ba/f4/0c/baf40c73e8a8e8dad508d678ae3dfd75.jpg", imgout: "https://i.pinimg.com/736x/d6/0b/79/d60b79b3104c3e72103213a7f558a35f.jpg" },
    { id: 6, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/c0/86/5a/c0865aff3ca474fe99e14d04c2758251.jpg", imgout: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg" },
    { id: 7, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg", imgout: "https://i.pinimg.com/736x/f1/ec/09/f1ec093c81edf6a6d9064d522c390af7.jpg" },
    { id: 8, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/6b/9b/73/6b9b73a727d139c0e1f8f62ade76a9f0.jpg", imgout:  "https://i.pinimg.com/736x/10/4e/c4/104ec4633e5e21b8ee10eaed76f7a35b.jpg" }
];

function rendergirlsproduct() {
    const el = document.getElementById("girlproduct");
    if (!el) return;

    el.innerHTML = girlsproduct.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}



// ==========================>> page boys product

const boysproduct = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fb/ad/57/fbad57cf59bae57a9192f0e9506abbfc.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/0e/95/0d/0e950dc355875f21818b09dcc9cc9285.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fe/83/0b/fe830be11ca14495bc0844b2a3a6f21c.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/71/82/c5/7182c52128e44d9288019fac6f5a9a9a.jpg" },
    { id: 5, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/ac/ff/04/acff04966ccc2fcfdb30a8a9a04782b3.jpg" },
    { id: 6, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/81/b2/eb/81b2ebc66d2e6d67fac2e9b0c39f8eb7.jpg" },
    { id: 7, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg", imgout: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg" },
    { id: 8, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg", imgout: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg" }
];

function renderboysproduct() {
    const el = document.getElementById("boysproduct");
    if (!el) return;

    el.innerHTML = boysproduct.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}

// ==========================>> page men product

const menproduct = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fb/ad/57/fbad57cf59bae57a9192f0e9506abbfc.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/0e/95/0d/0e950dc355875f21818b09dcc9cc9285.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/fe/83/0b/fe830be11ca14495bc0844b2a3a6f21c.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/1200x/71/82/c5/7182c52128e44d9288019fac6f5a9a9a.jpg" },
    { id: 5, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/ac/ff/04/acff04966ccc2fcfdb30a8a9a04782b3.jpg" },
    { id: 6, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0e/3b/09/0e3b09236f8a6f930bfe78c0d2d2bb66.jpg", imgout: "https://i.pinimg.com/736x/81/b2/eb/81b2ebc66d2e6d67fac2e9b0c39f8eb7.jpg" },
    { id: 7, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg", imgout: "https://i.pinimg.com/1200x/0b/69/b5/0b69b5e4478bb8b73d89d036db4cebf6.jpg" },
    { id: 8, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg", imgout: "https://i.pinimg.com/1200x/0f/69/97/0f6997936cddac0e2f71ab7b6e3b1833.jpg" }
];

function rendermenproduct() {
    const el = document.getElementById("menproduct");
    if (!el) return;

    el.innerHTML = menproduct.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}


// ==========================>> page women product

const womenproduct = [
    { id: 1, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/c0/86/5a/c0865aff3ca474fe99e14d04c2758251.jpg", imgout: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg" },
    { id: 2, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/10/4e/c4/104ec4633e5e21b8ee10eaed76f7a35b.jpg", imgout: "https://i.pinimg.com/736x/49/19/a0/4919a067b0a131e484a1cba793a186ac.jpg" },
    { id: 3, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/f1/ec/09/f1ec093c81edf6a6d9064d522c390af7.jpg", imgout: "https://i.pinimg.com/736x/6b/9b/73/6b9b73a727d139c0e1f8f62ade76a9f0.jpg" },
    { id: 4, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/1200x/d0/b6/5b/d0b65bb09f27eb19c23fa2e48d646c38.jpg", imgout: "https://i.pinimg.com/736x/7b/3d/59/7b3d59143f624747ecb328ef85d1ba00.jpg" },
    { id: 5, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/ba/f4/0c/baf40c73e8a8e8dad508d678ae3dfd75.jpg", imgout: "https://i.pinimg.com/736x/d6/0b/79/d60b79b3104c3e72103213a7f558a35f.jpg" },
    { id: 6, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/c0/86/5a/c0865aff3ca474fe99e14d04c2758251.jpg", imgout: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg" },
    { id: 7, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/aa/1c/70/aa1c7039ba562e7757deceae2fb6f123.jpg", imgout: "https://i.pinimg.com/736x/f1/ec/09/f1ec093c81edf6a6d9064d522c390af7.jpg" },
    { id: 8, name: "Dress girls", price: 1000, imageback: "https://i.pinimg.com/736x/6b/9b/73/6b9b73a727d139c0e1f8f62ade76a9f0.jpg", imgout:  "https://i.pinimg.com/736x/10/4e/c4/104ec4633e5e21b8ee10eaed76f7a35b.jpg" }
];

function renderwomenproduct() {
    const el = document.getElementById("womenproduct");
    if (!el) return;

    el.innerHTML = womenproduct.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}

   
// =========================>> PRODUCTS RENDER
function renderProducts() {
    const el = document.getElementById("produce");
    if (!el) return;

    el.innerHTML = products.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}



// =========================>> BEST SALE RENDER
function renderBestSale() {
    const el = document.getElementById("bestsale");
    if (!el) return;

    el.innerHTML = bestsale.map(item => `
        <div class="bg-black/5 text-center pb-3 overflow-hidden shadow-sm">
            <div class="relative w-full h-37 sm:h-52 lg:h-73 overflow-hidden group">

                <img src="${item.imgout}"
                    class="w-full rounded-t-lg cursor-pointer group-hover:scale-110 transition duration-300">

                <img src="${item.imageback}"
                    class="absolute inset-0 opacity-0 cursor-pointer group-hover:opacity-100 transition duration-500 w-full rounded-t-lg">

            </div>

            <h1 class="font-medium text-lg">${item.name}</h1>
            <h4 class="font-medium text-lg text-red-500">${item.price}៛</h4>

            <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.imageback}')"
                class="bg-black/90 cursor-pointer mt-1 hover:bg-red-500 duration-300 px-2 py-1 text-white">
                Add to cart
            </button>
        </div>
    `).join('');
}


   
// =========================>> ADD TO CART
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function setCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cart-count");
    const icon = document.getElementById("cart-icon");

    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? "inline-flex" : "none";
    }

    if (icon && count > 0) {
        icon.classList.add("animate-bounce");
        setTimeout(() => icon.classList.remove("animate-bounce"), 500);
    }
}

function addToCart(id, name, price, imageback) {
    const cart = getCart();
    const exist = cart.find(item => item.id === id);

    if (exist) {
        exist.qty += 1;
    } else {
        cart.push({
            id,
            name,
            price,
            imageback,
            qty: 1
        });
    }

    setCart(cart);
    renderCartItems();
    renderCartCount();

    alert(`${name} added to cart`);
}


   
// =========================>> DELETE ITEM
function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    setCart(cart);
    renderCartItems();
    renderCartCount();
}

function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.qty = Math.max(1, item.qty + delta);
    setCart(cart);
    renderCartItems();
    renderCartCount();
}

function chackout(){
    localStorage.removeItem("cart");

    renderCartItems();
    renderCartCount();
    alert("Oder Successfull!!")

}

   
// =========================>> CART RENDER (FIXED CLEAN)
function renderCartItems() {
    const el = document.getElementById("cartadd");
    if (!el) return;

    const cart = getCart();

    if (cart.length === 0) {
        el.innerHTML = `
            <div class="text-center p-6">
                <h2 class="text-2xl font-bold">Your Cart</h2>
                <p class="text-gray-500 mt-2">Cart is empty</p>
            </div>
        `;
        return;
    }

    let total = 0;

    el.innerHTML = `
        <h2 class="text-2xl font-bold mb-4">Shopping Cart</h2>

        ${cart.map(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;

            return `
                <div class="border p-4 mb-3 rounded bg-black/10 flex flex-col md:flex-row justify-between items-center gap-4">

                    <div class="flex gap-3 items-center">
                        <img src="${item.imageback}" class="w-20 rounded cursor-pointer">
                        <div>
                            <h3 class="font-bold">${item.name}</h3>
                            <div class="flex items-center gap-2 mt-2">
                                <button onclick="changeQty(${item.id}, -1)" class="bg-gray-200 text-black cursor-pointer px-3 py-1 rounded hover:bg-gray-300">-</button>
                                <span class="px-3 py-1 border border-gray-300 rounded">${item.qty}</span>
                                <button onclick="changeQty(${item.id}, 1)" class="bg-gray-200 text-black cursor-pointer px-3 py-1 rounded hover:bg-gray-300">+</button>
                            </div>
                            <p class="text-red-500 font-semibold mt-2">${itemTotal}៛</p>
                        </div>
                    </div>

                    <button onclick="removeItem(${item.id})"
                        class="bg-red-500 text-white cursor-pointer px-3 py-1 rounded hover:bg-red-600">
                        Delete
                    </button>
                </div>
            `;
        }).join('')}

        <div class="flex flex-col md:flex-row justify-between mt-5 gap-4">
            <div class="flex gap-4 text-xl font-bold">
                <div>Total:</div>
                <div>${total}៛</div>
            </div>
            <div>
                <button onclick="chackout()" class="bg-green-500 cursor-pointer text-white hover:bg-red-600 transition duration-300 px-3 py-1 rounded">
                    <a href="index.html">Checkout</a>
                </button>
            </div>
        </div>
    `;
}

// function closeModal(){
//     const toggle = document.getElementById('login')
//     toggle.classList.toggle('hidden')
// }
function togglePassword() {
    const pass = document.getElementById("password");

    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}
//  =========================>> INIT
window.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderBestSale();
    renderCartItems();
    renderCartCount();
    rendergirlsproduct();
    renderboysproduct();
    renderwomenproduct();
    rendermenproduct();
    togglePassword();
   
});