document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".testimoni-form");
  const list = document.getElementById("listTestimoni");

  if (form && list) {
    const inputNama = form.querySelector("input");
    const inputText = form.querySelector("textarea");
    const btn = form.querySelector("button");

    btn.addEventListener("click", () => {
      const nama = inputNama.value.trim();
      const text = inputText.value.trim();

      if (!nama || !text) return;

      const div = document.createElement("div");
      div.classList.add("comment");
      div.innerHTML = `
        <div class="username">${nama}</div>
        <div class="text">${text}</div>
        <div class="actions">
          <button class="like">👍 Suka (<span class="count">0</span>)</button>
          <button class="pin">📌 Pin</button>
          <button class="hapus">❌ Hapus</button>
        </div>
      `;

      div.querySelector(".like").addEventListener("click", (e) => {
        const span = div.querySelector(".count");
        if (!e.target.dataset.liked) {
          span.textContent = parseInt(span.textContent) + 1;
          e.target.dataset.liked = "true";
        }
      });

      div.querySelector(".pin").addEventListener("click", () => {
        list.prepend(div);
      });

      div.querySelector(".hapus").addEventListener("click", () => {
        div.remove();
      });

      list.appendChild(div);
      inputNama.value = "";
      inputText.value = "";
    });
  }
});
