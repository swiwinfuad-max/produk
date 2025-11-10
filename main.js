
    function diagnosa() {
      const gejalaDipilih = Array.from(document.querySelectorAll('input[name="gejala"]:checked'))
                                 .map(cb => cb.value);

      let penyakit = "Tidak dapat ditentukan";

      // aturan sederhana
      if (gejalaDipilih.includes("demam") && gejalaDipilih.includes("batuk") && gejalaDipilih.includes("pilek")) {
        penyakit = "Flu";
      } else if (gejalaDipilih.includes("demam") && gejalaDipilih.includes("sesak")) {
        penyakit = "Pneumonia";
      } else if (gejalaDipilih.includes("haus")) {
        penyakit = "Diabetes";
      }

      document.getElementById("hasil").textContent = "Kemungkinan Penyakit: " + penyakit;
    }


    main.js
// function diagnosa() {
//     const form = document.getElementById('surveiForm');
//     const checkboxes = form.querySelectorAll('input[name="gejala"]:checked');
//     const hasilElement = document.getElementById('hasil');

//     if (checkboxes.length === 0) {
//         hasilElement.innerHTML = "Anda belum memilih gejala apapun.";
//         return;
//     }

//     let gejalaTerpilih = [];
//     checkboxes.forEach(checkbox => {
//         // Ambil teks label dari elemen induk
//         let labelText = checkbox.parentNode.textContent.trim();
//         gejalaTerpilih.push(labelText);
//     });

//     let pesan = `**Gejala yang Anda rasakan (${gejalaTerpilih.length} item):**<br><ul>`;
//     gejalaTerpilih.forEach(g => {
//         pesan += `<li>${g}</li>`;
//     });
//     pesan += "</ul><br><em>Disclaimer: Hasil ini hanya perkiraan. Silakan konsultasi dengan dokter untuk diagnosa medis yang akurat.</em>";
    
//     // Menggunakan innerHTML agar tag <ul> dan <li> terproses
//     hasilElement.innerHTML = pesan; 
// }