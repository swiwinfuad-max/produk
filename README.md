<!-- <!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Survei Gejala Penyakit</title>
</head>
<body>
  <h2>Survei Gejala Penyakit</h2>
  <form id="surveiForm">
    <label><input type="checkbox" name="gejala" value="demam"> Demam</label><br>
    <label><input type="checkbox" name="gejala" value="batuk"> Batuk</label><br>
    <label><input type="checkbox" name="gejala" value="pilek"> Pilek</label><br>
    <label><input type="checkbox" name="gejala" value="sesak"> Sesak Napas</label><br>
    <label><input type="checkbox" name="gejala" value="haus"> Sering Haus</label><br>
    <button type="button" onclick="diagnosa()">Lihat Hasil</button>
  </form>

  <h3>Hasil Diagnosa:</h3>
  <p id="hasil"></p>
  <script src="main.js"></script>
</body>
</html> -->



<!-- <!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📝 Survei Gejala Kesehatan</title>
    <link rel="stylesheet" href="style.css"> 
</head>
<body>
    <div class="container">
        <h2>Survei Gejala Kesehatan</h2>
        <p class="subtitle">Silakan centang semua gejala yang Anda rasakan:</p>

        <form id="surveiForm">
            <div class="gejala-group">
                <h3>Gejala Umum</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="demam"> Demam Tinggi (di atas 38°C)</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="batuk"> Batuk Kering atau Berdahak</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="pilek"> Pilek / Hidung Tersumbat</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="pusing"> Sakit Kepala / Pusing</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="lemas"> Kelelahan Ekstrem / Lemas</label>
            </div>

            <div class="gejala-group">
                <h3>Gejala Pernapasan</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="sesak"> Sesak Napas atau Sulit Bernapas</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="tenggorokan"> Sakit Tenggorokan</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="dada"> Nyeri Dada</label>
            </div>
            
            <div class="gejala-group">
                <h3>Gejala Lainnya</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="mual"> Mual atau Muntah</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="diare"> Diare</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="haus"> Sering Haus dan Lapar (berlebihan)</label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="ruam"> Ruam Kulit / Gatal-gatal</label>
            </div>

            <button type="button" onclick="diagnosa()">Submit Survei & Lihat Hasil</button>
        </form>

        <div class="hasil-container">
            <h3>🔬 Hasil Diagnosa Sementara:</h3>
            <p id="hasil">Silakan centang gejala dan tekan tombol untuk melihat hasilnya.</p>
        </div>
    </div>

    <script src="main.js"></script> 
</body>
</html> -->





<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📝 Survei Gejala Kesehatan</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f0f2f5; /* Latar belakang abu-abu muda */
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
        }

        .container {
            background-color: #ffffff;
            padding: 30px 40px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1); /* Bayangan lembut */
            width: 100%;
            max-width: 550px;
        }

        h2 {
            color: #1a73e8; /* Biru cerah */
            text-align: center;
            margin-bottom: 25px;
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 10px;
        }

        /* Styling untuk kelompok gejala */
        .gejala-group {
            margin-bottom: 20px;
            padding: 15px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
        }

        .gejala-group h3 {
            color: #3c4043;
            margin-top: 0;
            margin-bottom: 15px;
            font-size: 1.1em;
            font-weight: 600;
        }

        /* Styling untuk setiap label checkbox */
        .checkbox-label {
            display: block; /* Memastikan setiap label di baris baru */
            margin-bottom: 10px;
            padding: 10px;
            border-radius: 6px;
            transition: background-color 0.2s, box-shadow 0.2s;
            cursor: pointer;
            border: 1px solid #f0f0f0;
        }

        .checkbox-label:hover {
            background-color: #e8f0fe; /* Efek hover biru muda */
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
        }
        
        /* Memberi highlight pada label yang dicentang */
        .checkbox-label input[type="checkbox"]:checked + span {
            font-weight: bold;
            color: #1a73e8;
        }

        .checkbox-label input[type="checkbox"] {
            margin-right: 10px;
            transform: scale(1.1); /* Memperbesar checkbox sedikit */
        }
        
        .checkbox-text {
            /* Untuk memastikan teks di-styling terpisah dari input */
            display: inline-block;
        }

        /* Styling untuk tombol */
        button {
            width: 100%;
            padding: 12px;
            background-color: #1a73e8; /* Biru utama */
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
            font-weight: bold;
            transition: background-color 0.3s ease;
            margin-top: 20px;
        }

        button:hover {
            background-color: #0b59b3;
        }

        /* Styling untuk area hasil */
        .hasil-container {
            margin-top: 30px;
            padding: 20px;
            border-top: 1px solid #e0e0e0;
        }

        .hasil-container h3 {
            color: #d93025; /* Merah untuk peringatan/hasil */
            margin-top: 0;
            font-size: 1.2em;
        }

        #hasil {
            font-size: 1.05em;
            color: #333;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Survei Gejala Kesehatan</h2>

        <form id="surveiForm">
            <div class="gejala-group">
                <h3>Gejala Umum</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="demam"><span class="checkbox-text"> Demam Tinggi (di atas 38°C)</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="batuk"><span class="checkbox-text"> Batuk Kering atau Berdahak</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="pilek"><span class="checkbox-text"> Pilek / Hidung Tersumbat</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="pusing"><span class="checkbox-text"> Sakit Kepala / Pusing</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="lemas"><span class="checkbox-text"> Kelelahan Ekstrem / Lemas</span></label>
            </div>

            <div class="gejala-group">
                <h3>Gejala Pernapasan</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="sesak"><span class="checkbox-text"> Sesak Napas atau Sulit Bernapas</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="tenggorokan"><span class="checkbox-text"> Sakit Tenggorokan</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="dada"><span class="checkbox-text"> Nyeri Dada</span></label>
            </div>
            
            <div class="gejala-group">
                <h3>Gejala Lainnya</h3>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="mual"><span class="checkbox-text"> Mual atau Muntah</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="diare"><span class="checkbox-text"> Diare</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="haus"><span class="checkbox-text"> Sering Haus dan Lapar (berlebihan)</span></label>
                <label class="checkbox-label"><input type="checkbox" name="gejala" value="ruam"><span class="checkbox-text"> Ruam Kulit / Gatal-gatal</span></label>
            </div>

            <button type="button" onclick="diagnosa()">Submit Survei & Lihat Hasil</button>
        </form>

        <div class="hasil-container">
            <h3>🔬 Hasil Diagnosa Sementara:</h3>
            <p id="hasil">Silakan centang gejala dan tekan tombol untuk melihat hasilnya.</p>
        </div>
    </div>

    <script src="main.js"></script> 
</body>
</html>
