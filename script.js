const form = document.getElementById('formMahasiswa');
const tabelBody = document.querySelector('#tabelMahasiswa tbody');
let dataMahasiswa = [];

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Ambil data dari input
  const nama = document.getElementById('nama').value;
  const nim = document.getElementById('nim').value;
  const semester = document.getElementById('semester').value;
  const prodi = document.getElementById('prodi').value;
  const email = document.getElementById('email').value;

  // Buat objek data
  const mahasiswa = {
    nama,
    nim,
    semester,
    prodi,
    email
  };

  // 1. Tampilkan di console
  console.log("Data Mahasiswa Dikirim:", mahasiswa);

  // 2Tambahkan ke array
  dataMahasiswa.push(mahasiswa);

  // 3. Update tabel
  updateTable();

  // 4. Kosongkan form
  form.reset();
});

function updateTable() {
  tabelBody.innerHTML = "";
  dataMahasiswa.forEach((mhs, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${mhs.nama}</td>
        <td>${mhs.prodi}, Semester ${mhs.semester}</td>
      </tr>
    `;
    tabelBody.innerHTML += row;
  });
}