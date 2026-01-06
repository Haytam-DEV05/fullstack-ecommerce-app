document.getElementById('registerForm').addEventListener('submit', async e => {
  e.preventDefault()

  const userName = document.getElementById('username').value.trim()
  const email = document.getElementById('email').value.trim()
  const password = document.getElementById('password').value.trim()
  const confirmPassword = document
    .getElementById('confirmPassword')
    .value.trim()
  const message = document.getElementById('message')

  if (!userName || !email || !password || !confirmPassword) {
    message.textContent = 'Please fill in all fields!'
    message.style.color = 'red'
    return
  }

  if (password !== confirmPassword) {
    message.textContent = 'Passwords do not match!'
    message.style.color = 'red'
    return
  }

  const formData = new FormData()
  formData.append('username', userName)
  formData.append('email', email)
  formData.append('password', password)

  const response = await fetch(
    'http://localhost/web-ecomm/Back-End/register.php',
    {
      method: 'POST',
      body: formData
    }
  )

  const result = await response.json()

  message.textContent = result.message
  message.style.color = response.ok ? 'green' : 'red'

  if (response.ok) {
    setTimeout(() => {
      window.location.href = 'login.html'
    }, 1200)
  }
})
