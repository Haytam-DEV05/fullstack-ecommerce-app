let idUser = JSON.parse(localStorage.getItem('logedUser')) || ''
// CHECK THE USER LOGIN =>
if (!idUser) {
  window.location.href = 'login.html'
} else {
  document.querySelector('body').style.display = 'block'
}

let AllProducts = []
let Products = []
fetch('http://localhost/web-ecomm/Back-End/getAllProducts.php')
  .then(response => response.ok && response.json())
  .then(data => {
    AllProducts = data
    Products = data
    displayProducts()
  })

function displayProducts () {
  const containerProducts = document.querySelector('.products')
  Products.forEach((ele, prodID) => {
    const div = document.createElement('div')

    div.classList.add('product')
    div.innerHTML = `
      <img src="./images/${ele.name}.jpg" alt="product ${prodID}" />
      <h2 class="name">${ele.name}</h2>
      <p class="description">${ele.description}</p>
      <p>${ele.price} DH</p>
      <button class="addBtn">add to cart</button>
    `
    containerProducts.appendChild(div)

    div.querySelector('.addBtn').addEventListener('click', e => {
      e.stopPropagation()
      AddToCart(ele)
    })
  })
}

// CART SYSTEM
let cart = JSON.parse(localStorage.getItem('cart')) || []
document.querySelector('.length-cart').textContent = cart.length

function AddToCart (item) {
  let foundProduct = cart.find(product => product.id === item.id)
  if (foundProduct) {
    foundProduct.quantityProduct++
  } else {
    cart.push({ ...item, quantityProduct: 1 })
  }

  localStorage.setItem('cart', JSON.stringify(cart))
  document.querySelector('.length-cart').textContent = cart.length
  AddProductsCart()
}

function AddProductsCart () {
  const containerCartProducts = document.querySelector('.products-c')
  containerCartProducts.innerHTML = ''
  let total = 0

  cart.forEach(ele => {
    // TOTAL OF THE CART =>
    total += ele.price * ele.quantityProduct

    const div = document.createElement('div')
    div.classList.add('product-c')
    div.innerHTML = `
      <img src="./images/${ele.name}.jpg" width="100px" alt="" />
      <div class="name-price">
        <h4>${ele.name}</h4>
        <h4>${ele.price} DH</h4>
        <button>supprimer</button>
      </div>
      <div class="counter">
        <span class="increment">+</span>
        <b class="quantity-product">${ele.quantityProduct}</b>
        <span class="decrement">-</span>
      </div>
    `
    containerCartProducts.appendChild(div)

    // INCREMENT THE PRODUCT OF THE CART =>
    div.querySelector('.increment').addEventListener('click', () => {
      ele.quantityProduct++
      localStorage.setItem('cart', JSON.stringify(cart))
      AddProductsCart()
    })

    // DECREMENT THE PRODUCT OF THE CART =>
    div.querySelector('.decrement').addEventListener('click', () => {
      if (ele.quantityProduct > 1) {
        ele.quantityProduct--
      } else {
        cart = cart.filter(p => p.id !== ele.id)
      }
      localStorage.setItem('cart', JSON.stringify(cart))
      AddProductsCart()
      document.querySelector('.length-cart').textContent = cart.length
    })

    // DELETE THE PRODUCT FROM THE CART =>
    div.querySelector('button').addEventListener('click', () => {
      cart = cart.filter(p => p.id !== ele.id)
      localStorage.setItem('cart', JSON.stringify(cart))
      AddProductsCart()
      document.querySelector('.length-cart').textContent = cart.length
    })
  })

  document.querySelector(
    '.bottom-cart-products span'
  ).textContent = `${total.toFixed(2)} DH`
}

// Cart show/hide
let cartShopping = document.querySelector('.cart-shop .shopping')
let xMark = document.querySelector('.cart-shop .fa-xmark')
let cartProducts = document.querySelector('.cart-products')

cartShopping.addEventListener('click', () => {
  cartProducts.classList.add('active')
  AddProductsCart()
})

xMark.addEventListener('click', () => {
  cartProducts.classList.remove('active')
})

// LOGOUT BUTTON =>
let logout = document.querySelector('.Logout').addEventListener('click', e => {
  e.preventDefault()
  setTimeout(() => {
    localStorage.removeItem('logedUser')
    window.location.href = 'login.html'
  }, 200)
})

// BUTTON CHECKOUT =>
let btnCheckout = document
  .querySelector('.btn-checkout')
  .addEventListener('click', e => {
    e.preventDefault()
    setTimeout(() => {
      window.location.href = 'checkout.html'
    }, 200)
  })
