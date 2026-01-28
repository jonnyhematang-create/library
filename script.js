
let daftarBuku = JSON.parse(localStorage.getItem("daftarBuku")) || [];

function simpanData() {
    localStorage.setItem("daftarBuku", JSON.stringify(daftarBuku));
}

function tambahBuku() {
    let judul = document.getElementById("judul").value;
    let pengarang = document.getElementById("pengarang").value;
    let kategori = document.getElementById("kategori").value;
    let link = document.getElementById("link").value;

    if (!judul || !pengarang || !kategori || !link) {
        alert("Semua data wajib diisi!");
        return;
    }

    daftarBuku.push({judul, pengarang, kategori, link});
    simpanData();
    tampilkanBuku();

    document.getElementById("judul").value="";
    document.getElementById("pengarang").value="";
    document.getElementById("kategori").selectedIndex=0;
    document.getElementById("link").value="";
}

function tampilkanBuku(filter="all") {
    let area = document.getElementById("listBuku");
    area.innerHTML = "";

    daftarBuku.forEach(b => {
        if (filter !== "all" && b.kategori !== filter) return;

        let d = document.createElement("div");
        d.className="buku-item";
        d.innerHTML = `<h3>${b.judul}</h3>
        <p><b>Pengarang:</b> ${b.pengarang}</p>
        <p><b>Kategori:</b> ${b.kategori}</p>
        <a href="${b.link}" target="_blank">Buka Buku</a>`;
        area.appendChild(d);
    });
}

function filterKategori(k) { tampilkanBuku(k); }
window.onload = ()=>tampilkanBuku();
