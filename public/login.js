const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value) {
  return /^[0-9+\-\s]{8,20}$/.test(value);
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const credential = document.getElementById("credential").value.trim();

  if (!username) {
    message.textContent = "Username wajib diisi.";
    return;
  }

  if (!isEmail(credential) && !isPhone(credential)) {
    message.textContent = "Isi dengan email yang valid atau nomor telepon.";
    return;
  }

  window.minimarketAuth.saveUser({
    username,
    credential,
  });

  message.textContent = "Login berhasil. Anda akan diarahkan ke beranda.";
  window.location.href = "/";
});
