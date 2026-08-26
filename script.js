/* =========================================================
   DEF / UREA MART
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   SETTINGS
========================================================= */

const WHATSAPP = "919004130508";


let cart = JSON.parse(
  localStorage.getItem("defCart") || "[]"
);


let wishlist = JSON.parse(
  localStorage.getItem("defWishlist") || "[]"
);


let currentFilter = "all";



/* =========================================================
   PRODUCT DATABASE

   IMPORTANT:
   PRODUCT IMAGES ARE HERE.

   Put your actual images inside:

   media/products/

========================================================= */

const products = [

  {
    id: "tata-def",

    brand: "Tata",

    title: "Tata-Compatible DEF / AdBlue",

    desc:
      "Diesel Exhaust Fluid for applicable Tata vehicle applications.",

    category: "vehicle",

    image:
      "media/products/tata-def.png",

    capacities: [
      10,
      20,
      210,
      1000
    ],

    base: 520
  },


  {
    id: "ashok-def",

    brand: "Ashok Leyland",

    title: "Ashok Leyland-Compatible DEF",

    desc:
      "DEF solution for applicable commercial vehicle applications.",

    category: "vehicle",

    image:
      "media/products/ashok-leyland-def.png",

    capacities: [
      10,
      20,
      
      210,
      1000
    ],

    base: 515
  },


  {
    id: "eicher-def",

    brand: "Eicher",

    title: "Eicher-Compatible DEF / AdBlue",

    desc:
      "DEF solution for applicable Eicher vehicle applications.",

    category: "vehicle",

    image:
      "media/products/eicher-def.png",

    capacities: [
      10,
      20,
      
      210,
      1000
    ],

    base: 525
  },


  {
    id: "bharatbenz-def",

    brand: "BharatBenz",

    title: "BharatBenz-Compatible DEF",

    desc:
      "Diesel Exhaust Fluid for applicable BharatBenz applications.",

    category: "vehicle",

    image:
      "media/products/bharatbenz-def.png",

    capacities: [
      10,
      20,
      
      210,
      1000
    ],

    base: 530
  },


  {
    id: "mahindra-def",

    brand: "Mahindra",

    title: "Mahindra-Compatible DEF",

    desc:
      "DEF solution for applicable Mahindra vehicle applications.",

    category: "vehicle",

    image:
      "media/products/mahindra-def.png",

    capacities: [
      10,
      20,
      
      210,
      1000
    ],

    base: 525
  },


  {
    id: "force-def",

    brand: "Force",

    title: "Force-Compatible DEF / AdBlue",

    desc:
      "DEF solution for applicable Force vehicle applications.",

    category: "vehicle",

    image:
      "media/products/force-def.png",

    capacities: [
      10,
      20,
      
      210,
      1000
    ],

    base: 520
  },


  /* =======================================================
     210 L BARREL
  ======================================================== */

  {
    id: "barrel-210",

    brand: "Bulk",

    title: "DEF / AdBlue — 210 L Barrel",

    desc:
      "For transporters, fleets, workshops and commercial users.",

    category: "bulk",

    image:
      "media/products/def-210l-barrel.png",

    capacities: [
      210
    ],

    base: 4200
  },


  /* =======================================================
     1000 L IBC
  ======================================================== */

  {
    id: "ibc-1000",

    brand: "Bulk",

    title: "DEF / AdBlue — 1000 L IBC",

    desc:
      "High-volume DEF supply for commercial and industrial requirements.",

    category: "bulk",

    image:
      "media/products/def-1000l-ibc.png",

    capacities: [
      1000
    ],

    base: 18500
  }

];



/* =========================================================
   FINAL PRICING SYSTEM
========================================================= */

function unitPrice(product, capacity, qty = 1) {

  qty = Math.max(1, Number(qty) || 1);

  /* 10 L — ALL BRANDS SAME PRICE */
  if (capacity === 10) {
    if (qty >= 101) return 529;
    if (qty >= 51) return 599;
    if (qty >= 26) return 649;
    return 799;
  }

  /* 20 L — ALL BRANDS SAME PRICE */
  if (capacity === 20) {
    if (qty >= 101) return 980;
    if (qty >= 51) return 1025;
    if (qty >= 26) return 1199;
    return 1400;
  }

  /* 210 L BARREL */
  if (capacity === 210) {
    if (qty >= 11) return 6300;
    if (qty >= 6) return 7350;
    return 8400;
  }

  /* 1000 L IBC */
  if (capacity === 1000) {
    if (qty >= 2) return 30000;
    return 40000;
  }

  return 0;
}


/* =========================================================
   MONEY FORMAT
========================================================= */

function money(number) {

  return (
    "₹" +
    Math.round(number)
      .toLocaleString("en-IN")
  );

}



/* =========================================================
   CAPACITY LABEL
========================================================= */

function capacityLabel(capacity) {

  if (capacity === 210) {
    return "210 L Barrel";
  }

  if (capacity === 1000) {
    return "1000 L IBC";
  }

  return `${capacity} L`;

}



/* =========================================================
   PRODUCT FILTER / RENDER
========================================================= */

function renderProducts(
  filter = "all"
) {

  const grid =
    document.getElementById(
      "productGrid"
    );


  if (!grid) {
    return;
  }


  const list =
    filter === "all"
      ? products
      : products.filter(
          product =>
            product.category === filter
        );


  grid.innerHTML =
    list
      .map(
        product =>
          productHTML(product)
      )
      .join("");


  bindProductEvents();

}



/* =========================================================
   PRODUCT CARD
========================================================= */

function productHTML(product) {

  const wished =
    wishlist.includes(product.id);


  const defaultCapacity =
    product.capacities[0];


  const capacityOptions =
    product.capacities
      .map(
        capacity => {

          return `
            <option value="${capacity}">
              ${capacityLabel(capacity)}
            </option>
          `;

        }
      )
      .join("");


  return `

    <article
      class="product-card"
      data-category="${product.category}"
      data-id="${product.id}"
    >


      <!-- =================================================
           REAL PRODUCT IMAGE
      ================================================== -->

      <div class="product-photo">


        <img
          class="product-image"
          src="${product.image}"
          alt="${product.title}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        >


        <!-- FALLBACK IF IMAGE IS MISSING -->

        <div
          class="photo-placeholder"
          style="display:none;"
        >

          <strong>
            DEF
          </strong>

          <small>
            ${
              defaultCapacity === 1000
                ? "1 KL IBC"
                : defaultCapacity + " L"
            }
          </small>

        </div>


        <!-- WISHLIST -->

        <button
          class="wish ${
            wished ? "active" : ""
          }"
          data-wish="${product.id}"
          title="Wishlist"
          type="button"
        >

          ${
            wished
              ? "♥"
              : "♡"
          }

        </button>


      </div>



      <!-- =================================================
           PRODUCT INFORMATION
      ================================================== -->

      <div class="product-body">


        <div class="product-brand">
          ${product.brand}
        </div>


        <h3 class="product-title">
          ${product.title}
        </h3>


        <p class="product-desc">
          ${product.desc}
        </p>



        <!-- CONTROLS -->

        <div class="product-controls">


          <!-- CAPACITY -->

          <div class="control">

            <label>
              Capacity
            </label>

            <select class="capacity">

              ${capacityOptions}

            </select>

          </div>



          <!-- QUANTITY -->

          <div class="control">

            <label>
              Quantity
            </label>


            <div class="qty-control">

              <button
                class="minus"
                type="button"
                aria-label="Decrease quantity"
              >
                −
              </button>


              <input
                class="qty"
                type="number"
                min="1"
                value="1"
                aria-label="Quantity"
              >


              <button
                class="plus"
                type="button"
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>


        </div>



        <!-- PRICE -->

        <div class="price-row">

          <div>

            <small>
              Unit price
            </small>

            <span class="price">
              ₹0
            </span>

          </div>


          <span class="unit-price">
            Quantity pricing
          </span>

        </div>



        <!-- ADD CART -->

        <button
          class="add-btn"
          type="button"
        >
          Add to Cart
        </button>


      </div>

    </article>

  `;

}



/* =========================================================
   PRODUCT EVENTS
========================================================= */

function bindProductEvents() {

  document
    .querySelectorAll(".product-card")
    .forEach(card => {


      const product =
        products.find(
          item =>
            item.id ===
            card.dataset.id
        );


      if (!product) {
        return;
      }


      const capacity =
        card.querySelector(
          ".capacity"
        );


      const quantity =
        card.querySelector(
          ".qty"
        );


      const price =
        card.querySelector(
          ".price"
        );



      /* UPDATE PRICE */

      function updatePrice() {

        let qty =
          Number(quantity.value);


        if (!qty || qty < 1) {
          qty = 1;
        }


        quantity.value = qty;


        price.textContent =
          money(
            unitPrice(
              product,
              Number(capacity.value),
              qty
            )
          );

      }



      /* CAPACITY */

      capacity.addEventListener(
        "change",
        updatePrice
      );



      /* QUANTITY INPUT */

      quantity.addEventListener(
        "input",
        updatePrice
      );



      /* MINUS */

      card
        .querySelector(".minus")
        .addEventListener(
          "click",
          () => {

            quantity.value =
              Math.max(
                1,
                (Number(quantity.value) || 1) - 1
              );

            updatePrice();

          }
        );



      /* PLUS */

      card
        .querySelector(".plus")
        .addEventListener(
          "click",
          () => {

            quantity.value =
              (Number(quantity.value) || 1) + 1;

            updatePrice();

          }
        );



      /* ADD TO CART */

      card
        .querySelector(".add-btn")
        .addEventListener(
          "click",
          () => {

            addToCart(
              product,
              Number(capacity.value),
              Math.max(
                1,
                Number(quantity.value) || 1
              )
            );

          }
        );



      /* WISHLIST */

      card
        .querySelector(".wish")
        .addEventListener(
          "click",
          () => {

            toggleWishlist(
              product.id
            );

          }
        );



      updatePrice();

    });

}



/* =========================================================
   ADD TO CART
========================================================= */

function addToCart(
  product,
  capacity,
  quantity
) {

  const key =
    `${product.id}-${capacity}`;


  const existing =
    cart.find(
      item =>
        item.key === key
    );


  if (existing) {

    existing.qty += quantity;


    existing.price =
      unitPrice(
        product,
        capacity,
        existing.qty
      );

  }


  else {

    cart.push({

      key,

      id:
        product.id,

      brand:
        product.brand,

      title:
        product.title,

      image:
        product.image,

      capacity,

      qty:
        quantity,

      price:
        unitPrice(
          product,
          capacity,
          quantity
        )

    });

  }


  saveCart();

  renderCart();

  openCart();

  toast(
    "Added to cart"
  );

}



/* =========================================================
   BULK ORDER
========================================================= */

function addBulkOrder() {

  const brand =
    document.getElementById(
      "bulkBrand"
    ).value;


  const capacity =
    Number(
      document.getElementById(
        "bulkCapacity"
      ).value
    );


  const quantity =
    Math.max(
      1,
      Number(
        document.getElementById(
          "bulkQty"
        ).value
      ) || 1
    );


  const bulkProduct = {

    id:
      `bulk-${brand}-${capacity}`,

    brand,

    title:
      `${brand} DEF / AdBlue Bulk Order`,

    category:
      capacity >= 210
        ? "bulk"
        : "vehicle",

    image:
      capacity === 1000
        ? "media/products/def-1000l-ibc.jpg"
        : capacity === 210
          ? "media/products/def-210l-barrel.jpg"
          : "media/products/tata-def.jpg",

    base:
      capacity === 1000
        ? 18500
        : capacity === 210
          ? 4200
          : 520

  };


  addToCart(
    bulkProduct,
    capacity,
    quantity
  );

}



/* =========================================================
   SAVE CART
========================================================= */

function saveCart() {

  localStorage.setItem(
    "defCart",
    JSON.stringify(cart)
  );


  updateCounts();

}



/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlist() {

  localStorage.setItem(
    "defWishlist",
    JSON.stringify(wishlist)
  );


  updateCounts();

}



/* =========================================================
   HEADER COUNTERS
========================================================= */

function updateCounts() {

  const cartCount =
    document.getElementById(
      "cartCount"
    );


  const wishlistCount =
    document.getElementById(
      "wishlistCount"
    );


  if (cartCount) {

    cartCount.textContent =
      cart.reduce(
        (total, item) =>
          total + item.qty,
        0
      );

  }


  if (wishlistCount) {

    wishlistCount.textContent =
      wishlist.length;

  }

}



/* =========================================================
   WISHLIST
========================================================= */

function toggleWishlist(id) {

  if (
    wishlist.includes(id)
  ) {

    wishlist =
      wishlist.filter(
        item =>
          item !== id
      );


    toast(
      "Removed from wishlist"
    );

  }


  else {

    wishlist.push(id);


    toast(
      "Added to wishlist"
    );

  }


  saveWishlist();


  renderProducts(
    currentFilter
  );

}



/* =========================================================
   CART RENDER
========================================================= */

function renderCart() {

  const items =
    document.getElementById(
      "cartItems"
    );


  const empty =
    document.getElementById(
      "cartEmpty"
    );


  const footer =
    document.getElementById(
      "cartFooter"
    );


  if (
    !items ||
    !empty ||
    !footer
  ) {
    return;
  }



  /* EMPTY */

  if (!cart.length) {

    items.innerHTML = "";

    empty.style.display =
      "block";

    footer.classList.remove(
      "show"
    );

    return;

  }



  empty.style.display =
    "none";


  footer.classList.add(
    "show"
  );



  /* ITEMS */

  items.innerHTML =
    cart
      .map(
        (item, index) => {


          const capacityText =
            capacityLabel(
              item.capacity
            );


          return `

            <div class="cart-item">


              <div class="mini-photo">

                <img
                  src="${item.image || ""}"
                  alt=""
                  onerror="this.style.display='none';"
                >

              </div>



              <div>

                <h4>
                  ${item.title}
                </h4>


                <small>
                  ${capacityText}
                </small>


                <div class="cart-qty">


                  <button
                    type="button"
                    data-cart-minus="${index}"
                  >
                    −
                  </button>


                  <span>
                    ${item.qty}
                  </span>


                  <button
                    type="button"
                    data-cart-plus="${index}"
                  >
                    +
                  </button>


                  <button
                    class="remove"
                    type="button"
                    data-remove="${index}"
                  >
                    Remove
                  </button>


                </div>

              </div>


              <div class="cart-item-price">

                ${money(
                  item.price *
                  item.qty
                )}

              </div>


            </div>

          `;

        }
      )
      .join("");



  /* SUBTOTAL */

  const subtotal =
    cart.reduce(
      (total, item) =>
        total +
        item.price *
        item.qty,
      0
    );


  document.getElementById(
    "cartSubtotal"
  ).textContent =
    money(subtotal);



  /* MINUS */

  items
    .querySelectorAll(
      "[data-cart-minus]"
    )
    .forEach(button => {

      button.onclick =
        () => {

          changeCartQty(
            Number(
              button.dataset.cartMinus
            ),
            -1
          );

        };

    });



  /* PLUS */

  items
    .querySelectorAll(
      "[data-cart-plus]"
    )
    .forEach(button => {

      button.onclick =
        () => {

          changeCartQty(
            Number(
              button.dataset.cartPlus
            ),
            1
          );

        };

    });



  /* REMOVE */

  items
    .querySelectorAll(
      "[data-remove]"
    )
    .forEach(button => {

      button.onclick =
        () => {

          cart.splice(
            Number(
              button.dataset.remove
            ),
            1
          );


          saveCart();

          renderCart();

          toast(
            "Item removed"
          );

        };

    });

}



/* =========================================================
   CHANGE CART QUANTITY
========================================================= */

function changeCartQty(
  index,
  difference
) {

  if (!cart[index]) {
    return;
  }


  cart[index].qty =
    Math.max(
      0,
      cart[index].qty +
      difference
    );


  /* REMOVE */

  if (
    cart[index].qty === 0
  ) {

    cart.splice(
      index,
      1
    );

  }


  else {

    const product =
      products.find(
        item =>
          item.id ===
          cart[index].id
      );


    if (product) {

      cart[index].price =
        unitPrice(
          product,
          cart[index].capacity,
          cart[index].qty
        );

    }

  }


  saveCart();

  renderCart();

}



/* =========================================================
   OPEN CART
========================================================= */

function openCart() {

  const drawer =
    document.getElementById(
      "cartDrawer"
    );


  if (!drawer) {
    return;
  }


  drawer.classList.add(
    "open"
  );


  drawer.setAttribute(
    "aria-hidden",
    "false"
  );


  document.body.style.overflow =
    "hidden";

}



/* =========================================================
   CLOSE CART
========================================================= */

function closeCart() {

  const drawer =
    document.getElementById(
      "cartDrawer"
    );


  if (!drawer) {
    return;
  }


  drawer.classList.remove(
    "open"
  );


  drawer.setAttribute(
    "aria-hidden",
    "true"
  );


  document.body.style.overflow =
    "";

}



/* =========================================================
   WHATSAPP CHECKOUT
========================================================= */

function checkoutWhatsApp() {

  if (!cart.length) {

    toast(
      "Your cart is empty"
    );

    return;

  }


  const orderLines =
    cart.map(
      (item, index) => {

        return (
          `${index + 1}. ` +
          `${item.title} | ` +
          `${capacityLabel(item.capacity)} | ` +
          `Qty: ${item.qty} | ` +
          `${money(
            item.price *
            item.qty
          )}`
        );

      }
    );


  const total =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
        item.qty,
      0
    );


  const message =

`Hello DEF/Urea Mart,

I would like to place an order.

${orderLines.join("\n")}

Estimated Subtotal:
${money(total)}

Customer Details

Name:
Mobile:
Delivery Address:
City:
State:
PIN Code:

Please confirm product availability, delivery charges and final payable amount.

Thank you.`;



  const url =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;


  window.open(
    url,
    "_blank"
  );

}



/* =========================================================
   TOAST
========================================================= */

function toast(message) {

  const element =
    document.getElementById(
      "toast"
    );


  if (!element) {
    return;
  }


  element.textContent =
    message;


  element.classList.add(
    "show"
  );


  clearTimeout(
    window.__toast
  );


  window.__toast =
    setTimeout(
      () => {

        element.classList.remove(
          "show"
        );

      },
      1800
    );

}



/* =========================================================
   BULK PRICE CALCULATOR
========================================================= */

function setupBulkCalculator() {

  const quantity =
    document.getElementById(
      "bulkQty"
    );


  const capacity =
    document.getElementById(
      "bulkCapacity"
    );


  const total =
    document.getElementById(
      "bulkTotal"
    );


  const unit =
    document.getElementById(
      "bulkUnit"
    );


  if (
    !quantity ||
    !capacity ||
    !total ||
    !unit
  ) {
    return;
  }



  function updateBulkPrice() {

    let qty =
      Math.max(
        1,
        Number(
          quantity.value
        ) || 1
      );


    quantity.value =
      qty;


    const selectedCapacity =
      Number(
        capacity.value
      );


    const product = {

      base:
        selectedCapacity === 1000
          ? 18500
          : selectedCapacity === 210
            ? 4200
            : 520,

      category:
        selectedCapacity === 210 ||
        selectedCapacity === 1000
          ? "bulk"
          : "vehicle"

    };


    const price =
      unitPrice(
        product,
        selectedCapacity,
        qty
      );


    total.textContent =
      money(
        price *
        qty
      );


    unit.textContent =
      `${money(price)} / unit`;

  }



  quantity.addEventListener(
    "input",
    updateBulkPrice
  );


  capacity.addEventListener(
    "change",
    updateBulkPrice
  );



  const minus =
    document.getElementById(
      "bulkMinus"
    );


  const plus =
    document.getElementById(
      "bulkPlus"
    );



  if (minus) {

    minus.onclick =
      () => {

        quantity.value =
          Math.max(
            1,
            Number(
              quantity.value
            ) - 1
          );

        updateBulkPrice();

      };

  }



  if (plus) {

    plus.onclick =
      () => {

        quantity.value =
          Number(
            quantity.value
          ) + 1;

        updateBulkPrice();

      };

  }


  updateBulkPrice();

}



/* =========================================================
   THEME SELECTOR
========================================================= */

function createThemeSelector() {

  const navActions =
    document.querySelector(
      ".nav-actions"
    );


  if (!navActions) {
    return;
  }


  if (
    document.getElementById(
      "themeSelector"
    )
  ) {
    return;
  }


  const wrapper =
    document.createElement(
      "div"
    );


  wrapper.className =
    "theme-selector";


  wrapper.innerHTML = `

    <select
      id="themeSelector"
      aria-label="Choose website theme"
      title="Website theme"
    >

      <option value="light">
        ☀ Light
      </option>

      <option value="dark">
        ☾ Dark
      </option>

    </select>

  `;


  navActions.insertBefore(
    wrapper,
    navActions.firstChild
  );


  const selector =
    document.getElementById(
      "themeSelector"
    );


  const savedTheme =
    localStorage.getItem(
      "defTheme"
    ) || "light";


  selector.value =
    savedTheme;


  applyTheme(
    savedTheme
  );


  selector.addEventListener(
    "change",
    () => {

      applyTheme(
        selector.value
      );

    }
  );

}



/* =========================================================
   APPLY THEME
========================================================= */

function applyTheme(
  theme
) {

  if (
    theme === "dark"
  ) {

    document.body.classList.add(
      "dark-theme"
    );

  }


  else {

    document.body.classList.remove(
      "dark-theme"
    );

  }


  localStorage.setItem(
    "defTheme",
    theme
  );

}



/* =========================================================
   DARK THEME
========================================================= */

function createDarkThemeStyles() {

  if (
    document.getElementById(
      "darkThemeStyles"
    )
  ) {
    return;
  }


  const style =
    document.createElement(
      "style"
    );


  style.id =
    "darkThemeStyles";


  style.textContent = `

    body.dark-theme {
      background: #07171d;
      color: #e8f5f5;
    }


    body.dark-theme .site-header {
      background: rgba(7, 23, 29, 0.94);
      border-bottom-color: #18343c;
    }


    body.dark-theme .desktop-nav {
      color: #a9c0c4;
    }


    body.dark-theme .desktop-nav a:hover {
      color: #4bd4c0;
    }


    body.dark-theme .logo strong {
      color: #f3ffff;
    }


    body.dark-theme .logo small {
      color: #8da8ad;
    }


    body.dark-theme .icon-btn {
      background: #102a32;
      color: #eaffff;
    }


    body.dark-theme .icon-btn:hover {
      background: #16363f;
    }


    body.dark-theme .hero {
      background:
        radial-gradient(
          circle at 80% 20%,
          #0c4146 0,
          transparent 35%
        ),
        linear-gradient(
          135deg,
          #09252d,
          #07171d
        );
    }


    body.dark-theme .hero-copy > p {
      color: #abc0c4;
    }


    body.dark-theme .hero-points {
      color: #9bb4b9;
    }


    body.dark-theme .hero-card {
      background:
        linear-gradient(
          145deg,
          #073e48,
          #041b22
        );
    }


    body.dark-theme .brand-section {
      background: #091d24;
      border-bottom-color: #18343c;
    }


    body.dark-theme .brand-track span {
      color: #9eb7bb;
      border-right-color: #254047;
    }


    body.dark-theme .brand-note {
      color: #668087;
    }


    body.dark-theme .products-section {
      background: #07171d;
    }


    body.dark-theme .section-head h2,
    body.dark-theme .bulk-box h2,
    body.dark-theme .delivery-grid h2,
    body.dark-theme .seo-box h2 {
      color: #efffff;
    }


    body.dark-theme .filters {
      background: #102a32;
    }


    body.dark-theme .filter {
      color: #9ab2b7;
    }


    body.dark-theme .filter.active {
      background: #173840;
      color: #51d3c2;
    }


    body.dark-theme .product-card {
      background: #0b222a;
      border-color: #1b3a42;
      box-shadow:
        0 10px 35px rgba(0,0,0,0.18);
    }


    body.dark-theme .product-card:hover {
      box-shadow:
        0 20px 50px rgba(0,0,0,0.3);
    }


    body.dark-theme .product-photo {
      background:
        linear-gradient(
          145deg,
          #10343b,
          #0b242c
        );
    }


    body.dark-theme .photo-placeholder {
      background:
        linear-gradient(
          110deg,
          #d9f8f4,
          #91d8d0
        );

      color: #075c68;
    }


    body.dark-theme .product-title {
      color: #efffff;
    }


    body.dark-theme .product-desc {
      color: #8fa9ae;
    }


    body.dark-theme .control label {
      color: #789399;
    }


    body.dark-theme select {
      background: #102a32;
      color: #eaffff;
      border-color: #25454d;
    }


    body.dark-theme .qty-control {
      background: #102a32;
      border-color: #25454d;
    }


    body.dark-theme .qty-control input {
      background: transparent;
      color: #eaffff;
    }


    body.dark-theme .qty-control button {
      background: #173840;
      color: #54d5c3;
    }


    body.dark-theme .price {
      color: #f0ffff;
    }


    body.dark-theme .unit-price {
      color: #7f999e;
    }


    body.dark-theme .wish {
      background: #102a32;
      color: #a8bec2;
    }


    body.dark-theme .bulk-box {
      background:
        linear-gradient(
          120deg,
          #041f27,
          #07515c
        );
    }


    body.dark-theme .bulk-form {
      background: #0b222a;
      color: #efffff;
    }


    body.dark-theme .bulk-form label {
      color: #8fa7ac;
    }


    body.dark-theme .bulk-price {
      background: #102f36;
    }


    body.dark-theme .bulk-price strong {
      color: #efffff;
    }


    body.dark-theme .why-section {
      background: #07171d;
    }


    body.dark-theme .feature-grid article {
      background: #0b222a;
      border-color: #1b3a42;
    }


    body.dark-theme .feature-grid h3 {
      color: #efffff;
    }


    body.dark-theme .feature-grid p {
      color: #8da5aa;
    }


    body.dark-theme .delivery-section {
      background: #0b292f;
    }


    body.dark-theme
    .delivery-grid > div > p:not(.section-kicker) {
      color: #9ab2b7;
    }


    body.dark-theme .shipping-cards > div {
      background: #102a32;
      border-color: #21434b;
    }


    body.dark-theme .shipping-cards strong {
      color: #efffff;
    }


    body.dark-theme .shipping-cards span {
      color: #8da5aa;
    }


    body.dark-theme .reviews-section {
      background: #07171d;
    }


    body.dark-theme .review {
      background: #0b222a;
      border-color: #1b3a42;
    }


    body.dark-theme .review p {
      color: #9ab2b7;
    }


    body.dark-theme .review strong {
      color: #eaffff;
    }


    body.dark-theme .review small {
      color: #789398;
    }


    body.dark-theme .seo-box {
      background: #0b222a;
      border-color: #1b3a42;
    }


    body.dark-theme
    .seo-box > p:not(.section-kicker) {
      color: #9ab2b7;
    }


    body.dark-theme .seo-links span {
      background: #102f36;
      color: #9fc0c4;
    }


    body.dark-theme .cart-panel {
      background: #091e25;
      color: #efffff;
    }


    body.dark-theme .cart-head {
      border-bottom-color: #1b3a42;
    }


    body.dark-theme .cart-head h2 {
      color: #efffff;
    }


    body.dark-theme .close-btn {
      background: #102f36;
      color: #efffff;
    }


    body.dark-theme .cart-item {
      border-bottom-color: #1b3a42;
    }


    body.dark-theme .cart-item h4 {
      color: #efffff;
    }


    body.dark-theme .cart-item small {
      color: #7e999e;
    }


    body.dark-theme .mini-photo {
      background: #12373e;
      color: #4bd4c0;
    }


    body.dark-theme .cart-qty button {
      background: #173840;
      color: #54d5c3;
    }


    body.dark-theme .cart-item-price {
      color: #efffff;
    }


    body.dark-theme .cart-empty {
      color: #789398;
    }


    body.dark-theme .cart-empty h3 {
      color: #efffff;
    }


    body.dark-theme .cart-footer {
      border-top-color: #1b3a42;
    }


    body.dark-theme .cart-note {
      color: #789398;
    }


    /* THEME SELECTOR */

    .theme-selector {
      display: flex;
      align-items: center;
    }


    .theme-selector select {
      width: auto;
      min-width: 92px;
      height: 42px;

      border-radius: 12px;

      padding:
        0 28px 0 10px;

      font-size: 11px;
      font-weight: 800;

      cursor: pointer;
    }


    body:not(.dark-theme)
    .theme-selector select {
      background: #f0f7f7;
      color: #102a33;
      border-color: #e4ecee;
    }


    body.dark-theme
    .theme-selector select {
      background: #102a32;
      color: #eaffff;
      border-color: #25454d;
    }


    @media (max-width: 600px) {

      .theme-selector select {
        min-width: 82px;
        height: 40px;
        font-size: 10px;
      }

    }

  `;


  document.head.appendChild(
    style
  );

}



/* =========================================================
   PAGE INITIALIZATION
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {


    /* YEAR */

    const year =
      document.getElementById(
        "year"
      );


    if (year) {

      year.textContent =
        new Date()
          .getFullYear();

    }



    /* THEME */

    createDarkThemeStyles();

    createThemeSelector();



    /* PRODUCTS */

    renderProducts();



    /* CART */

    renderCart();



    /* COUNTERS */

    updateCounts();



    /* BULK CALCULATOR */

    setupBulkCalculator();



    /* =====================================================
       PRODUCT FILTERS
    ====================================================== */

    document
      .querySelectorAll(
        ".filter"
      )
      .forEach(button => {

        button.addEventListener(
          "click",
          () => {


            document
              .querySelectorAll(
                ".filter"
              )
              .forEach(
                filter =>
                  filter.classList.remove(
                    "active"
                  )
              );


            button.classList.add(
              "active"
            );


            currentFilter =
              button.dataset.filter;


            renderProducts(
              currentFilter
            );

          }
        );

      });



    /* =====================================================
       CART BUTTON
    ====================================================== */

    const openCartButton =
      document.getElementById(
        "openCart"
      );


    if (openCartButton) {

      openCartButton.onclick =
        openCart;

    }



    /* =====================================================
       CLOSE CART
    ====================================================== */

    const closeCartButton =
      document.getElementById(
        "closeCart"
      );


    if (closeCartButton) {

      closeCartButton.onclick =
        closeCart;

    }



    /* =====================================================
       CART OVERLAY
    ====================================================== */

    const cartOverlay =
      document.getElementById(
        "cartOverlay"
      );


    if (cartOverlay) {

      cartOverlay.onclick =
        closeCart;

    }



    /* =====================================================
       CHECKOUT
    ====================================================== */

    const checkoutButton =
      document.getElementById(
        "checkoutBtn"
      );


    if (checkoutButton) {

      checkoutButton.onclick =
        checkoutWhatsApp;

    }



    /* =====================================================
       ADD BULK
    ====================================================== */

    const addBulkButton =
      document.getElementById(
        "addBulk"
      );


    if (addBulkButton) {

      addBulkButton.onclick =
        addBulkOrder;

    }



    /* =====================================================
       FLOATING WHATSAPP
    ====================================================== */

    const floatingWhatsApp =
      document.getElementById(
        "floatingWhatsApp"
      );


    if (floatingWhatsApp) {

      floatingWhatsApp.onclick =
        () => {

          window.open(
            `https://wa.me/${WHATSAPP}`,
            "_blank"
          );

        };

    }



    /* =====================================================
       WISHLIST HEADER
    ====================================================== */

    const wishlistButton =
      document.getElementById(
        "wishlistBtn"
      );


    if (wishlistButton) {

      wishlistButton.onclick =
        () => {

          if (
            !wishlist.length
          ) {

            toast(
              "Wishlist is empty"
            );

            return;

          }


          toast(
            `${wishlist.length} item(s) in wishlist`
          );

        };

    }

  }
);



/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape"
    ) {

      closeCart();

    }

  }
);