const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const submitButton = form.querySelector("button[type='submit']");

  if (!username || !password) {
    message.textContent = "Username dan password wajib diisi.";
    return;
  }

  submitButton.disabled = true;
  message.textContent = "Memproses login...";

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      message.textContent = result.message || "Login gagal.";
      return;
    }

    window.minimarketAuth.saveUser({
      ...result.user,
      token: result.token,
      tokenType: result.tokenType,
    });

    const role = result.user?.role;
    const redirectPath = new URLSearchParams(window.location.search).get("redirect") || (role === "admin" ? "/admin" : "/");

    message.textContent = role === "admin" ? "Login berhasil. Anda akan diarahkan ke dashboard admin." : "Login berhasil. Anda akan diarahkan ke beranda.";
    window.location.href = redirectPath;
  } catch (_error) {
    message.textContent = "Server belum bisa dihubungi. Coba lagi sebentar.";
  } finally {
    submitButton.disabled = false;
  }
});
