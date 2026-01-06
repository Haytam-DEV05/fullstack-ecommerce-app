// GET THE PRODUCT FROM THE LOCAL STORAGE =>
let allProducts = JSON.parse(localStorage.getItem('cart')) || []

const tbody = document.querySelector('.tbody')
function displayProductCart () {
  allProducts = JSON.parse(localStorage.getItem('cart')) || []
  if (allProducts.length > 0) {
    tbody.innerHTML = ``
    allProducts.forEach(ele => {
      const tr = document.createElement('tr')

      tr.innerHTML = `
            <td class="image-title">
                <img src="images/${ele.name}.jpg" alt="${ele.name}" />
                <p>${ele.name}</p>
            </td>
            <td>$${ele.price}</td>
            <td class="quantity">
                <div class="counter">
                    <span class="increment">+</span>
                    <b class="quantity-product">${ele.quantityProduct}</b>
                    <span class="decrement">-</span>
                </div>
            </td>
            <td class='deleteProduct'>❌</td>
            `
      tbody.appendChild(tr)
      tr.querySelector('.increment').addEventListener('click', () => {
        incrementProduct(ele)
      })
      tr.querySelector('.decrement').addEventListener('click', () => {
        decrementProduct(ele)
      })
      tr.querySelector('.deleteProduct').addEventListener('click', () => {
        deleteProduct(ele)
      })
      getTotal()
    })
  } else {
    tbody.innerHTML = 'no prodict here ...'
  }
}

displayProductCart()

function incrementProduct (param) {
  const result = allProducts.map(p => {
    if (p.id === param.id) {
      return { ...p, quantityProduct: p.quantityProduct + 1 }
    }
    return p
  })
  localStorage.setItem('cart', JSON.stringify(result))
  displayProductCart()
}

function decrementProduct (param) {
  const result = allProducts.map(p => {
    if (p.id === param.id && p.quantityProduct > 1) {
      return { ...p, quantityProduct: p.quantityProduct - 1 }
    }
    return p
  })
  localStorage.setItem('cart', JSON.stringify(result))
  displayProductCart()
}

function deleteProduct (param) {
  const result = allProducts.filter(p => p.id !== param.id)
  localStorage.setItem('cart', JSON.stringify(result))
  displayProductCart()
}

// BUTTON TO RETOURNE INTO THE PREVOUSE PAGE =>
document.querySelector('.prevous-page').addEventListener('click', () => {
  window.location.href = 'index.html'
})

// GET TOTAL

function getTotal () {
  let total = 0
  let cart = JSON.parse(localStorage.getItem('cart'))
  cart.forEach(product => {
    total += Number(product.price) * Number(product.quantityProduct)
  })
  document.querySelector('.summer-checkout b').innerText = `$${total.toFixed(
    2
  )}`
}

document.querySelector('.btn-checkout').addEventListener('click', e => {
  e.preventDefault()
  let cart = JSON.parse(localStorage.getItem('cart'))

  if (cart.length === 0) {
    alert('Cart Is Empty !')
    return
  }

  const orderData = {
    idUser: JSON.parse(localStorage.getItem('logedUser')),
    product: cart.map(p => {
      return { id: p.id, quantity: p.quantityProduct }
    }),
    total: cart.reduce((sum, p) => sum + p.price * p.quantityProduct, 0)
  }

  fetch('http://localhost/web-ecomm/Back-End/orders.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert('order placed Successfuly !')
        localStorage.removeItem('cart')
        window.location.href = 'index.html'
      }
    })
})
