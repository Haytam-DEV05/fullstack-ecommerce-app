document.getElementById('loginForm').addEventListener('submit', async e => {
  e.preventDefault()

  const email = document.getElementById('email').value.trim()
  const password = document.getElementById('password').value.trim()
  const messageBox = document.getElementById('message')

  if (!email || !password) {
    messageBox.textContent = 'Please fill in all fields!'
    messageBox.style.color = 'red'
    return
  }

  const formData = new FormData()
  formData.append('email', email)
  formData.append('password', password)

  const response = await fetch(
    'http://localhost/web-ecomm/Back-End/login.php',
    {
      method: 'POST',
      body: formData
    }
  )
  const result = await response.json()

  messageBox.textContent = result.message
  messageBox.style.color = response.ok ? 'green' : 'red'

  const idUser = result.user.id
  if (response.ok) {
    setTimeout(() => {
      localStorage.setItem('logedUser', JSON.stringify(idUser))
      window.location.href = 'index.html'
    }, 1200)
  }
})

// document.getElementById('loginForm').addEventListener('submit', () => {
//   console.log('hello')
// })
