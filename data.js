// data.js — Semua topik SQL Tutorial
const TOPICS = [
  {
    section: "SQL Tutorial",
    items: [
      {
        id: "intro", title: "SQL Intro", badge: "Dasar",
        explain: "SQL (Structured Query Language) adalah bahasa standar untuk <strong>mengelola dan memanipulasi database relasional</strong>. SQL digunakan untuk menyimpan, mengambil, memperbarui, dan menghapus data. Hampir semua sistem database besar menggunakan SQL: MySQL, PostgreSQL, SQLite, SQL Server, dan Oracle.<br><br>SQL pertama kali dikembangkan di IBM pada tahun 1970-an dan menjadi standar ISO sejak 1987.",
        code: `<span class="cmt">-- SQL adalah bahasa untuk berbicara dengan database</span>
<span class="cmt">-- Contoh perintah dasar SQL</span>

<span class="kw">SELECT</span> * <span class="kw">FROM</span> Pelanggan;   <span class="cmt">-- Ambil data</span>
<span class="kw">INSERT INTO</span> Produk ...;       <span class="cmt">-- Tambah data</span>
<span class="kw">UPDATE</span> Pesanan <span class="kw">SET</span> ...;     <span class="cmt">-- Ubah data</span>
<span class="kw">DELETE FROM</span> Log ...;         <span class="cmt">-- Hapus data</span>`,
        quiz: { q: "Kepanjangan SQL adalah?", opts: ["Simple Query Language", "Structured Query Language", "Sequential Query Language", "System Query Language"], ans: 1, hint: "Structured = Terstruktur. SQL dirancang dengan struktur sintaks yang baku dan standar." }
      },
      {
        id: "syntax", title: "SQL Syntax", badge: "Dasar",
        explain: "SQL tidak case-sensitive untuk kata kunci, tapi konvensi menulisnya dengan HURUF KAPITAL. Setiap pernyataan SQL diakhiri dengan titik koma <code>;</code>. Urutan klausa penting: <code>SELECT</code> → <code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code>.",
        code: `<span class="cmt">-- Struktur dasar query SQL</span>
<span class="kw">SELECT</span>   kolom1, kolom2
<span class="kw">FROM</span>     nama_tabel
<span class="kw">WHERE</span>    kondisi
<span class="kw">GROUP BY</span> kolom1
<span class="kw">HAVING</span>   kondisi_agregat
<span class="kw">ORDER BY</span> kolom1 <span class="kw">ASC</span>;

<span class="cmt">-- SQL tidak case-sensitive untuk keyword</span>
<span class="kw">select</span> * <span class="kw">from</span> customers; <span class="cmt">-- sama dengan SELECT * FROM</span>`,
        quiz: { q: "Urutan klausa SQL yang benar adalah?", opts: ["FROM → SELECT → WHERE", "SELECT → FROM → WHERE", "WHERE → FROM → SELECT", "SELECT → WHERE → FROM"], ans: 1, hint: "SELECT selalu di awal, lalu FROM menentukan tabel, lalu WHERE menyaring baris." }
      },
      {
        id: "select", title: "SQL Select", badge: "Dasar",
        explain: "Perintah <code>SELECT</code> digunakan untuk mengambil data dari tabel. Gunakan <code>*</code> untuk semua kolom, atau sebutkan kolom tertentu. Ini adalah perintah paling sering dipakai dalam SQL.",
        code: `<span class="cmt">-- Ambil semua kolom dari tabel</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers;

<span class="cmt">-- Ambil kolom tertentu saja</span>
<span class="kw">SELECT</span> CustomerName, City, Country
<span class="kw">FROM</span> Customers;

<span class="cmt">-- Bisa juga ekspresi/kalkulasi</span>
<span class="kw">SELECT</span> Price, Price * <span class="num">1.1</span> <span class="kw">AS</span> PriceWithTax
<span class="kw">FROM</span> Products;`,
        quiz: { q: "Untuk mengambil SEMUA kolom dari tabel Products, perintahnya?", opts: ["SELECT ALL FROM Products", "SELECT * FROM Products", "GET * FROM Products", "FETCH Products"], ans: 1, hint: "Tanda asterisk (*) berarti 'semua kolom'." }
      },
      {
        id: "distinct", title: "SQL Select Distinct", badge: "Dasar",
        explain: "<code>SELECT DISTINCT</code> mengembalikan hanya nilai-nilai yang unik, menghilangkan duplikat. Berguna saat kamu ingin tahu berapa banyak kategori, negara, atau status yang berbeda dalam data.",
        code: `<span class="cmt">-- Tampilkan negara unik (tanpa duplikat)</span>
<span class="kw">SELECT DISTINCT</span> Country
<span class="kw">FROM</span> Customers;

<span class="cmt">-- Hitung berapa negara berbeda ada</span>
<span class="kw">SELECT</span> <span class="fn">COUNT</span>(<span class="kw">DISTINCT</span> Country) <span class="kw">AS</span> JumlahNegara
<span class="kw">FROM</span> Customers;`,
        quiz: { q: "Jika tabel punya 100 baris dengan 5 nilai Country berbeda, SELECT DISTINCT Country mengembalikan berapa baris?", opts: ["100", "5", "1", "Semua baris"], ans: 1, hint: "DISTINCT hanya mengembalikan nilai-nilai unik." }
      },
      {
        id: "where", title: "SQL Where", badge: "Dasar",
        explain: "Klausa <code>WHERE</code> memfilter baris berdasarkan kondisi. Operator yang bisa dipakai: <code>=</code>, <code>&lt;&gt;</code> (tidak sama), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, <code>BETWEEN</code>, <code>LIKE</code>, <code>IN</code>.",
        code: `<span class="cmt">-- Filter pelanggan dari Indonesia</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Country = <span class="str">'Indonesia'</span>;

<span class="cmt">-- Filter produk dengan harga di atas 50</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Products
<span class="kw">WHERE</span> Price > <span class="num">50</span>;

<span class="cmt">-- Operator perbandingan: =  <>  >  <  >=  <=</span>`,
        quiz: { q: "Mana query yang benar untuk mencari pelanggan bernama 'Budi'?", opts: ["SELECT * FROM Customers IF Name='Budi'", "SELECT * FROM Customers WHERE CustomerName='Budi'", "FIND Customers WHERE Name='Budi'", "SELECT Customers WHERE Name='Budi'"], ans: 1, hint: "Gunakan WHERE untuk kondisi, bukan IF." }
      },
      {
        id: "orderby", title: "SQL Order By", badge: "Dasar",
        explain: "<code>ORDER BY</code> mengurutkan hasil query. Default adalah <code>ASC</code> (ascending/naik). Gunakan <code>DESC</code> untuk urutan turun. Bisa mengurutkan berdasarkan beberapa kolom sekaligus.",
        code: `<span class="cmt">-- Urutkan dari harga terendah ke tertinggi</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Products
<span class="kw">ORDER BY</span> Price <span class="kw">ASC</span>;

<span class="cmt">-- Urutkan nama Z ke A</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">ORDER BY</span> CustomerName <span class="kw">DESC</span>;

<span class="cmt">-- Multi-kolom: negara ASC, kota DESC</span>
<span class="kw">ORDER BY</span> Country <span class="kw">ASC</span>, City <span class="kw">DESC</span>;`,
        quiz: { q: "DESC dalam ORDER BY artinya?", opts: ["Dari terkecil ke terbesar", "Dari terbesar ke terkecil", "Deskripsi kolom", "Hapus urutan"], ans: 1, hint: "DESC = descending = turun = dari besar ke kecil." }
      },
      {
        id: "and", title: "SQL And", badge: "Dasar",
        explain: "Operator <code>AND</code> menggabungkan dua atau lebih kondisi, dan <strong>semua kondisi harus bernilai TRUE</strong> agar baris diambil.",
        code: `<span class="cmt">-- Pelanggan dari Jerman DAN kota Berlin</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Country = <span class="str">'Germany'</span>
  <span class="kw">AND</span> City = <span class="str">'Berlin'</span>;

<span class="cmt">-- Bisa banyak kondisi AND sekaligus</span>
<span class="kw">WHERE</span> Country = <span class="str">'Indonesia'</span>
  <span class="kw">AND</span> City = <span class="str">'Jakarta'</span>
  <span class="kw">AND</span> Age > <span class="num">18</span>;`,
        quiz: { q: "AND mengembalikan baris jika?", opts: ["Salah satu kondisi TRUE", "Semua kondisi TRUE", "Tidak ada kondisi TRUE", "Kondisi pertama TRUE"], ans: 1, hint: "AND = semua harus terpenuhi." }
      },
      {
        id: "or", title: "SQL Or", badge: "Dasar",
        explain: "Operator <code>OR</code> mengembalikan baris jika <strong>salah satu kondisi bernilai TRUE</strong>. Bisa dikombinasikan dengan AND menggunakan tanda kurung untuk menghindari ambiguitas.",
        code: `<span class="cmt">-- Pelanggan dari Jerman ATAU Prancis</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Country = <span class="str">'Germany'</span>
  <span class="kw">OR</span> Country = <span class="str">'France'</span>;

<span class="cmt">-- Kombinasi AND + OR (pakai kurung!)</span>
<span class="kw">WHERE</span> (Country = <span class="str">'Germany'</span> <span class="kw">OR</span> Country = <span class="str">'France'</span>)
  <span class="kw">AND</span> City = <span class="str">'Paris'</span>;`,
        quiz: { q: "OR mengembalikan baris jika?", opts: ["Semua kondisi TRUE", "Setidaknya satu kondisi TRUE", "Tidak ada kondisi TRUE", "Kondisi terakhir TRUE"], ans: 1, hint: "OR = salah satu sudah cukup." }
      },
      {
        id: "not", title: "SQL Not", badge: "Dasar",
        explain: "<code>NOT</code> membalik kondisi. <code>NOT TRUE</code> menjadi FALSE dan sebaliknya. Sering dipakai bersama <code>IN</code>, <code>LIKE</code>, <code>BETWEEN</code>, dan <code>NULL</code>.",
        code: `<span class="cmt">-- Pelanggan yang BUKAN dari Jerman</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE NOT</span> Country = <span class="str">'Germany'</span>;

<span class="cmt">-- Sama dengan menggunakan <></span>
<span class="kw">WHERE</span> Country <> <span class="str">'Germany'</span>

<span class="cmt">-- NOT LIKE, NOT IN, NOT BETWEEN</span>
<span class="kw">WHERE</span> Country <span class="kw">NOT IN</span> (<span class="str">'USA'</span>, <span class="str">'UK'</span>);`,
        quiz: { q: "WHERE NOT Country='USA' artinya?", opts: ["Hanya tampilkan USA", "Tampilkan semua kecuali USA", "Hapus USA dari tabel", "Error syntax"], ans: 1, hint: "NOT membalik kondisi — kebalikan dari =." }
      },
      {
        id: "insert", title: "SQL Insert Into", badge: "Dasar",
        explain: "<code>INSERT INTO</code> digunakan untuk menambah baris baru ke tabel. Bisa menyebutkan kolom tertentu atau memasukkan semua kolom sesuai urutan.",
        code: `<span class="cmt">-- Insert dengan menyebut kolom</span>
<span class="kw">INSERT INTO</span> Customers (CustomerName, City, Country)
<span class="kw">VALUES</span> (<span class="str">'Budi Santoso'</span>, <span class="str">'Jakarta'</span>, <span class="str">'Indonesia'</span>);

<span class="cmt">-- Insert banyak baris sekaligus</span>
<span class="kw">INSERT INTO</span> Customers (CustomerName, City, Country)
<span class="kw">VALUES</span>
  (<span class="str">'Ani'</span>, <span class="str">'Bandung'</span>, <span class="str">'Indonesia'</span>),
  (<span class="str">'Citra'</span>, <span class="str">'Surabaya'</span>, <span class="str">'Indonesia'</span>);`,
        quiz: { q: "Perintah untuk menambah data baru ke tabel adalah?", opts: ["ADD INTO", "INSERT INTO", "PUT INTO", "CREATE INTO"], ans: 1, hint: "INSERT INTO = masukkan data ke dalam tabel." }
      },
      {
        id: "null", title: "SQL Null Values", badge: "Dasar",
        explain: "<code>NULL</code> berarti tidak ada nilai (bukan 0, bukan string kosong). Untuk mengecek NULL gunakan <code>IS NULL</code> atau <code>IS NOT NULL</code>, bukan <code>= NULL</code> karena itu tidak akan bekerja.",
        code: `<span class="cmt">-- Cari baris dengan Address kosong/NULL</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Address <span class="kw">IS NULL</span>;

<span class="cmt">-- Cari yang punya nilai Address</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Address <span class="kw">IS NOT NULL</span>;

<span class="cmt">-- SALAH: WHERE Address = NULL (tidak bekerja!)</span>`,
        quiz: { q: "Cara benar mengecek nilai NULL adalah?", opts: ["WHERE col = NULL", "WHERE col IS NULL", "WHERE col == NULL", "WHERE ISNULL(col)"], ans: 1, hint: "NULL tidak bisa dibandingkan dengan =, harus gunakan IS NULL." }
      },
      {
        id: "update", title: "SQL Update", badge: "Dasar",
        explain: "<code>UPDATE</code> mengubah data yang sudah ada. <strong>Selalu gunakan WHERE!</strong> Jika tidak, semua baris akan berubah. Ini salah satu kesalahan paling umum dan berbahaya dalam SQL.",
        code: `<span class="cmt">-- Update kota pelanggan tertentu (aman)</span>
<span class="kw">UPDATE</span> Customers
<span class="kw">SET</span> City = <span class="str">'Surabaya'</span>, Country = <span class="str">'Indonesia'</span>
<span class="kw">WHERE</span> CustomerID = <span class="num">1</span>;

<span class="cmt">-- ⚠️  BAHAYA! Tanpa WHERE = update SEMUA baris!</span>
<span class="cmt">-- UPDATE Customers SET City = 'Jakarta';</span>`,
        quiz: { q: "Mengapa WHERE penting saat menggunakan UPDATE?", opts: ["Agar query lebih cepat", "Tanpa WHERE semua baris akan diupdate", "WHERE wajib secara syntax SQL", "Agar bisa rollback"], ans: 1, hint: "Tanpa WHERE, UPDATE berlaku ke seluruh tabel — sangat berbahaya!" }
      },
      {
        id: "delete", title: "SQL Delete", badge: "Dasar",
        explain: "<code>DELETE</code> menghapus baris dari tabel. Sama seperti UPDATE, selalu gunakan <code>WHERE</code>! Gunakan <code>TRUNCATE TABLE</code> jika ingin hapus semua baris lebih cepat.",
        code: `<span class="cmt">-- Hapus pelanggan tertentu (aman)</span>
<span class="kw">DELETE FROM</span> Customers
<span class="kw">WHERE</span> CustomerID = <span class="num">5</span>;

<span class="cmt">-- ⚠️  Hapus SEMUA baris (hati-hati!)</span>
<span class="kw">DELETE FROM</span> Customers;

<span class="cmt">-- Lebih cepat untuk hapus semua</span>
<span class="kw">TRUNCATE TABLE</span> Customers;`,
        quiz: { q: "Perbedaan DELETE dan TRUNCATE TABLE?", opts: ["Tidak ada perbedaan", "DELETE bisa pakai WHERE, TRUNCATE hapus semua sekaligus lebih cepat", "TRUNCATE lebih lambat dari DELETE", "DELETE lebih berbahaya dari TRUNCATE"], ans: 1, hint: "DELETE fleksibel dengan WHERE, TRUNCATE langsung kosongkan tabel sekaligus." }
      },
      {
        id: "top", title: "SQL Select Top", badge: "Menengah",
        explain: "Membatasi jumlah baris yang dikembalikan. Sintaksnya berbeda per database: <code>TOP</code> di SQL Server, <code>LIMIT</code> di MySQL/PostgreSQL, <code>ROWNUM</code> di Oracle.",
        code: `<span class="cmt">-- SQL Server: TOP</span>
<span class="kw">SELECT TOP</span> <span class="num">5</span> * <span class="kw">FROM</span> Customers;
<span class="kw">SELECT TOP</span> <span class="num">50</span> <span class="kw">PERCENT</span> * <span class="kw">FROM</span> Customers;

<span class="cmt">-- MySQL / PostgreSQL: LIMIT</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers <span class="kw">LIMIT</span> <span class="num">5</span>;

<span class="cmt">-- 5 produk termahal</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Products
<span class="kw">ORDER BY</span> Price <span class="kw">DESC</span>
<span class="kw">LIMIT</span> <span class="num">5</span>;`,
        quiz: { q: "Di MySQL, cara mengambil 10 baris pertama adalah?", opts: ["SELECT TOP 10 * FROM tbl", "SELECT LIMIT 10 * FROM tbl", "SELECT * LIMIT 10", "SELECT * FROM tbl LIMIT 10"], ans: 3, hint: "LIMIT diletakkan di akhir query di MySQL/PostgreSQL." }
      },
      {
        id: "aggregate", title: "SQL Aggregate Functions", badge: "Menengah",
        explain: "Fungsi agregat menghitung nilai dari sekumpulan baris: <code>COUNT()</code>, <code>SUM()</code>, <code>AVG()</code>, <code>MIN()</code>, <code>MAX()</code>. Biasanya dipakai bersama <code>GROUP BY</code>.",
        code: `<span class="cmt">-- Semua fungsi agregat sekaligus</span>
<span class="kw">SELECT</span>
  <span class="fn">COUNT</span>(*) <span class="kw">AS</span> TotalProduk,
  <span class="fn">SUM</span>(Price) <span class="kw">AS</span> TotalHarga,
  <span class="fn">AVG</span>(Price) <span class="kw">AS</span> RataRata,
  <span class="fn">MIN</span>(Price) <span class="kw">AS</span> Termurah,
  <span class="fn">MAX</span>(Price) <span class="kw">AS</span> Termahal
<span class="kw">FROM</span> Products;`,
        quiz: { q: "Fungsi mana yang menghitung TOTAL nilai numerik?", opts: ["COUNT()", "AVG()", "SUM()", "MAX()"], ans: 2, hint: "SUM = penjumlahan semua nilai." }
      },
      {
        id: "min", title: "SQL Min()", badge: "Menengah",
        explain: "<code>MIN()</code> mengembalikan nilai terkecil dalam kolom. Bisa dipakai pada angka, teks (alfabet pertama), dan tanggal (tanggal paling awal).",
        code: `<span class="cmt">-- Produk paling murah</span>
<span class="kw">SELECT</span> <span class="fn">MIN</span>(Price) <span class="kw">AS</span> HargaTermurah
<span class="kw">FROM</span> Products;

<span class="cmt">-- MIN per kategori</span>
<span class="kw">SELECT</span> CategoryID, <span class="fn">MIN</span>(Price) <span class="kw">AS</span> Termurah
<span class="kw">FROM</span> Products
<span class="kw">GROUP BY</span> CategoryID;`,
        quiz: { q: "MIN() pada kolom tanggal mengembalikan?", opts: ["Tanggal paling baru", "Tanggal paling lama/awal", "Rata-rata tanggal", "NULL"], ans: 1, hint: "MIN = nilai terkecil. Pada tanggal, yang terkecil = paling lama." }
      },
      {
        id: "max", title: "SQL Max()", badge: "Menengah",
        explain: "<code>MAX()</code> mengembalikan nilai terbesar dalam kolom. Kebalikan dari MIN(). Berguna untuk menemukan nilai tertinggi dalam dataset.",
        code: `<span class="cmt">-- Produk paling mahal</span>
<span class="kw">SELECT</span> <span class="fn">MAX</span>(Price) <span class="kw">AS</span> HargaTermahal
<span class="kw">FROM</span> Products;

<span class="cmt">-- Tanggal order terakhir</span>
<span class="kw">SELECT</span> <span class="fn">MAX</span>(OrderDate) <span class="kw">AS</span> OrderTerakhir
<span class="kw">FROM</span> Orders;`,
        quiz: { q: "SELECT MAX(Salary) FROM Employees menghasilkan?", opts: ["Gaji terendah", "Gaji rata-rata", "Gaji tertinggi", "Semua gaji"], ans: 2, hint: "MAX = nilai tertinggi/terbesar." }
      },
      {
        id: "count", title: "SQL Count()", badge: "Menengah",
        explain: "<code>COUNT(*)</code> menghitung semua baris termasuk NULL. <code>COUNT(kolom)</code> menghitung baris yang tidak NULL di kolom tersebut. <code>COUNT(DISTINCT kolom)</code> menghitung nilai unik.",
        code: `<span class="cmt">-- Hitung semua baris</span>
<span class="kw">SELECT</span> <span class="fn">COUNT</span>(*) <span class="kw">AS</span> Total <span class="kw">FROM</span> Customers;

<span class="cmt">-- Hitung yang punya Email (tidak NULL)</span>
<span class="kw">SELECT</span> <span class="fn">COUNT</span>(Email) <span class="kw">AS</span> AdaEmail <span class="kw">FROM</span> Customers;

<span class="cmt">-- Hitung negara unik yang ada</span>
<span class="kw">SELECT</span> <span class="fn">COUNT</span>(<span class="kw">DISTINCT</span> Country) <span class="kw">AS</span> JumlahNegara
<span class="kw">FROM</span> Customers;`,
        quiz: { q: "COUNT(*) vs COUNT(kolom), apa perbedaannya?", opts: ["Sama saja", "COUNT(*) hitung semua baris, COUNT(kolom) abaikan NULL", "COUNT(kolom) selalu lebih cepat", "COUNT(*) hanya untuk kolom numerik"], ans: 1, hint: "COUNT(*) termasuk NULL. COUNT(kolom) skip NULL." }
      },
      {
        id: "sum", title: "SQL Sum()", badge: "Menengah",
        explain: "<code>SUM()</code> menjumlahkan semua nilai numerik dalam kolom. Mengabaikan nilai NULL secara otomatis.",
        code: `<span class="cmt">-- Total kuantitas yang pernah dipesan</span>
<span class="kw">SELECT</span> <span class="fn">SUM</span>(Quantity) <span class="kw">AS</span> TotalQuantity
<span class="kw">FROM</span> OrderDetails;

<span class="cmt">-- SUM per produk</span>
<span class="kw">SELECT</span> ProductID, <span class="fn">SUM</span>(Quantity) <span class="kw">AS</span> TotalTerjual
<span class="kw">FROM</span> OrderDetails
<span class="kw">GROUP BY</span> ProductID;`,
        quiz: { q: "SUM() dipanggil pada kolom yang berisi NULL, apa yang terjadi?", opts: ["Error", "NULL diabaikan, hitung nilai lainnya", "Hasilnya selalu NULL", "Hasilnya 0"], ans: 1, hint: "SUM() secara otomatis mengabaikan NULL." }
      },
      {
        id: "avg", title: "SQL Avg()", badge: "Menengah",
        explain: "<code>AVG()</code> menghitung nilai rata-rata numerik. Juga mengabaikan NULL (bukan dihitung sebagai 0).",
        code: `<span class="cmt">-- Harga rata-rata semua produk</span>
<span class="kw">SELECT</span> <span class="fn">AVG</span>(Price) <span class="kw">AS</span> RataRataHarga
<span class="kw">FROM</span> Products;

<span class="cmt">-- Rata-rata harga per kategori</span>
<span class="kw">SELECT</span> CategoryID, <span class="fn">AVG</span>(Price) <span class="kw">AS</span> AvgHarga
<span class="kw">FROM</span> Products
<span class="kw">GROUP BY</span> CategoryID
<span class="kw">ORDER BY</span> AvgHarga <span class="kw">DESC</span>;`,
        quiz: { q: "Kolom berisi [10, 20, NULL, 30]. AVG() menghasilkan?", opts: ["15", "20", "Error karena ada NULL", "NULL"], ans: 1, hint: "AVG abaikan NULL: (10+20+30)/3 = 20." }
      },
      {
        id: "like", title: "SQL Like", badge: "Menengah",
        explain: "<code>LIKE</code> digunakan untuk pencocokan pola pada string. <code>%</code> mewakili nol atau lebih karakter apapun. <code>_</code> mewakili tepat satu karakter.",
        code: `<span class="cmt">-- Nama yang diawali huruf 'B'</span>
<span class="kw">WHERE</span> CustomerName <span class="kw">LIKE</span> <span class="str">'B%'</span>;

<span class="cmt">-- Nama yang diakhiri 'a'</span>
<span class="kw">WHERE</span> CustomerName <span class="kw">LIKE</span> <span class="str">'%a'</span>;

<span class="cmt">-- Ada kata 'an' di mana saja</span>
<span class="kw">WHERE</span> CustomerName <span class="kw">LIKE</span> <span class="str">'%an%'</span>;

<span class="cmt">-- Tepat 4 karakter, huruf ke-2 adalah 'a'</span>
<span class="kw">WHERE</span> CustomerName <span class="kw">LIKE</span> <span class="str">'_a__'</span>;`,
        quiz: { q: "LIKE '_a%' cocok dengan nama mana?", opts: ["Ahmad", "Banu", "Sari", "Candra"], ans: 1, hint: "_ = 1 karakter apapun, lalu 'a', lalu % = apapun. Karakter ke-2 harus 'a'. 'Banu' = B-a-nu ✓" }
      },
      {
        id: "wildcards", title: "SQL Wildcards", badge: "Menengah",
        explain: "Wildcard adalah karakter spesial dalam <code>LIKE</code>: <code>%</code> (nol atau lebih karakter), <code>_</code> (tepat satu karakter). Di SQL Server ada <code>[]</code> untuk range karakter.",
        code: `<span class="cmt">-- % = nol atau lebih karakter apapun</span>
<span class="kw">WHERE</span> City <span class="kw">LIKE</span> <span class="str">'%karta'</span>; <span class="cmt">-- Jakarta, dll</span>

<span class="cmt">-- _ = tepat satu karakter</span>
<span class="kw">WHERE</span> Phone <span class="kw">LIKE</span> <span class="str">'08__'</span>; <span class="cmt">-- 4 digit dari 08</span>

<span class="cmt">-- [BCD] = salah satu B, C, atau D (SQL Server)</span>
<span class="kw">WHERE</span> City <span class="kw">LIKE</span> <span class="str">'[BCD]%'</span>;`,
        quiz: { q: "Wildcard % mewakili?", opts: ["Tepat 1 karakter", "Nol atau lebih karakter apapun", "Hanya angka", "Hanya huruf"], ans: 1, hint: "% = wildcard bebas, bisa nol karakter pun." }
      },
      {
        id: "in", title: "SQL In", badge: "Menengah",
        explain: "<code>IN</code> adalah cara singkat untuk beberapa kondisi <code>OR</code>. Lebih bersih dan mudah dibaca. Bisa juga menerima subquery.",
        code: `<span class="cmt">-- Lebih singkat dari OR berantai</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Country <span class="kw">IN</span> (<span class="str">'Indonesia'</span>, <span class="str">'Malaysia'</span>, <span class="str">'Singapore'</span>);

<span class="cmt">-- Kebalikan: NOT IN</span>
<span class="kw">WHERE</span> Country <span class="kw">NOT IN</span> (<span class="str">'USA'</span>, <span class="str">'UK'</span>);

<span class="cmt">-- IN dengan subquery</span>
<span class="kw">WHERE</span> CustomerID <span class="kw">IN</span> (<span class="kw">SELECT</span> CustomerID <span class="kw">FROM</span> Orders);`,
        quiz: { q: "IN ('A','B','C') setara dengan?", opts: ["= 'A' AND = 'B' AND = 'C'", "= 'A' OR = 'B' OR = 'C'", "LIKE 'A%B%C'", "BETWEEN 'A' AND 'C'"], ans: 1, hint: "IN = OR yang dipersingkat dan lebih rapi." }
      },
      {
        id: "between", title: "SQL Between", badge: "Menengah",
        explain: "<code>BETWEEN</code> memfilter nilai dalam rentang tertentu (inklusif di kedua ujung). Bisa untuk angka, teks, dan tanggal.",
        code: `<span class="cmt">-- Produk harga antara 10 dan 50</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Products
<span class="kw">WHERE</span> Price <span class="kw">BETWEEN</span> <span class="num">10</span> <span class="kw">AND</span> <span class="num">50</span>;

<span class="cmt">-- Order dalam rentang tanggal</span>
<span class="kw">WHERE</span> OrderDate <span class="kw">BETWEEN</span> <span class="str">'2024-01-01'</span> <span class="kw">AND</span> <span class="str">'2024-12-31'</span>;

<span class="cmt">-- NOT BETWEEN: di luar rentang</span>
<span class="kw">WHERE</span> Price <span class="kw">NOT BETWEEN</span> <span class="num">10</span> <span class="kw">AND</span> <span class="num">50</span>;`,
        quiz: { q: "BETWEEN 10 AND 20 mencakup nilai 10 dan 20?", opts: ["Tidak, hanya 11-19", "Ya, inklusif di kedua ujung", "Tergantung database", "Tidak, hanya 10 saja"], ans: 1, hint: "BETWEEN bersifat inklusif = termasuk nilai batas kiri dan kanan." }
      },
      {
        id: "aliases", title: "SQL Aliases", badge: "Menengah",
        explain: "<code>AS</code> memberi nama sementara pada kolom atau tabel. Membuat output lebih mudah dibaca dan wajib dipakai saat menggunakan fungsi agregat.",
        code: `<span class="cmt">-- Alias untuk kolom</span>
<span class="kw">SELECT</span> CustomerName <span class="kw">AS</span> Nama,
       City <span class="kw">AS</span> Kota
<span class="kw">FROM</span> Customers;

<span class="cmt">-- Alias untuk tabel (shorthand JOIN)</span>
<span class="kw">SELECT</span> c.CustomerName, o.OrderDate
<span class="kw">FROM</span> Customers <span class="kw">AS</span> c
<span class="kw">JOIN</span> Orders <span class="kw">AS</span> o <span class="kw">ON</span> c.CustomerID = o.CustomerID;`,
        quiz: { q: "Apa kegunaan alias (AS) dalam SQL?", opts: ["Mengubah nama kolom secara permanen", "Memberi nama sementara untuk keterbacaan", "Mempercepat eksekusi query", "Wajib digunakan bersama WHERE"], ans: 1, hint: "Alias hanya berlaku untuk query tersebut, tidak mengubah nama asli." }
      },
      {
        id: "joins", title: "SQL Joins", badge: "Menengah",
        explain: "<code>JOIN</code> menggabungkan baris dari dua tabel atau lebih berdasarkan kolom yang berhubungan. Ada 4 jenis utama: INNER JOIN, LEFT JOIN, RIGHT JOIN, dan FULL OUTER JOIN.",
        code: `<span class="cmt">-- INNER JOIN: hanya yang cocok di kedua tabel</span>
<span class="kw">SELECT</span> o.OrderID, c.CustomerName
<span class="kw">FROM</span> Orders o
<span class="kw">INNER JOIN</span> Customers c <span class="kw">ON</span> o.CustomerID = c.CustomerID;

<span class="cmt">-- Jenis JOIN:</span>
<span class="cmt">-- INNER JOIN  : hanya irisan</span>
<span class="cmt">-- LEFT JOIN   : semua kiri + irisan</span>
<span class="cmt">-- RIGHT JOIN  : semua kanan + irisan</span>
<span class="cmt">-- FULL JOIN   : semua dari kedua tabel</span>`,
        quiz: { q: "JOIN menghubungkan tabel berdasarkan?", opts: ["Nama tabel yang sama", "Kolom yang berhubungan (biasanya FK = PK)", "Jumlah baris yang sama", "Posisi kolom yang sama"], ans: 1, hint: "JOIN didasarkan relasi kolom, biasanya Foreign Key = Primary Key." }
      },
      {
        id: "innerjoin", title: "SQL Inner Join", badge: "Menengah",
        explain: "<code>INNER JOIN</code> mengembalikan baris yang memiliki kecocokan di <strong>KEDUA tabel</strong>. Baris yang tidak cocok di salah satu tabel akan dibuang.",
        code: `<span class="cmt">-- Order yang punya customer (ada kecocokan)</span>
<span class="kw">SELECT</span> c.CustomerName, o.OrderID, o.OrderDate
<span class="kw">FROM</span> Customers c
<span class="kw">INNER JOIN</span> Orders o
  <span class="kw">ON</span> c.CustomerID = o.CustomerID;

<span class="cmt">-- "JOIN" saja = INNER JOIN (default)</span>`,
        quiz: { q: "INNER JOIN mengembalikan baris jika?", opts: ["Ada di tabel kiri saja", "Ada di tabel kanan saja", "Ada kecocokan di KEDUA tabel", "Semua baris dari kedua tabel"], ans: 2, hint: "INNER = hanya irisan, harus ada kecocokan di keduanya." }
      },
      {
        id: "leftjoin", title: "SQL Left Join", badge: "Menengah",
        explain: "<code>LEFT JOIN</code> mengembalikan <strong>SEMUA baris dari tabel kiri</strong>, ditambah baris yang cocok dari tabel kanan. Jika tidak ada kecocokan di kanan, nilainya NULL.",
        code: `<span class="cmt">-- Semua customer, termasuk yang belum pernah order</span>
<span class="kw">SELECT</span> c.CustomerName, o.OrderID
<span class="kw">FROM</span> Customers c
<span class="kw">LEFT JOIN</span> Orders o
  <span class="kw">ON</span> c.CustomerID = o.CustomerID;

<span class="cmt">-- Customer tanpa order: OrderID = NULL</span>
<span class="cmt">-- Berguna untuk cari data yang "yatim"</span>
<span class="kw">WHERE</span> o.OrderID <span class="kw">IS NULL</span>; <span class="cmt">-- customer tanpa order</span>`,
        quiz: { q: "Customer tanpa order di LEFT JOIN hasilnya?", opts: ["Tidak ditampilkan sama sekali", "Ditampilkan dengan NULL di kolom order", "Error", "Ditampilkan dengan 0 di kolom order"], ans: 1, hint: "LEFT JOIN tetap tampilkan semua baris kiri, kolom kanan jadi NULL." }
      },
      {
        id: "rightjoin", title: "SQL Right Join", badge: "Menengah",
        explain: "<code>RIGHT JOIN</code> kebalikan dari LEFT JOIN. Mengembalikan <strong>SEMUA baris dari tabel kanan</strong>, dan baris yang cocok dari tabel kiri.",
        code: `<span class="cmt">-- Semua produk, termasuk yang belum dipesan</span>
<span class="kw">SELECT</span> p.ProductName, od.OrderID
<span class="kw">FROM</span> OrderDetails od
<span class="kw">RIGHT JOIN</span> Products p
  <span class="kw">ON</span> od.ProductID = p.ProductID;

<span class="cmt">-- Produk yang belum pernah dipesan</span>
<span class="kw">WHERE</span> od.OrderID <span class="kw">IS NULL</span>;`,
        quiz: { q: "RIGHT JOIN menjamin semua baris dari?", opts: ["Tabel kiri (sebelum JOIN)", "Tabel kanan (setelah JOIN)", "Kedua tabel sekaligus", "Tidak ada jaminan"], ans: 1, hint: "RIGHT = tabel di sebelah kanan (setelah kata JOIN) dijamin semua tampil." }
      },
      {
        id: "fulljoin", title: "SQL Full Join", badge: "Menengah",
        explain: "<code>FULL OUTER JOIN</code> mengembalikan <strong>SEMUA baris dari kedua tabel</strong>. Jika tidak ada kecocokan, sisi yang kosong diisi NULL.",
        code: `<span class="cmt">-- Semua dari kiri DAN kanan</span>
<span class="kw">SELECT</span> c.CustomerName, o.OrderID
<span class="kw">FROM</span> Customers c
<span class="kw">FULL OUTER JOIN</span> Orders o
  <span class="kw">ON</span> c.CustomerID = o.CustomerID;

<span class="cmt">-- Gabungan LEFT + RIGHT JOIN</span>
<span class="cmt">-- MySQL tidak support, gunakan UNION</span>`,
        quiz: { q: "FULL OUTER JOIN mengembalikan?", opts: ["Hanya baris yang cocok", "Semua dari tabel kiri saja", "Semua dari tabel kanan saja", "Semua dari kiri DAN kanan, NULL jika tidak cocok"], ans: 3, hint: "FULL = gabungan LEFT + RIGHT JOIN." }
      },
      {
        id: "selfjoin", title: "SQL Self Join", badge: "Lanjutan",
        explain: "<code>SELF JOIN</code> adalah join tabel dengan dirinya sendiri. Berguna untuk data hierarki atau mencari hubungan dalam satu tabel (misalnya: siapa manager dari karyawan ini?).",
        code: `<span class="cmt">-- Temukan pasangan customer di kota yang sama</span>
<span class="kw">SELECT</span> A.CustomerName <span class="kw">AS</span> Pelanggan1,
       B.CustomerName <span class="kw">AS</span> Pelanggan2,
       A.City
<span class="kw">FROM</span> Customers A, Customers B
<span class="kw">WHERE</span> A.CustomerID <> B.CustomerID
  <span class="kw">AND</span> A.City = B.City;`,
        quiz: { q: "Self Join cocok untuk kasus seperti?", opts: ["Menggabungkan 2 tabel berbeda", "Mencari relasi dalam satu tabel (hierarki, manager-bawahan)", "Menghapus duplikat dari tabel", "Melakukan aggregasi data"], ans: 1, hint: "Self join = satu tabel join dengan dirinya sendiri, cocok untuk pohon/hierarki." }
      },
      {
        id: "union", title: "SQL Union", badge: "Menengah",
        explain: "<code>UNION</code> menggabungkan hasil dua atau lebih SELECT menjadi satu. Secara otomatis menghilangkan duplikat. Jumlah dan tipe kolom harus sama.",
        code: `<span class="cmt">-- Gabungkan kota dari dua tabel, hilangkan duplikat</span>
<span class="kw">SELECT</span> City <span class="kw">FROM</span> Customers
<span class="kw">UNION</span>
<span class="kw">SELECT</span> City <span class="kw">FROM</span> Suppliers
<span class="kw">ORDER BY</span> City;

<span class="cmt">-- Aturan UNION:</span>
<span class="cmt">-- Jumlah kolom harus sama</span>
<span class="cmt">-- Tipe data harus kompatibel</span>`,
        quiz: { q: "UNION otomatis melakukan apa pada hasilnya?", opts: ["Menjaga semua duplikat", "Menghilangkan duplikat", "Mengurutkan data secara alfabetis", "Menggabungkan kolom (seperti JOIN)"], ans: 1, hint: "UNION = gabungan tanpa duplikat. Pakai UNION ALL untuk jaga duplikat." }
      },
      {
        id: "unionall", title: "SQL Union All", badge: "Menengah",
        explain: "<code>UNION ALL</code> sama seperti UNION tapi <strong>menjaga semua duplikat</strong>. Lebih cepat karena tidak perlu proses deduplication.",
        code: `<span class="cmt">-- Gabungkan termasuk duplikat (lebih cepat)</span>
<span class="kw">SELECT</span> City <span class="kw">FROM</span> Customers
<span class="kw">UNION ALL</span>
<span class="kw">SELECT</span> City <span class="kw">FROM</span> Suppliers;

<span class="cmt">-- Gunakan UNION ALL jika:</span>
<span class="cmt">-- 1. Duplikat tidak masalah/diinginkan</span>
<span class="cmt">-- 2. Ingin performa lebih cepat</span>`,
        quiz: { q: "Kapan UNION ALL lebih baik dari UNION?", opts: ["Saat perlu data unik tanpa duplikat", "Saat duplikat tidak masalah dan butuh performa lebih cepat", "Saat tabel memiliki struktur berbeda", "Tidak pernah, UNION selalu lebih baik"], ans: 1, hint: "UNION ALL skip proses dedup = lebih cepat, tapi hasilnya bisa duplikat." }
      },
      {
        id: "groupby", title: "SQL Group By", badge: "Menengah",
        explain: "<code>GROUP BY</code> mengelompokkan baris dengan nilai kolom yang sama, lalu menerapkan fungsi agregat ke setiap kelompok. Kolom di SELECT yang bukan fungsi agregat harus ada di GROUP BY.",
        code: `<span class="cmt">-- Hitung jumlah customer per negara</span>
<span class="kw">SELECT</span> Country,
       <span class="fn">COUNT</span>(*) <span class="kw">AS</span> JumlahCustomer,
       <span class="fn">AVG</span>(Age) <span class="kw">AS</span> RataUsia
<span class="kw">FROM</span> Customers
<span class="kw">GROUP BY</span> Country
<span class="kw">ORDER BY</span> JumlahCustomer <span class="kw">DESC</span>;`,
        quiz: { q: "GROUP BY digunakan untuk?", opts: ["Mengurutkan data berdasarkan kolom", "Mengelompokkan baris untuk fungsi agregat", "Memfilter baris sebelum query berjalan", "Menghapus duplikat dari hasil"], ans: 1, hint: "GROUP BY + fungsi agregat = analisis data per kelompok." }
      },
      {
        id: "having", title: "SQL Having", badge: "Menengah",
        explain: "<code>HAVING</code> memfilter hasil <code>GROUP BY</code>. Berbeda dengan <code>WHERE</code> yang memfilter sebelum agregasi, HAVING memfilter <strong>setelah agregasi</strong>.",
        code: `<span class="cmt">-- Negara dengan lebih dari 5 customer</span>
<span class="kw">SELECT</span> Country, <span class="fn">COUNT</span>(*) <span class="kw">AS</span> Total
<span class="kw">FROM</span> Customers
<span class="kw">GROUP BY</span> Country
<span class="kw">HAVING</span> <span class="fn">COUNT</span>(*) > <span class="num">5</span>
<span class="kw">ORDER BY</span> Total <span class="kw">DESC</span>;

<span class="cmt">-- WHERE tidak bisa dipakai dengan fungsi agregat!</span>
<span class="cmt">-- WHERE COUNT(*) > 5  ← ERROR</span>`,
        quiz: { q: "Kapan harus pakai HAVING bukan WHERE?", opts: ["Untuk filter kolom biasa sebelum GROUP BY", "Untuk filter hasil fungsi agregat (COUNT, SUM, dll)", "Keduanya sama saja, bisa dipertukarkan", "HAVING lebih cepat dari WHERE"], ans: 1, hint: "HAVING = WHERE tapi untuk hasil setelah agregasi." }
      },
      {
        id: "exists", title: "SQL Exists", badge: "Lanjutan",
        explain: "<code>EXISTS</code> mengecek apakah subquery menghasilkan minimal satu baris. Sangat efisien karena berhenti segera setelah menemukan satu hasil.",
        code: `<span class="cmt">-- Supplier yang punya produk harga < 20</span>
<span class="kw">SELECT</span> SupplierName
<span class="kw">FROM</span> Suppliers s
<span class="kw">WHERE EXISTS</span> (
  <span class="kw">SELECT</span> <span class="num">1</span> <span class="kw">FROM</span> Products p
  <span class="kw">WHERE</span> p.SupplierID = s.SupplierID
    <span class="kw">AND</span> p.Price < <span class="num">20</span>
);`,
        quiz: { q: "EXISTS mengembalikan TRUE jika?", opts: ["Subquery menghasilkan nilai tertentu", "Subquery menghasilkan minimal 1 baris", "Subquery tidak menghasilkan baris apapun", "Selalu TRUE"], ans: 1, hint: "EXISTS hanya peduli ada atau tidak ada baris, bukan nilainya." }
      },
      {
        id: "any", title: "SQL Any", badge: "Lanjutan",
        explain: "<code>ANY</code> membandingkan nilai dengan setiap nilai dari subquery. Mengembalikan TRUE jika perbandingan TRUE untuk <strong>setidaknya satu nilai</strong>.",
        code: `<span class="cmt">-- Produk yang pernah dipesan lebih dari 5 unit</span>
<span class="kw">SELECT</span> ProductName
<span class="kw">FROM</span> Products
<span class="kw">WHERE</span> ProductID = <span class="kw">ANY</span> (
  <span class="kw">SELECT</span> ProductID <span class="kw">FROM</span> OrderDetails
  <span class="kw">WHERE</span> Quantity > <span class="num">5</span>
);

<span class="cmt">-- > ANY(10,20,30) = lebih dari 10 (min)</span>`,
        quiz: { q: "> ANY (10, 20, 30) berarti nilai harus?", opts: ["Lebih dari semua nilai (lebih dari 30)", "Lebih dari setidaknya satu nilai (lebih dari 10)", "Lebih dari rata-rata (20)", "Sama dengan salah satu nilai"], ans: 1, hint: "ANY = setidaknya satu. > ANY(10,20,30) = cukup lebih dari 10." }
      },
      {
        id: "all", title: "SQL All", badge: "Lanjutan",
        explain: "<code>ALL</code> membandingkan nilai dengan semua nilai dari subquery. Mengembalikan TRUE jika perbandingan TRUE untuk <strong>SEMUA nilai</strong>.",
        code: `<span class="cmt">-- Produk lebih mahal dari SEMUA produk kategori 1</span>
<span class="kw">SELECT</span> ProductName
<span class="kw">FROM</span> Products
<span class="kw">WHERE</span> Price > <span class="kw">ALL</span> (
  <span class="kw">SELECT</span> Price <span class="kw">FROM</span> Products
  <span class="kw">WHERE</span> CategoryID = <span class="num">1</span>
);

<span class="cmt">-- > ALL(10,20,30) = harus > 30 (max)</span>`,
        quiz: { q: "> ALL (10, 20, 30) berarti nilai harus?", opts: ["Lebih dari 10 (nilai terkecil)", "Lebih dari rata-rata (20)", "Lebih dari 30 (nilai terbesar/semua)", "Sama dengan salah satu"], ans: 2, hint: "ALL = harus semua. > ALL(10,20,30) = harus lebih dari semua = harus > 30." }
      },
      {
        id: "selectinto", title: "SQL Select Into", badge: "Lanjutan",
        explain: "<code>SELECT INTO</code> menyalin data dari satu tabel ke tabel baru yang dibuat otomatis. Berguna untuk backup atau membuat tabel ringkasan.",
        code: `<span class="cmt">-- Salin semua data ke tabel baru</span>
<span class="kw">SELECT</span> * <span class="kw">INTO</span> CustomersBackup2024
<span class="kw">FROM</span> Customers;

<span class="cmt">-- Salin hanya customer Indonesia</span>
<span class="kw">SELECT</span> * <span class="kw">INTO</span> CustomersIndonesia
<span class="kw">FROM</span> Customers
<span class="kw">WHERE</span> Country = <span class="str">'Indonesia'</span>;

<span class="cmt">-- Buat tabel kosong berstruktur sama</span>
<span class="kw">SELECT</span> * <span class="kw">INTO</span> CustomersCopy
<span class="kw">FROM</span> Customers <span class="kw">WHERE</span> <span class="num">1</span>=<span class="num">0</span>;`,
        quiz: { q: "SELECT INTO membuat tabel tujuan secara otomatis atau harus ada dulu?", opts: ["Harus ada dulu, jika tidak error", "Membuat tabel baru secara otomatis", "Tergantung database yang dipakai", "Butuh CREATE TABLE dulu"], ans: 1, hint: "SELECT INTO otomatis buat tabel baru sesuai struktur hasil SELECT." }
      },
      {
        id: "insertintoselect", title: "SQL Insert Into Select", badge: "Lanjutan",
        explain: "<code>INSERT INTO ... SELECT</code> menyalin data ke tabel yang <strong>sudah ada</strong>. Berbeda dengan SELECT INTO yang membuat tabel baru.",
        code: `<span class="cmt">-- Salin supplier Jerman ke tabel Customers</span>
<span class="kw">INSERT INTO</span> Customers (CustomerName, City, Country)
<span class="kw">SELECT</span> SupplierName, City, Country
<span class="kw">FROM</span> Suppliers
<span class="kw">WHERE</span> Country = <span class="str">'Germany'</span>;

<span class="cmt">-- Tabel tujuan harus SUDAH ADA!</span>`,
        quiz: { q: "Perbedaan INSERT INTO SELECT vs SELECT INTO?", opts: ["Tidak ada perbedaan, sama saja", "INSERT INTO SELECT ke tabel yang sudah ada. SELECT INTO buat tabel baru.", "SELECT INTO lebih cepat dari INSERT INTO SELECT", "INSERT INTO SELECT lebih aman"], ans: 1, hint: "INSERT INTO = tabel tujuan harus sudah ada. SELECT INTO = buat tabel baru." }
      },
      {
        id: "case", title: "SQL Case", badge: "Menengah",
        explain: "<code>CASE</code> adalah ekspresi IF-THEN-ELSE dalam SQL. Mengembalikan nilai berdasarkan kondisi yang dipenuhi pertama kali. Berguna untuk membuat kolom kategori.",
        code: `<span class="cmt">-- Kategorikan harga produk</span>
<span class="kw">SELECT</span> ProductName, Price,
  <span class="kw">CASE</span>
    <span class="kw">WHEN</span> Price < <span class="num">10</span>  <span class="kw">THEN</span> <span class="str">'Murah'</span>
    <span class="kw">WHEN</span> Price <span class="kw">BETWEEN</span> <span class="num">10</span> <span class="kw">AND</span> <span class="num">50</span> <span class="kw">THEN</span> <span class="str">'Menengah'</span>
    <span class="kw">ELSE</span> <span class="str">'Mahal'</span>
  <span class="kw">END</span> <span class="kw">AS</span> KategoriHarga
<span class="kw">FROM</span> Products;`,
        quiz: { q: "CASE WHEN di SQL setara dengan konstruk apa dalam pemrograman?", opts: ["Loop / Perulangan", "IF-THEN-ELSE / percabangan kondisi", "Fungsi rekursif", "JOIN antar tabel"], ans: 1, hint: "CASE = percabangan kondisi seperti if-else di bahasa pemrograman." }
      },
      {
        id: "nullfunctions", title: "SQL Null Functions", badge: "Menengah",
        explain: "Fungsi untuk menangani NULL: <code>ISNULL()</code> (SQL Server), <code>IFNULL()</code> (MySQL), <code>NVL()</code> (Oracle), <code>COALESCE()</code> (semua database) — mengganti NULL dengan nilai default.",
        code: `<span class="cmt">-- COALESCE bekerja di semua database</span>
<span class="kw">SELECT</span> ProductName,
  <span class="fn">COALESCE</span>(Price, <span class="num">0</span>) <span class="kw">AS</span> HargaAman
<span class="kw">FROM</span> Products;

<span class="cmt">-- MySQL: IFNULL(nilai, default)</span>
<span class="kw">SELECT</span> <span class="fn">IFNULL</span>(Address, <span class="str">'Tidak Diketahui'</span>)
<span class="kw">FROM</span> Customers;

<span class="cmt">-- COALESCE ambil yang pertama tidak NULL</span>
<span class="kw">SELECT</span> <span class="fn">COALESCE</span>(<span class="kw">NULL</span>, <span class="kw">NULL</span>, <span class="str">'Andi'</span>, <span class="str">'Budi'</span>); <span class="cmt">-- 'Andi'</span>`,
        quiz: { q: "COALESCE(NULL, NULL, 'Andi', 'Budi') menghasilkan nilai apa?", opts: ["NULL", "Andi", "Budi", "Error"], ans: 1, hint: "COALESCE mengembalikan nilai pertama yang BUKAN NULL." }
      },
      {
        id: "stored", title: "SQL Stored Procedures", badge: "Lanjutan",
        explain: "<code>Stored Procedure</code> adalah kumpulan pernyataan SQL yang disimpan di database dan bisa dipanggil berulang kali. Keuntungan: reusable, lebih aman (parameterized), dan lebih cepat (di-compile sekali).",
        code: `<span class="cmt">-- Buat stored procedure (SQL Server)</span>
<span class="kw">CREATE PROCEDURE</span> GetCustomerByCountry
  @Country <span class="fn">NVARCHAR</span>(<span class="num">50</span>)
<span class="kw">AS</span>
<span class="kw">BEGIN</span>
  <span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers
  <span class="kw">WHERE</span> Country = @Country;
<span class="kw">END</span>;

<span class="cmt">-- Panggil dengan parameter</span>
<span class="kw">EXEC</span> GetCustomerByCountry <span class="str">'Indonesia'</span>;`,
        quiz: { q: "Keuntungan utama menggunakan Stored Procedure?", opts: ["Hanya bisa dijalankan satu kali saja", "Reusable, aman (parameterized), lebih cepat (dikompilasi sekali)", "Tidak bisa menerima parameter", "Hanya bisa digunakan untuk SELECT"], ans: 1, hint: "SP = query tersimpan yang bisa dipanggil berkali-kali dengan parameter." }
      },
      {
        id: "comments", title: "SQL Comments", badge: "Dasar",
        explain: "Komentar dalam SQL tidak dieksekusi oleh database. Gunakan <code>--</code> untuk komentar satu baris, dan <code>/* ... */</code> untuk komentar multi-baris.",
        code: `<span class="cmt">-- Komentar satu baris (paling umum)</span>

<span class="cmt">/* Komentar
   multi-baris
   digunakan untuk blok besar */</span>

<span class="kw">SELECT</span> * <span class="kw">FROM</span> Customers; <span class="cmt">-- inline comment</span>

<span class="cmt">-- Berguna untuk dokumentasi dan debug</span>`,
        quiz: { q: "Cara menulis komentar satu baris di SQL?", opts: ["// komentar seperti JavaScript", "# komentar seperti Python", "-- komentar (dua tanda minus)", "/* komentar */"], ans: 2, hint: "SQL pakai -- (dua tanda minus) untuk komentar satu baris." }
      },
      {
        id: "operators", title: "SQL Operators", badge: "Dasar",
        explain: "SQL memiliki beberapa jenis operator: <strong>Aritmatika</strong> (+,-,*,/,%), <strong>Perbandingan</strong> (=,&lt;&gt;,&lt;,&gt;,&lt;=,&gt;=), <strong>Logika</strong> (AND, OR, NOT), dan <strong>Khusus</strong> (BETWEEN, IN, LIKE, IS NULL).",
        code: `<span class="cmt">-- Aritmatika: hitung harga diskon 10%</span>
<span class="kw">SELECT</span> ProductName,
       Price,
       Price * <span class="num">0.9</span> <span class="kw">AS</span> HargaDiskon
<span class="kw">FROM</span> Products;

<span class="cmt">-- Perbandingan & logika</span>
<span class="kw">WHERE</span> Price <> <span class="num">0</span> <span class="kw">AND</span> Stock >= <span class="num">10</span>;

<span class="cmt">-- Operator: =  <>  >  <  >=  <=  +  -  *  /  %</span>`,
        quiz: { q: "Operator <> dalam SQL memiliki arti?", opts: ["Lebih kecil dari", "Lebih besar dari", "Tidak sama dengan", "Sama dengan atau lebih besar"], ans: 2, hint: "<> adalah cara lain menulis != yang artinya tidak sama dengan." }
      }
    ]
  },
  {
    section: "SQL Database",
    items: [
      {
        id: "createdb", title: "SQL Create DB", badge: "Database",
        explain: "<code>CREATE DATABASE</code> membuat database baru di server. Nama database harus unik. Setelah dibuat, gunakan <code>USE namadb</code> (MySQL) untuk beralih ke database tersebut.",
        code: `<span class="cmt">-- Buat database baru</span>
<span class="kw">CREATE DATABASE</span> TokoBuku;

<span class="cmt">-- Beralih ke database (MySQL)</span>
<span class="kw">USE</span> TokoBuku;

<span class="cmt">-- Tampilkan daftar database (MySQL)</span>
<span class="kw">SHOW DATABASES</span>;`,
        quiz: { q: "Setelah CREATE DATABASE, apa yang harus dilakukan sebelum membuat tabel?", opts: ["Langsung buat tabel tanpa perlu apa-apa", "Restart server database dulu", "USE atau pilih database tersebut dulu", "INSERT data dulu baru buat tabel"], ans: 2, hint: "Harus beralih ke database dulu dengan USE namadb." }
      },
      {
        id: "dropdb", title: "SQL Drop DB", badge: "Database",
        explain: "<code>DROP DATABASE</code> menghapus database beserta <strong>SEMUA isinya secara permanen</strong>. Sangat berbahaya! Tidak bisa di-undo. Pastikan benar-benar yakin sebelum menjalankan.",
        code: `<span class="cmt">-- ⚠️  HATI-HATI: menghapus seluruh database!</span>
<span class="kw">DROP DATABASE</span> TokoBuku;

<span class="cmt">-- Lebih aman: cek dulu ada atau tidak</span>
<span class="kw">DROP DATABASE IF EXISTS</span> TokoBuku;

<span class="cmt">-- Semua tabel, data, views, prosedur HILANG</span>`,
        quiz: { q: "DROP DATABASE menghapus apa saja?", opts: ["Hanya tabel yang kosong", "Hanya data, struktur tabel tetap ada", "Seluruh database beserta semua isinya secara permanen", "Hanya 1 tabel tertentu"], ans: 2, hint: "DROP DATABASE = hapus segalanya tanpa sisa. Tidak bisa di-undo!" }
      },
      {
        id: "backupdb", title: "SQL Backup DB", badge: "Database",
        explain: "Backup database penting untuk pemulihan data saat terjadi kegagalan. Di SQL Server gunakan <code>BACKUP DATABASE</code>. Di MySQL gunakan <code>mysqldump</code> dari command line.",
        code: `<span class="cmt">-- SQL Server: backup ke file .bak</span>
<span class="kw">BACKUP DATABASE</span> TokoBuku
<span class="kw">TO DISK</span> = <span class="str">'C:\\backup\\TokoBuku.bak'</span>;

<span class="cmt">-- Differential backup (hanya perubahan)</span>
<span class="kw">BACKUP DATABASE</span> TokoBuku
<span class="kw">TO DISK</span> = <span class="str">'C:\\backup\\diff.bak'</span>
<span class="kw">WITH DIFFERENTIAL</span>;

<span class="cmt">-- MySQL (command line):
-- mysqldump -u root -p TokoBuku > backup.sql</span>`,
        quiz: { q: "Mengapa melakukan backup database itu penting?", opts: ["Mempercepat eksekusi query", "Pemulihan data jika terjadi kerusakan, kesalahan, atau bencana", "Mengurangi ukuran database", "Wajib dilakukan sebelum setiap SELECT"], ans: 1, hint: "Backup = jaring pengaman untuk pemulihan data ketika hal buruk terjadi." }
      },
      {
        id: "createtable", title: "SQL Create Table", badge: "Database",
        explain: "<code>CREATE TABLE</code> membuat tabel baru dengan mendefinisikan nama kolom, tipe data, dan constraint. Tipe data umum: <code>INT</code>, <code>VARCHAR</code>, <code>TEXT</code>, <code>DATE</code>, <code>DECIMAL</code>, <code>BOOLEAN</code>.",
        code: `<span class="kw">CREATE TABLE</span> Pelanggan (
  PelangganID  <span class="fn">INT</span>          <span class="kw">PRIMARY KEY AUTO_INCREMENT</span>,
  Nama         <span class="fn">VARCHAR</span>(<span class="num">100</span>) <span class="kw">NOT NULL</span>,
  Email        <span class="fn">VARCHAR</span>(<span class="num">100</span>) <span class="kw">UNIQUE</span>,
  Kota         <span class="fn">VARCHAR</span>(<span class="num">50</span>),
  Umur         <span class="fn">INT</span>          <span class="kw">CHECK</span> (Umur >= <span class="num">0</span>),
  TglDaftar    <span class="fn">DATE</span>         <span class="kw">DEFAULT</span> <span class="fn">CURRENT_DATE</span>
);`,
        quiz: { q: "Tipe data VARCHAR(100) artinya?", opts: ["Angka desimal dengan 100 digit", "String teks dengan panjang maksimal 100 karakter", "Data biner 100 byte", "Integer dengan 100 bit"], ans: 1, hint: "VARCHAR = string variabel. Angka dalam kurung = panjang maksimal karakter." }
      },
      {
        id: "droptable", title: "SQL Drop Table", badge: "Database",
        explain: "<code>DROP TABLE</code> menghapus tabel dan semua datanya secara permanen. <code>TRUNCATE TABLE</code> hanya menghapus data tapi mempertahankan struktur tabel.",
        code: `<span class="cmt">-- Hapus tabel secara permanen</span>
<span class="kw">DROP TABLE</span> Pelanggan;

<span class="cmt">-- Aman: hanya hapus jika ada</span>
<span class="kw">DROP TABLE IF EXISTS</span> Pelanggan;

<span class="cmt">-- Kosongkan data, pertahankan struktur</span>
<span class="kw">TRUNCATE TABLE</span> Pelanggan;`,
        quiz: { q: "Perbedaan TRUNCATE TABLE vs DROP TABLE?", opts: ["Keduanya sama, hapus segalanya", "TRUNCATE hapus data tapi pertahankan tabel. DROP hapus tabel beserta strukturnya.", "DROP lebih cepat dari TRUNCATE", "TRUNCATE lebih berbahaya dari DROP"], ans: 1, hint: "TRUNCATE = kosongkan data saja. DROP = hapus tabel beserta strukturnya." }
      },
      {
        id: "altertable", title: "SQL Alter Table", badge: "Database",
        explain: "<code>ALTER TABLE</code> mengubah struktur tabel yang sudah ada: menambah atau hapus kolom, mengubah tipe data, atau menambah constraint.",
        code: `<span class="cmt">-- Tambah kolom baru</span>
<span class="kw">ALTER TABLE</span> Pelanggan
<span class="kw">ADD</span> NoTelp <span class="fn">VARCHAR</span>(<span class="num">20</span>);

<span class="cmt">-- Hapus kolom</span>
<span class="kw">ALTER TABLE</span> Pelanggan
<span class="kw">DROP COLUMN</span> NoTelp;

<span class="cmt">-- Ubah tipe data kolom (MySQL)</span>
<span class="kw">ALTER TABLE</span> Pelanggan
<span class="kw">MODIFY COLUMN</span> Nama <span class="fn">VARCHAR</span>(<span class="num">200</span>);`,
        quiz: { q: "ALTER TABLE digunakan untuk keperluan apa?", opts: ["Menambah baris data baru ke tabel", "Mengubah STRUKTUR tabel (kolom, tipe data, constraint)", "Menghapus seluruh tabel dari database", "Membuat tabel baru kosong"], ans: 1, hint: "ALTER = ubah struktur tabel. Berbeda dengan INSERT/UPDATE yang mengubah data." }
      },
      {
        id: "constraints", title: "SQL Constraints", badge: "Database",
        explain: "Constraint adalah aturan yang diterapkan pada kolom untuk memastikan integritas data: <code>NOT NULL</code>, <code>UNIQUE</code>, <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>CHECK</code>, <code>DEFAULT</code>.",
        code: `<span class="kw">CREATE TABLE</span> Produk (
  ProdukID  <span class="fn">INT</span>           <span class="kw">NOT NULL UNIQUE PRIMARY KEY</span>,
  Nama      <span class="fn">VARCHAR</span>(<span class="num">100</span>) <span class="kw">NOT NULL</span>,
  Harga     <span class="fn">DECIMAL</span>(<span class="num">10</span>,<span class="num">2</span>) <span class="kw">CHECK</span> (Harga > <span class="num">0</span>),
  Stok      <span class="fn">INT</span>           <span class="kw">DEFAULT</span> <span class="num">0</span>,
  KategoriID <span class="fn">INT</span>          <span class="kw">FOREIGN KEY REFERENCES</span> Kategori(ID)
);`,
        quiz: { q: "Constraint apa yang memastikan nilai kolom selalu diisi (tidak boleh NULL)?", opts: ["UNIQUE", "DEFAULT", "NOT NULL", "CHECK"], ans: 2, hint: "NOT NULL = kolom wajib diisi, tidak boleh dibiarkan kosong." }
      },
      {
        id: "notnull", title: "SQL Not Null", badge: "Database",
        explain: "<code>NOT NULL</code> memastikan kolom tidak boleh berisi nilai NULL. Setiap kali INSERT dilakukan, kolom NOT NULL wajib diisi nilai.",
        code: `<span class="kw">CREATE TABLE</span> Karyawan (
  ID    <span class="fn">INT</span>          <span class="kw">NOT NULL</span>,       <span class="cmt">-- wajib isi</span>
  Nama  <span class="fn">VARCHAR</span>(<span class="num">100</span>) <span class="kw">NOT NULL</span>,       <span class="cmt">-- wajib isi</span>
  Gaji  <span class="fn">DECIMAL</span>(<span class="num">10</span>,<span class="num">2</span>),              <span class="cmt">-- boleh NULL</span>
  Foto  <span class="fn">TEXT</span>                          <span class="cmt">-- boleh NULL</span>
);`,
        quiz: { q: "Apa yang terjadi jika kita INSERT tanpa mengisi kolom yang memiliki constraint NOT NULL?", opts: ["Otomatis diisi nilai NULL", "Database menolak / error", "Diisi nilai 0 otomatis", "Diisi string kosong otomatis"], ans: 1, hint: "NOT NULL = database akan tolak INSERT jika kolom tersebut tidak diisi." }
      },
      {
        id: "unique", title: "SQL Unique", badge: "Database",
        explain: "<code>UNIQUE</code> memastikan semua nilai dalam kolom berbeda satu sama lain. Berbeda dengan PRIMARY KEY, satu tabel bisa punya beberapa kolom UNIQUE, dan kolom UNIQUE boleh berisi NULL.",
        code: `<span class="kw">CREATE TABLE</span> Users (
  UserID    <span class="fn">INT</span>          <span class="kw">PRIMARY KEY</span>,
  Email     <span class="fn">VARCHAR</span>(<span class="num">100</span>) <span class="kw">UNIQUE NOT NULL</span>,
  Username  <span class="fn">VARCHAR</span>(<span class="num">50</span>)  <span class="kw">UNIQUE NOT NULL</span>,
  NickName  <span class="fn">VARCHAR</span>(<span class="num">50</span>)  <span class="kw">UNIQUE</span>  <span class="cmt">-- boleh NULL</span>
);`,
        quiz: { q: "Perbedaan constraint UNIQUE dan PRIMARY KEY?", opts: ["Tidak ada perbedaan, sama saja", "PRIMARY KEY tidak boleh NULL dan hanya satu per tabel. UNIQUE boleh NULL dan bisa banyak per tabel.", "PRIMARY KEY lebih lambat dari UNIQUE", "UNIQUE hanya untuk kolom numerik"], ans: 1, hint: "PK = 1 per tabel, tidak boleh NULL. UNIQUE = bisa banyak, boleh NULL." }
      },
      {
        id: "primarykey", title: "SQL Primary Key", badge: "Database",
        explain: "<code>PRIMARY KEY</code> secara unik mengidentifikasi setiap baris dalam tabel. Harus UNIQUE dan NOT NULL. Setiap tabel sebaiknya memiliki satu Primary Key.",
        code: `<span class="cmt">-- PK satu kolom</span>
<span class="kw">CREATE TABLE</span> Produk (
  ProdukID <span class="fn">INT</span> <span class="kw">PRIMARY KEY AUTO_INCREMENT</span>,
  Nama     <span class="fn">VARCHAR</span>(<span class="num">100</span>)
);

<span class="cmt">-- Composite PK (kombinasi dua kolom)</span>
<span class="kw">CREATE TABLE</span> OrderDetail (
  OrderID  <span class="fn">INT</span>,
  ProdukID <span class="fn">INT</span>,
  Qty      <span class="fn">INT</span>,
  <span class="kw">PRIMARY KEY</span> (OrderID, ProdukID)
);`,
        quiz: { q: "Primary Key harus memenuhi syarat apa?", opts: ["Harus berupa angka integer", "UNIQUE dan NOT NULL (tidak boleh ada duplikat dan tidak boleh NULL)", "Hanya satu nilai yang diperbolehkan", "Boleh diubah kapan saja"], ans: 1, hint: "PK = unik + tidak boleh NULL = bisa identifikasi setiap baris dengan pasti." }
      },
      {
        id: "foreignkey", title: "SQL Foreign Key", badge: "Database",
        explain: "<code>FOREIGN KEY</code> adalah kolom yang merujuk ke PRIMARY KEY tabel lain. Menjaga integritas referensial: tidak bisa memasukkan nilai yang tidak ada di tabel induk.",
        code: `<span class="kw">CREATE TABLE</span> Orders (
  OrderID    <span class="fn">INT</span>  <span class="kw">PRIMARY KEY</span>,
  CustomerID <span class="fn">INT</span>  <span class="kw">NOT NULL</span>,
  OrderDate  <span class="fn">DATE</span>,
  <span class="kw">FOREIGN KEY</span> (CustomerID)
    <span class="kw">REFERENCES</span> Customers(CustomerID)
    <span class="kw">ON DELETE CASCADE</span>  <span class="cmt">-- hapus order jika customer dihapus</span>
);`,
        quiz: { q: "Foreign Key mencegah terjadinya?", opts: ["Data duplikat dalam satu kolom", "Data yang merujuk ke nilai yang tidak ada di tabel induk (orphan data)", "Nilai NULL dalam kolom", "Data dengan ukuran terlalu besar"], ans: 1, hint: "FK = jaga relasi. Tidak bisa insert CustomerID yang tidak ada di tabel Customers." }
      },
      {
        id: "check", title: "SQL Check", badge: "Database",
        explain: "<code>CHECK</code> constraint memvalidasi nilai berdasarkan kondisi logis. Jika kondisi FALSE, operasi INSERT/UPDATE akan ditolak database.",
        code: `<span class="kw">CREATE TABLE</span> Produk (
  ProdukID <span class="fn">INT</span>           <span class="kw">PRIMARY KEY</span>,
  Harga    <span class="fn">DECIMAL</span>(<span class="num">10</span>,<span class="num">2</span>) <span class="kw">CHECK</span> (Harga >= <span class="num">0</span>),
  Stok     <span class="fn">INT</span>           <span class="kw">CHECK</span> (Stok >= <span class="num">0</span>),
  Rating   <span class="fn">DECIMAL</span>(<span class="num">2</span>,<span class="num">1</span>) <span class="kw">CHECK</span> (Rating <span class="kw">BETWEEN</span> <span class="num">0</span> <span class="kw">AND</span> <span class="num">5</span>),
  Status   <span class="fn">VARCHAR</span>(<span class="num">10</span>)  <span class="kw">CHECK</span> (Status <span class="kw">IN</span> (<span class="str">'aktif'</span>, <span class="str">'nonaktif'</span>))
);`,
        quiz: { q: "CHECK constraint berguna untuk keperluan apa?", opts: ["Mempercepat query SELECT", "Memvalidasi data sesuai aturan bisnis sebelum masuk database", "Membuat index otomatis", "Enkripsi data sensitif"], ans: 1, hint: "CHECK = validasi logika aturan bisnis sebelum data masuk ke database." }
      },
      {
        id: "default", title: "SQL Default", badge: "Database",
        explain: "<code>DEFAULT</code> menetapkan nilai otomatis jika kolom tidak diisi saat INSERT. Bisa berupa nilai literal atau fungsi seperti <code>CURRENT_DATE</code> atau <code>NOW()</code>.",
        code: `<span class="kw">CREATE TABLE</span> Orders (
  OrderID   <span class="fn">INT</span>          <span class="kw">PRIMARY KEY</span>,
  OrderDate <span class="fn">DATE</span>         <span class="kw">DEFAULT</span> <span class="fn">CURRENT_DATE</span>,
  Status    <span class="fn">VARCHAR</span>(<span class="num">20</span>)  <span class="kw">DEFAULT</span> <span class="str">'Pending'</span>,
  Qty       <span class="fn">INT</span>          <span class="kw">DEFAULT</span> <span class="num">1</span>,
  Aktif     <span class="fn">BOOLEAN</span>      <span class="kw">DEFAULT</span> <span class="kw">TRUE</span>
);`,
        quiz: { q: "Jika INSERT tidak mengisi kolom yang punya DEFAULT, maka nilai kolom tersebut?", opts: ["Error karena tidak diisi", "NULL", "Otomatis menggunakan nilai DEFAULT yang sudah ditentukan", "0"], ans: 2, hint: "DEFAULT = nilai cadangan otomatis jika tidak diisi saat INSERT." }
      },
      {
        id: "createindex", title: "SQL Create Index", badge: "Lanjutan",
        explain: "<code>INDEX</code> mempercepat pencarian data (SELECT), tapi sedikit memperlambat INSERT/UPDATE/DELETE. Buat index pada kolom yang sering dipakai di WHERE, JOIN, atau ORDER BY.",
        code: `<span class="cmt">-- Index biasa (boleh duplikat)</span>
<span class="kw">CREATE INDEX</span> idx_customer_city
<span class="kw">ON</span> Customers (City);

<span class="cmt">-- Unique index (tidak boleh duplikat)</span>
<span class="kw">CREATE UNIQUE INDEX</span> idx_email
<span class="kw">ON</span> Users (Email);

<span class="cmt">-- Hapus index</span>
<span class="kw">DROP INDEX</span> idx_customer_city <span class="kw">ON</span> Customers;`,
        quiz: { q: "Index sebaiknya dibuat pada kolom yang bagaimana?", opts: ["Kolom yang jarang sekali dipakai", "Kolom yang sering dipakai di WHERE, JOIN, atau ORDER BY", "Hanya kolom dengan tipe data teks", "Kolom PRIMARY KEY saja, tidak yang lain"], ans: 1, hint: "Index berguna jika kolom sering jadi kriteria filter, join, atau pengurutan." }
      },
      {
        id: "autoincrement", title: "SQL Auto Increment", badge: "Database",
        explain: "<code>AUTO_INCREMENT</code> (MySQL) atau <code>IDENTITY</code> (SQL Server) atau <code>SERIAL</code> (PostgreSQL) otomatis mengisi nilai unik yang bertambah setiap kali baris baru dimasukkan.",
        code: `<span class="cmt">-- MySQL: AUTO_INCREMENT</span>
<span class="kw">CREATE TABLE</span> Pelanggan (
  ID   <span class="fn">INT</span>          <span class="kw">AUTO_INCREMENT PRIMARY KEY</span>,
  Nama <span class="fn">VARCHAR</span>(<span class="num">100</span>)
);

<span class="cmt">-- INSERT tanpa isi ID → otomatis 1, 2, 3...</span>
<span class="kw">INSERT INTO</span> Pelanggan (Nama) <span class="kw">VALUES</span> (<span class="str">'Budi'</span>);
<span class="kw">INSERT INTO</span> Pelanggan (Nama) <span class="kw">VALUES</span> (<span class="str">'Ani'</span>);`,
        quiz: { q: "AUTO_INCREMENT berguna untuk keperluan apa?", opts: ["Enkripsi data sensitif", "Otomatis membuat ID unik yang bertambah tanpa diisi manual", "Menghitung jumlah baris", "Validasi format email"], ans: 1, hint: "AUTO_INCREMENT = ID otomatis 1, 2, 3, dst. tanpa perlu diisi manual saat INSERT." }
      },
      {
        id: "dates", title: "SQL Dates", badge: "Database",
        explain: "SQL punya tipe data tanggal: <code>DATE</code> (YYYY-MM-DD), <code>DATETIME</code> (YYYY-MM-DD HH:MM:SS), <code>TIME</code>, <code>TIMESTAMP</code>. Fungsi tanggal: <code>NOW()</code>, <code>CURDATE()</code>, <code>DATEDIFF()</code>, <code>DATE_FORMAT()</code>.",
        code: `<span class="cmt">-- Fungsi tanggal MySQL</span>
<span class="kw">SELECT</span> <span class="fn">NOW</span>(),      <span class="cmt">-- tanggal + waktu sekarang</span>
       <span class="fn">CURDATE</span>(),  <span class="cmt">-- tanggal hari ini</span>
       <span class="fn">CURTIME</span>();  <span class="cmt">-- waktu sekarang</span>

<span class="cmt">-- Hitung selisih hari</span>
<span class="kw">SELECT</span> <span class="fn">DATEDIFF</span>(<span class="str">'2025-12-31'</span>, <span class="str">'2025-01-01'</span>); <span class="cmt">-- 364</span>

<span class="cmt">-- Format tampilan tanggal</span>
<span class="kw">SELECT</span> <span class="fn">DATE_FORMAT</span>(OrderDate, <span class="str">'%d %M %Y'</span>)
<span class="kw">FROM</span> Orders;`,
        quiz: { q: "Format standar tipe data DATE di SQL adalah?", opts: ["DD/MM/YYYY", "MM-DD-YYYY", "YYYY-MM-DD", "DD-MON-YY"], ans: 2, hint: "SQL date menggunakan format ISO: YYYY-MM-DD (tahun-bulan-hari)." }
      },
      {
        id: "views", title: "SQL Views", badge: "Lanjutan",
        explain: "<code>VIEW</code> adalah query tersimpan yang bisa diperlakukan seperti tabel. Berguna untuk menyembunyikan kompleksitas query, keamanan data, dan kemudahan reuse.",
        code: `<span class="cmt">-- Buat view (query tersimpan)</span>
<span class="kw">CREATE VIEW</span> CustomerOrders <span class="kw">AS</span>
<span class="kw">SELECT</span> c.CustomerName, o.OrderID, o.OrderDate,
       p.ProductName, od.Quantity
<span class="kw">FROM</span> Customers c
<span class="kw">JOIN</span> Orders o <span class="kw">ON</span> c.CustomerID = o.CustomerID
<span class="kw">JOIN</span> OrderDetails od <span class="kw">ON</span> o.OrderID = od.OrderID
<span class="kw">JOIN</span> Products p <span class="kw">ON</span> od.ProductID = p.ProductID;

<span class="cmt">-- Pakai view seperti tabel biasa</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> CustomerOrders <span class="kw">WHERE</span> CustomerName = <span class="str">'Budi'</span>;`,
        quiz: { q: "View dalam SQL menyimpan apa?", opts: ["Salinan fisik data dari tabel asli", "Query SQL yang bisa diakses seperti tabel", "Fungsi agregat tersimpan", "Stored Procedure tersimpan"], ans: 1, hint: "View = query tersimpan. Data tetap di tabel asli, bukan disalin." }
      },
      {
        id: "injection", title: "SQL Injection", badge: "Keamanan",
        explain: "<code>SQL Injection</code> adalah serangan keamanan di mana attacker menyisipkan kode SQL berbahaya melalui input pengguna. Sangat berbahaya — bisa mengakses, mengubah, atau menghapus semua data!",
        code: `<span class="cmt">-- Input berbahaya dari attacker:</span>
<span class="cmt">-- username: ' OR '1'='1</span>
<span class="cmt">-- password: apapun</span>

<span class="cmt">-- Query yang RENTAN (string concatenation):</span>
<span class="cmt">-- "SELECT * FROM Users WHERE user='" + input + "'"</span>
<span class="cmt">-- Hasilnya: ... WHERE user='' OR '1'='1'  → selalu TRUE!</span>

<span class="cmt">-- SOLUSI: Parameterized Query</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Users
<span class="kw">WHERE</span> username = ? <span class="kw">AND</span> password = ?;`,
        quiz: { q: "Cara TERBAIK untuk mencegah SQL Injection adalah?", opts: ["Filter semua spasi dari input user", "Gunakan Parameterized Query / Prepared Statement", "Batasi panjang input maksimal 100 karakter", "Hapus semua tanda kutip dari input user"], ans: 1, hint: "Parameterized query = input tidak pernah bisa jadi bagian kode SQL." }
      },
      {
        id: "parameters", title: "SQL Parameters", badge: "Keamanan",
        explain: "Parameterized query memisahkan kode SQL dari data input pengguna. Menggunakan placeholder (<code>?</code> atau <code>@param</code>) yang diisi secara terpisah, sehingga input user tidak bisa menjadi kode SQL.",
        code: `<span class="cmt">-- SQL Server: gunakan @namaParam</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Users
<span class="kw">WHERE</span> Username = @Username
  <span class="kw">AND</span> Password = @Password;

<span class="cmt">-- MySQL dengan Python (contoh)</span>
<span class="cmt">-- cursor.execute(</span>
<span class="cmt">--   "SELECT * FROM Users WHERE name = %s",</span>
<span class="cmt">--   (user_input,)  ← aman dari injection</span>
<span class="cmt">-- )</span>`,
        quiz: { q: "Mengapa parameterized query bisa mencegah SQL Injection?", opts: ["Input user dienkripsi sebelum dikirim", "Input user dipisah dari kode SQL sehingga tidak bisa menjadi perintah SQL", "Input user otomatis dibatasi 100 karakter", "Koneksi menggunakan HTTPS yang aman"], ans: 1, hint: "Parameter = input hanya diperlakukan sebagai data, tidak bisa 'kabur' jadi kode SQL." }
      },
      {
        id: "prepared", title: "SQL Prepared Statements", badge: "Keamanan",
        explain: "<code>Prepared Statement</code> adalah query yang dikompilasi satu kali dan bisa dieksekusi berkali-kali dengan parameter berbeda. Lebih cepat untuk query berulang dan aman dari SQL Injection.",
        code: `<span class="cmt">-- MySQL Prepared Statement</span>
<span class="kw">PREPARE</span> stmt <span class="kw">FROM</span>
  <span class="str">'SELECT * FROM Products WHERE Price < ? AND Stock > ?'</span>;

<span class="kw">SET</span> @maxPrice = <span class="num">50</span>;
<span class="kw">SET</span> @minStock = <span class="num">10</span>;

<span class="kw">EXECUTE</span> stmt <span class="kw">USING</span> @maxPrice, @minStock;

<span class="cmt">-- Hapus dari memori setelah selesai</span>
<span class="kw">DEALLOCATE PREPARE</span> stmt;`,
        quiz: { q: "Keuntungan Prepared Statement dibandingkan query biasa?", opts: ["Lebih mudah ditulis dan lebih pendek", "Aman dari SQL Injection + lebih cepat untuk query yang dieksekusi berulang", "Menghasilkan lebih banyak data sekaligus", "Tidak memerlukan koneksi ke database"], ans: 1, hint: "Prepared = dikompilasi sekali, bisa dipakai berkali-kali. Aman + efisien." }
      }
    ]
  }
];