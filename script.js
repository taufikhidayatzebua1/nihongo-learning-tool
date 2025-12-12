let excelData = []; // Data lengkap dari file Excel
let excelData2 = [];
let currentPage = 1; // Halaman saat ini
let rowsPerPage = parseInt(localStorage.getItem("rowsPerPage"), 10) || 20;
let hiddenColumns = JSON.parse(localStorage.getItem("hiddenColumns")) || {}; // Menyimpan status kolom yang disembunyikan
let filteredData = []; // Data yang sudah difilter
let filteredData2 = []; // Data yang sudah difilter
let fontSize = parseInt(localStorage.getItem("fontSize"), 10) || 14;

// Fungsi untuk memuat data dari localStorage jika ada
function loadExcelDataFromLocalStorage() {
  const storedData = localStorage.getItem("uploadedExcelData");

  if (storedData) {
    // Jika ada data, parse dan tampilkan data
    excelData = JSON.parse(storedData);
    filteredData = excelData; // Menyimpan data yang difilter

    document.getElementById("buttonReadExcel").style.backgroundColor =
      "#2196f3";

    loadExcelDataFromLocalStorage2();
    displayDataPerColumn(filteredData); // Tampilkan data di tabel
    showIfDataReady();
    createPaginationButtons(); // Tampilkan pagination
  } else {
    loadExcelDataFromLocalStorage2();
  }
}
// Fungsi untuk memuat data dari localStorage jika ada
function loadExcelDataFromLocalStorage2() {
  const storedData = localStorage.getItem("uploadedExcelData2");

  if (storedData) {
    // Jika ada data, parse dan tampilkan data
    excelData2 = JSON.parse(storedData);
    filteredData2 = excelData; // Menyimpan data yang difilter
    document.getElementById("buttonReadExcel2").style.backgroundColor =
      "#2196f3";
    showIfDataReady2();
  }
}

// Panggil fungsi loadExcelDataFromLocalStorage saat halaman dimuat
window.onload = function () {
  loadExcelDataFromLocalStorage();
};

// aktifkan jika sudah ada data
function showIfDataReady() {
  // Tampilkan input untuk Rows per Page dan input halaman setelah data ditampilkan
  document.body.style.height = "auto";
  document.getElementById("searchArea").classList.add("show");
  document.getElementById("shuffleButton").style.display = "inline";
  document.getElementById("goToPageLabel").style.display = "inline";
  document.getElementById("pageInput").style.display = "inline";
  document.getElementById("goToPageButton").style.display = "inline";
  document.getElementById("toggleButtonArea").style.display = "inline";
  document.getElementById("deleteDataButton").style.display = "inline";
  document.getElementById("buttonReadExcel").style.backgroundColor = "#2196f3";
  document.getElementById("toggleDataInline").style.display = "inline";
}
function showIfDataReady2() {
  // Tampilkan input untuk Rows per Page dan input halaman setelah data ditampilkan
  document.getElementById("deleteDataButton2").style.display = "inline";
  document.getElementById("buttonReadExcel2").style.backgroundColor = "#2196f3";
}

// Fungsi untuk membaca file Excel
function readExcel() {
  const fileInput = document.getElementById("excelFile");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please upload an Excel file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const data = e.target.result;
    const workbook = XLSX.read(data, { type: "binary" });

    // Ambil sheet pertama dari workbook
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    // Proses header dan data
    excelData = processExcelData(rows);

    // Menyimpan data Excel ke localStorage
    localStorage.setItem("uploadedExcelData", JSON.stringify(excelData));
    filteredData = excelData; // Awalnya data yang ditampilkan adalah data lengkap

    // show notification
    showTemporaryNotification("Data Excel 1 Berhasil Di Upload");

    // Tampilkan data per kolom dalam tabel
    displayDataPerColumn(filteredData);

    showIfDataReady();

    // Buat tombol pagination setelah data ditampilkan
    createPaginationButtons();
  };

  reader.readAsBinaryString(file);
}
function readExcel2() {
  const fileInput = document.getElementById("excelFile2");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please upload an Excel file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const data = e.target.result;
    const workbook = XLSX.read(data, { type: "binary" });

    // Ambil sheet pertama dari workbook
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    // Proses header dan data
    excelData2 = processExcelData(rows);

    // Menyimpan data Excel ke localStorage
    localStorage.setItem("uploadedExcelData2", JSON.stringify(excelData2));
    filteredData2 = excelData2; // Awalnya data yang ditampilkan adalah data lengkap

    // show notification
    showTemporaryNotification("Data Excel 2 Berhasil Di Upload");

    showIfDataReady2();
  };

  reader.readAsBinaryString(file);
}

// Fungsi untuk memproses data Excel
function processExcelData(rows) {
  if (rows.length === 0) return [];

  // Ambil header dari baris pertama
  const headers = rows[0];

  // Proses data dan lengkapi kolom yang kosong
  return rows.slice(1).map((row) => {
    const processedRow = {};
    headers.forEach((header, index) => {
      // Ganti " || " dengan <br> dalam setiap nilai data
      let value = row[index] || "-"; // Isi yang kosong dengan "-"
      if (typeof value === "string") {
        value = value.replace(/\s*\|\|\s*/g, "<br>"); // Ganti " || " dengan <br>
      }
      processedRow[header] = value;
    });
    return processedRow;
  });
}

// Fungsi untuk toggle tampilkan/hidden buttonArea
function toggleButtonArea() {
  const buttonArea = document.getElementById("buttonArea");
  const toggleButtonArea = document.getElementById("toggleButtonArea");

  // Cek apakah buttonArea sedang tampil atau tidak
  if (buttonArea.style.display === "none") {
    buttonArea.style.display = "block"; // Tampilkan buttonArea
    toggleButtonArea.style.backgroundColor = "#2196f3"; // Hapus titik koma yang salah
  } else {
    buttonArea.style.display = "none"; // Sembunyikan buttonArea
    toggleButtonArea.style.backgroundColor = "#F44336"; // Hapus titik koma yang salah
  }
}

// Fungsi untuk menampilkan data di tabel
function displayDataPerColumn(data) {
  const buttonArea = document.getElementById("buttonArea");
  const table = document.getElementById("excelDataTable");
  buttonArea.innerHTML = ""; // Hapus tombol lama jika ada
  table.innerHTML = ""; // Hapus data lama jika ada

  if (data.length === 0) return;

  // Tambahkan kolom baru "kotoba"
  data.forEach((row) => {
    row.kotoba =
      row.kanji && row.kanji !== "-"
        ? row.kanji
        : row.hiragana && row.hiragana !== "-"
        ? row.hiragana
        : row.katakana || "-";
  });
  // Definisikan header secara eksplisit untuk memastikan urutan kotoba dan okan
  let originalHeaders = Object.keys(data[0]).filter(
    (header) => header !== "kotoba" && header !== "okan"
  );
  let headers = [
    originalHeaders[0],
    "kotoba",
    "okan",
    ...originalHeaders.slice(1),
  ];

  // Proses untuk menambahkan kolom "okan"
  data.forEach((row) => {
    row.okan = "-"; // Inisialisasi kolom "okan"
    let dataOkan = [];

    if (row.kanji && row.kanji !== "-") {
      // Proses karakter di kolom kanji
      row.kanji.split("").forEach((char) => {
        // Cari arti dari karakter di excelData2
        const kanjiInfo = excelData2.find(
          (entry) => entry.Kanji.trim() == char
        )?.Keterangan;

        if (kanjiInfo && kanjiInfo !== "nonkanji") {
          dataOkan.push(char); // Tambahkan karakter valid ke dataOkan
        }
      });

      row.okan = dataOkan.join(""); // Gabungkan hasil karakter
    }
  });

  // Definisikan ulang header untuk memastikan urutan
  originalHeaders = Object.keys(data[0]).filter(
    (header) => header !== "kotoba" && header !== "okan"
  );
  headers = [originalHeaders[0], "kotoba", "okan", ...originalHeaders.slice(1)];

  // Buat tombol untuk setiap kolom
  headers.forEach((header) => {
    const button = document.createElement("button");
    button.textContent = `${header}`;
    button.classList.add("toggle-button");
    button.setAttribute("data-column", header + "col");
    button.style.backgroundColor = hiddenColumns[header]
      ? "#F44336"
      : "#2196f3"; // Warna berdasarkan status
    button.style.color = "white"; // Warna teks
    button.onclick = () => toggleColumn(header + "col", button);
    buttonArea.appendChild(button);
  });

  // Buat baris header
  const headerRow = document.createElement("tr");
  headers.forEach((header) => {
    const th = document.createElement("th");
    th.className = header + "col";

    if (hiddenColumns[header]) {
      th.classList.add("hideData");
    }

    th.textContent = header;
    headerRow.appendChild(th);
  });
  const detailHeader = document.createElement("th");
  detailHeader.className = "detail-cell";
  detailHeader.textContent = "Detail";
  headerRow.appendChild(detailHeader);

  table.appendChild(headerRow);

  // Tentukan data yang akan ditampilkan untuk halaman saat ini
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, data.length);
  const currentData = data.slice(startIndex, endIndex);

  // Buat baris data
  currentData.forEach((row) => {
    const rowElement = document.createElement("tr");
    headers.forEach((header) => {
      const td = document.createElement("td");
      td.className = header + "col";

      // Cek apakah kolom harus disembunyikan
      if (hiddenColumns[header]) {
        td.classList.add("hideData");
      }

      td.innerHTML = row[header];
      rowElement.appendChild(td);
    });

    // Tambahkan tombol detail
    const detailButton = document.createElement("button");
    detailButton.textContent = "Detail";
    detailButton.className = "detail-button";
    detailButton.addEventListener("click", () => showDetailModal(row));

    const detailCell = document.createElement("td");
    detailCell.className = "detail-cell";
    detailCell.appendChild(detailButton);
    rowElement.appendChild(detailCell);

    table.appendChild(rowElement);
  });

  const tableCells = table.querySelectorAll("td");
  tableCells.forEach((cell) => {
    cell.style.fontSize = `${fontSize}px`; // Terapkan ukuran font
  });
}

// Fungsi untuk toggle kolom dan mengubah warna tombol
function toggleColumn(className, button) {
  const column = className.replace("col", "");

  // Toggle status kolom
  hiddenColumns[column] = !hiddenColumns[column];

  // Simpan status kolom ke localStorage
  localStorage.setItem("hiddenColumns", JSON.stringify(hiddenColumns));

  const cols = document.querySelectorAll("." + className);
  if (hiddenColumns[column]) {
    // Jika kolom disembunyikan
    cols.forEach((col) => col.classList.add("hideData"));
    button.style.backgroundColor = "#F44336";
    button.textContent = ` ${column}`;
  } else {
    // Jika kolom ditampilkan
    cols.forEach((col) => col.classList.remove("hideData"));
    button.style.backgroundColor = "#2196f3";
    button.textContent = ` ${column}`;
  }
}

// Fungsi untuk memuat status kolom dari localStorage
function applyHiddenColumns() {
  const buttons = document.querySelectorAll(".toggle-button");
  for (const column in hiddenColumns) {
    const cols = document.querySelectorAll("." + column + "col");
    const isHidden = hiddenColumns[column];

    if (isHidden) {
      cols.forEach((col) => col.classList.add("hideData"));
      const button = [...buttons].find(
        (btn) => btn.getAttribute("data-column") === column + "col"
      );
      if (button) {
        button.style.backgroundColor = "#F44336";
        button.textContent = ` ${column}`;
      }
    }
  }
}

// Panggil applyHiddenColumns() setelah elemen tabel dibuat
document.addEventListener("DOMContentLoaded", () => {
  applyHiddenColumns();
});

// Fungsi untuk mengacak data
function shuffleData() {
  // Mengacak urutan baris data menggunakan Fisher-Yates shuffle
  for (let i = filteredData.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    // Swap baris data
    [filteredData[i], filteredData[j]] = [filteredData[j], filteredData[i]];
  }

  // Tampilkan data yang sudah diacak
  displayDataPerColumn(filteredData);
  createPaginationButtons(); // Perbarui tombol pagination setelah data diacak
}

// Fungsi untuk membuat tombol navigasi (pagination)
function createPaginationButtons() {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = ""; // Kosongkan tombol navigasi sebelumnya
  const currentPageDisplay = document.getElementById("currentPageDisplay");

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  // Tampilkan halaman saat ini
  currentPageDisplay.textContent = `Page ${currentPage} of ${totalPages}`;

  // Tombol "Previous"
  const prevButton = document.createElement("button");
  prevButton.textContent = "Previous";
  prevButton.disabled = currentPage === 1;
  prevButton.addEventListener("click", () => {
    goToPreviousPage();
  });
  pagination.appendChild(prevButton);

  // Tombol "Next"
  const nextButton = document.createElement("button");
  nextButton.textContent = "Next";
  nextButton.disabled = currentPage === totalPages;
  nextButton.addEventListener("click", () => {
    goToNextPage();
  });
  pagination.appendChild(nextButton);
}

// Fungsi untuk halaman sebelumnya
document.addEventListener("keydown", (event) => {
  const modal = document.getElementById("detailModal");
  const isModalOpen = modal.style.display === "block"; // Cek apakah modal sedang terbuka

  if (!isModalOpen) {
    // Jika modal tidak terbuka, izinkan navigasi keyboard
    if (event.code === "ArrowRight") {
      // Tombol panah kanan untuk Next
      goToNextPage();
    } else if (event.code === "ArrowLeft") {
      // Tombol panah kiri untuk Previous
      goToPreviousPage();
    }
  }
});

// Fungsi untuk navigasi ke halaman sebelumnya
function goToPreviousPage() {
  if (currentPage > 1) {
    currentPage--;
    displayDataPerColumn(filteredData);
    createPaginationButtons();
  }
}

// Fungsi untuk navigasi ke halaman berikutnya
function goToNextPage() {
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    displayDataPerColumn(filteredData);
    createPaginationButtons();
  }
}

// Terapkan nilai rowsPerPage ke input field saat halaman dimuat
document.getElementById("rowsPerPageInput").value = rowsPerPage;

// Fungsi untuk memperbarui jumlah data per halaman
document
  .getElementById("rowsPerPageInput")
  .addEventListener("input", (event) => {
    rowsPerPage = parseInt(event.target.value, 10);

    // Simpan nilai baru ke localStorage
    localStorage.setItem("rowsPerPage", rowsPerPage);

    currentPage = 1; // Reset ke halaman pertama
    displayDataPerColumn(filteredData);
    createPaginationButtons();
  });

// Fungsi untuk navigasi ke halaman yang dipilih
document.getElementById("goToPageButton").addEventListener("click", () => {
  const pageInput = document.getElementById("pageInput");
  const page = parseInt(pageInput.value, 10);

  if (page >= 1 && page <= Math.ceil(filteredData.length / rowsPerPage)) {
    currentPage = page;
    displayDataPerColumn(filteredData);
    createPaginationButtons();
  } else {
    alert("Invalid page number");
  }
});

// Fungsi untuk mencari data
document.getElementById("searchInput1").addEventListener("input", updateSearch);
document.getElementById("searchInput2").addEventListener("input", updateSearch);

function updateSearch() {
  const searchTerm1 = document
    .getElementById("searchInput1")
    .value.toLowerCase();
  const searchTerm2 = document
    .getElementById("searchInput2")
    .value.toLowerCase();

  // Kolom yang akan diabaikan
  const excludedColumns = ["kunyomi", "onyomi", "keterangan", "contoh"];

  // Filter data berdasarkan kondisi input
  filteredData = excelData.filter((row) => {
    // Jika searchTerm1 kosong, hanya cocokkan dengan searchTerm2
    if (!searchTerm1 && !searchTerm2) return true; // Jika kedua pencarian kosong, tampilkan semua data
    if (!searchTerm1) {
      return Object.entries(row).some(([key, value]) => {
        // Abaikan kolom yang ada di excludedColumns
        if (excludedColumns.includes(key)) return false;
        return value.toString().toLowerCase().includes(searchTerm2);
      });
    }
    if (!searchTerm2) {
      return Object.entries(row).some(([key, value]) => {
        // Abaikan kolom yang ada di excludedColumns
        if (excludedColumns.includes(key)) return false;
        return value.toString().toLowerCase().includes(searchTerm1);
      });
    }

    // Jika kedua search term terisi, gunakan logika OR
    const matchesSearchTerm1 = Object.entries(row).some(([key, value]) => {
      if (excludedColumns.includes(key)) return false;
      return value.toString().toLowerCase().includes(searchTerm1);
    });

    const matchesSearchTerm2 = Object.entries(row).some(([key, value]) => {
      if (excludedColumns.includes(key)) return false;
      return value.toString().toLowerCase().includes(searchTerm2);
    });

    // Kembalikan true jika salah satu search term cocok (OR)
    return matchesSearchTerm1 || matchesSearchTerm2;
  });

  currentPage = 1; // Reset ke halaman pertama setelah pencarian
  displayDataPerColumn(filteredData);
  createPaginationButtons();
}

// Terapkan nilai fontSize ke input field saat halaman dimuat
document.getElementById("fontSizeInput").value = fontSize;

document.getElementById("fontSizeInput").addEventListener("input", (event) => {
  fontSize = parseInt(event.target.value, 10);

  // Simpan nilai baru ke localStorage
  localStorage.setItem("fontSize", fontSize);

  // Terapkan perubahan font size
  displayDataPerColumn(filteredData);
});

function toggleTheme() {
  // Toggle dark mode on body and relevant elements
  const body = document.body;
  const container = document.querySelector(".container");
  const buttons = document.querySelectorAll("button");
  const table = document.querySelector("table");
  const themeToggleButton = document.getElementById("themeToggleButton");
  const modalContent = document.getElementById("modalContent");

  // Toggle the dark mode class
  body.classList.toggle("dark-mode");
  container.classList.toggle("dark-mode");
  themeToggleButton.classList.toggle("dark-mode");
  modalContent.classList.toggle("dark-mode");

  // Toggle dark mode class for each button
  buttons.forEach((button) => {
    button.classList.toggle("dark-mode");
  });

  // Toggle dark mode for table
  if (table) {
    table.classList.toggle("dark-mode");
  }

  // Change button text to reflect the current mode
  if (body.classList.contains("dark-mode")) {
    themeToggleButton.innerHTML = `<svg width="30" height="30">
          <circle cx="15" cy="15" r="6" fill="currentColor" />

          <line
            id="ray"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            x1="15"
            y1="1"
            x2="15"
            y2="4"
          ></line>

          <use href="#ray" transform="rotate(45 15 15)" />
          <use href="#ray" transform="rotate(90 15 15)" />
          <use href="#ray" transform="rotate(135 15 15)" />
          <use href="#ray" transform="rotate(180 15 15)" />
          <use href="#ray" transform="rotate(225 15 15)" />
          <use href="#ray" transform="rotate(270 15 15)" />
          <use href="#ray" transform="rotate(315 15 15)" />
        </svg>`;
  } else {
    themeToggleButton.innerHTML = `<svg width="30" height="30">
          <path
            fill="currentColor"
            d="
              M 23, 5
              A 12 12 0 1 0 23, 25
              A 12 12 0 0 1 23, 5"
          />
        </svg>`;
  }
}

function showDetailModal(row) {
  const modal = document.getElementById("detailModal");
  const modalContent = document.getElementById("modalContent");

  // Memecah string "contoh"
  const contoh = row["contoh"] || "";
  let sentencetext = "-";
  let romajitext = "-";
  let indonesiatext = "-";

  if (contoh.includes("++") && contoh.includes("--")) {
    const parts = contoh.split("++");
    sentencetext = parts[0].trim(); // Sebelum "++"

    const remainingParts = parts[1].split("--");
    romajitext = remainingParts[0].trim(); // Sebelum "--"
    indonesiatext = remainingParts[1].trim(); // Setelah "--"
  }

  const kanjiTeks = row["kanji"] || "";

  let KeteranganTeks = "";

  if (kanjiTeks && kanjiTeks !== "-") {
    let keterangan = []; // Gunakan array untuk menampung keterangan
    kanjiTeks.split("").forEach((char) => {
      // Cari arti dari karakter KanjiTeks di excelData2
      const ket = excelData2.find((row) => row.Kanji === char)?.Keterangan;

      if (ket && ket !== "nonkanji") {
        // Tambahkan tombol untuk karakter Kanji
        keterangan.push(`
          <div>
            ${ket} 
            <span class="show-related" data-char="${char}" style="margin-left: 5px; color: blue; cursor: pointer; text-decoration: underline;">Lihat Terkait</span>
          </div>
        `);
      } else if (ket == "nonkanji") {
        // Tidak melakukan apa-apa
      } else {
        keterangan.push(`<strong>Kanji ${char}</strong> : Unknown`);
      }
    });
    KeteranganTeks = keterangan.join("<br />");
  } else {
    KeteranganTeks = row["keterangan"] || "-";
  }

  // Tampilkan data tertentu dalam modal
  modalContent.innerHTML = `
      <div>
        <div class="character">${
          row["kanji"] && row["kanji"] !== "-"
            ? row["kanji"]
            : row["hiragana"] && row["hiragana"] !== "-"
            ? row["hiragana"]
            : row["katakana"] || "-"
        }</div>
        <div>
          <div class="detailContent">
            <div>
              <strong>${
                row["katakana"] && row["katakana"] !== "-"
                  ? row["katakana"]
                  : row["hiragana"] || "-"
              }</strong>
              <br />
              <strong>${row["romaji"] || "-"}</strong>
              <br />
            </div>
            <div id="meaning-container">
              <span id="toggle-meaning" style="color: #2196f3; cursor: pointer;">Show Meaning</span>
              <div id="meaning" style="display: none; margin-top: 8px; text-align: right;">
                <strong>${row["inggris"] || "-"}</strong>
                <br />
                <div>${row["indonesia"] || "-"}</div>
              </div>
            </div>
          </div>
          <div style="margin-top: 15px">
            ${KeteranganTeks || "-"}
          </div>
          <div style="margin-top: 15px; text-align: center;">
          <div class="sentence-example">${sentencetext || "-"}</div>
            <div>
              <span id="toggle-romaji" style="color: #2196f3; cursor: pointer;">Show Romaji</span>
              <div id="romaji-text" style="display: none; margin-top: 8px;">
                ${romajitext || "-"}
              </div>
            </div>
            <br />
            <div>
              <span id="toggle-indonesia" style="color: #2196f3; cursor: pointer;">Show Indonesia</span>
              <div id="indonesia-text" style="display: none;">
                ${indonesiatext || "-"}
              </div>
            </div>
          </div>
        </div>
      </div>
  `;

  // Menambahkan event listener untuk tombol toggle
  modalContent
    .querySelector("#toggle-meaning")
    .addEventListener("click", function () {
      const meaningDiv = modalContent.querySelector("#meaning");
      meaningDiv.style.display = "block"; // Tampilkan konten
      this.style.display = "none"; // Hilangkan tombol "Show Meaning"
    });

  modalContent
    .querySelector("#toggle-romaji")
    .addEventListener("click", function () {
      const romajiDiv = modalContent.querySelector("#romaji-text");
      romajiDiv.style.display = "block"; // Tampilkan konten
      this.style.display = "none"; // Hilangkan tombol "Show Romaji"
    });

  modalContent
    .querySelector("#toggle-indonesia")
    .addEventListener("click", function () {
      const indonesiaDiv = modalContent.querySelector("#indonesia-text");
      indonesiaDiv.style.display = "block"; // Tampilkan konten
      this.style.display = "none"; // Hilangkan tombol "Show Indonesia"
    });

  // Tambahkan event listener untuk tombol "Lihat Terkait"
  modalContent.querySelectorAll(".show-related").forEach((button) => {
    button.addEventListener("click", function () {
      const char = this.getAttribute("data-char");
      showRelatedModal(char); // Panggil fungsi untuk modal baru
    });
  });

  // Tampilkan modal
  modal.style.display = "block";
}

// Tutup modal saat tombol "close" ditekan
document.querySelector(".close-button").addEventListener("click", () => {
  document.getElementById("detailModal").style.display = "none";
});

// Tutup modal jika pengguna mengklik di luar modal
window.addEventListener("click", (event) => {
  const modal = document.getElementById("detailModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Tambahkan event listener untuk tombol spasi
document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault(); // Mencegah scroll default saat spasi ditekan
    const modal = document.getElementById("detailModal");
    const relatedModal = document.getElementById("relatedModal");
    const isModalOpen = modal.style.display === "block";
    const isRelatedModalOpen = relatedModal.style.display === "block";

    if (isRelatedModalOpen) {
      // Tutup modal jika sedang terbuka
      relatedModal.style.display = "none";
    } else if (isModalOpen) {
      // Tutup modal jika sedang terbuka
      modal.style.display = "none";
    } else {
      // Jika modal belum terbuka, tampilkan modal dengan data baris pertama
      const startIndex = (currentPage - 1) * rowsPerPage;
      const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);
      const currentData = filteredData.slice(startIndex, endIndex);

      if (currentData.length > 0) {
        showDetailModal(currentData[0]); // Tampilkan modal untuk baris pertama
      }
    }
  }
});

function hideData() {
  // Menyembunyikan tombol pagination dan input lainnya jika tidak ada data
  document.body.style.height = "100vh";
  document.getElementById("searchArea").classList.remove("show");
  document.getElementById("shuffleButton").style.display = "none";
  document.getElementById("goToPageLabel").style.display = "none";
  document.getElementById("pageInput").style.display = "none";
  document.getElementById("goToPageButton").style.display = "none";
  document.getElementById("toggleButtonArea").style.display = "none";
  document.getElementById("deleteDataButton").style.display = "none";
  document.getElementById("pagination").innerHTML = "";
  document.getElementById("currentPageDisplay").innerHTML = "";
  document.getElementById("showDataInline").innerHTML = "";
  document.getElementById("toggleDataInline").style.display = "none";
}

// Fungsi untuk menghapus data dari localStorage dan tampilan
function deleteData() {
  // Menampilkan konfirmasi untuk menghapus data
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus data? Data akan hilang dari localStorage dan tampilan."
  );

  // Jika pengguna memilih "OK", maka data akan dihapus
  if (isConfirmed) {
    // Hapus data dari localStorage
    localStorage.removeItem("uploadedExcelData");

    // Hapus data dari tampilan
    filteredData = []; // Kosongkan data yang ditampilkan
    displayDataPerColumn(filteredData); // Perbarui tampilan untuk menampilkan data kosong
    hideData();

    // Menampilkan alert bahwa data telah berhasil dihapus
    alert("Data telah berhasil dihapus.");
  } else {
    // Jika pengguna memilih "Cancel", tidak ada yang dihapus
    alert("Data tidak dihapus.");
  }
  document.getElementById("buttonReadExcel").style.backgroundColor = "#eaac02";
}

function deleteData2() {
  // Menampilkan konfirmasi untuk menghapus data
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus data? Data akan hilang dari localStorage dan tampilan."
  );

  // Jika pengguna memilih "OK", maka data akan dihapus
  if (isConfirmed) {
    // Hapus data dari localStorage
    localStorage.removeItem("uploadedExcelData2");

    // Hapus data dari tampilan
    filteredData2 = []; // Kosongkan data yang ditampilkan
    excelData2 = []; // Kosongkan data yang ditampilkan

    document.getElementById("buttonReadExcel2").style.backgroundColor =
      "#eaac02";

    document.getElementById("deleteDataButton2").style.display = "none";
    alert("Data telah berhasil dihapus.");
  } else {
    // Jika pengguna memilih "Cancel", tidak ada yang dihapus
    alert("Data tidak dihapus.");
  }
}

// Menambahkan event listener ke tombol delete
document
  .getElementById("deleteDataButton")
  .addEventListener("click", deleteData);
document
  .getElementById("deleteDataButton2")
  .addEventListener("click", deleteData2);

function showTemporaryNotification(message) {
  // Buat elemen notifikasi
  const notification = document.createElement("div");
  notification.innerText = message;
  notification.style.position = "fixed";
  notification.style.top = "20px";
  notification.style.right = "20px";
  notification.style.backgroundColor = "#4caf50";
  notification.style.color = "#fff";
  notification.style.padding = "10px 20px";
  notification.style.borderRadius = "5px";
  notification.style.boxShadow = "0 2px 5px rgba(0, 0, 0, 0.2)";
  notification.style.zIndex = "1000";

  // Tambahkan notifikasi ke body
  document.body.appendChild(notification);

  // Hapus notifikasi setelah 1 detik
  setTimeout(() => {
    document.body.removeChild(notification);
  }, 2000);
}

function showDataInLine() {
  // Buat elemen notifikasi
  const showData = document.getElementById("showDataInline");
  let dataInline = "";
  let datakanji = [];

  if (filteredData) {
    filteredData.forEach((data) => {
      if (data.kanji && data.kanji !== "-") {
        datakanji.push(data.kanji);
      } else {
      }
    });
    dataInline = datakanji.join("");
  } else {
    excelData.forEach((data) => {
      if (data.kanji && data.kanji !== "-") {
        datakanji.push(data.kanji);
      } else {
        // tidak lakukan apapun
      }
    });
    dataInline = datakanji.join("");
  }

  showData.innerHTML = dataInline;
}

document
  .getElementById("toggleDataInline")
  .addEventListener("click", function () {
    const button = document.getElementById("toggleDataInline");
    const dataDiv = document.getElementById("showDataInline");

    // Tampilkan teks pada div dan ubah warna tombol
    if (dataDiv.innerHTML === "") {
      showDataInLine();
      button.style.backgroundColor = "#2196f3";
    } else {
      dataDiv.innerHTML = "";
      button.style.backgroundColor = "red";
    }
  });

document.getElementById("consoleButton").addEventListener("click", () => {
  console.log(excelData);
  console.log(excelData2);
});

// Fungsi untuk menampilkan modal baru dengan data terkait
function showRelatedModal(char) {
  const modal = document.getElementById("relatedModal");
  const modalContent = document.getElementById("relatedModalContent");

  // Cari data yang relevan dari excelData
  const relatedData = excelData.filter((row) => row["kanji"]?.includes(char));

  // Tampilkan data dalam modal sebagai tabel
  modalContent.innerHTML = `
  <table style="width: 100%; border-collapse: collapse; text-align: left;">
    <thead>
      <tr>
        <th style="border-bottom: 1px solid #ddd; padding: 8px;">Kanji</th>
        <th style="border-bottom: 1px solid #ddd; padding: 8px;">Romaji</th>
        <th style="border-bottom: 1px solid #ddd; padding: 8px;">Indonesia</th>
      </tr>
    </thead>
    <tbody>
      ${relatedData
        .map(
          (row) => `
          <tr>
            <td style="border-bottom: 1px solid #ddd; padding: 8px;"><strong style="font-size:35px;">${
              row["kanji"] || "-"
            }</strong></td>
            <td style="border-bottom: 1px solid #ddd; padding: 8px;">${
              row["romaji"] || "-"
            }</td>
            <td style="border-bottom: 1px solid #ddd; padding: 8px;">${
              row["indonesia"] || "-"
            }</td>
          </tr>
        `
        )
        .join("")}
    </tbody>
  </table>
`;

  modal.style.display = "block";
}

// Tutup modal saat tombol "close" ditekan
document.querySelector(".close-button2").addEventListener("click", () => {
  document.getElementById("relatedModal").style.display = "none";
});

// Tutup modal jika pengguna mengklik di luar modal
window.addEventListener("click", (event) => {
  const modal = document.getElementById("relatedModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
});
