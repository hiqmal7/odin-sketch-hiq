const container = document.getElementById("container");
const btnSize = document.getElementById("btn-size");
const btnClear = document.getElementById("btn-clear");
const colorPicker = document.getElementById("color-picker");

// Fungsi untuk membuat grid
function createGrid(size) {
  container.innerHTML = ""; // Bersihkan grid lama

  // Mengatur kolom dan baris CSS Grid secara dinamis
  container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  container.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("grid-item");

    // Event saat mouse masuk ke kotak (menggambar)
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = colorPicker.value;
    });

    container.appendChild(square);
  }
}

// Tombol ganti ukuran
btnSize.addEventListener("click", () => {
  let size = prompt("Masukkan ukuran grid (Contoh: 16 untuk 16x16):");
  if (size > 0 && size <= 100) {
    createGrid(size);
  } else {
    alert("Masukkan angka antara 1 - 100");
  }
});

// Tombol bersihkan (reset warna)
btnClear.addEventListener("click", () => {
  const squares = document.querySelectorAll(".grid-item");
  squares.forEach((s) => (s.style.backgroundColor = "white"));
});

// Inisialisasi awal (16x16)
createGrid(16);
