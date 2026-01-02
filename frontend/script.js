function ambilAntrian() {
  const nama = document.getElementById("nama").value;
  const poli = document.getElementById("poli").value;

  if (!nama || !poli) {
    document.getElementById("hasil").innerText =
      "❗ Nama dan Poli wajib diisi";
    return;
  }

  fetch("http://localhost/antrian", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ nama, poli })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById("hasil").innerText =
      "✅ Nomor antrian Anda: " + data.nomor_antrian;
  });
}
