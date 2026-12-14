# Visit Flow

Visit Flow merupakan prototype aplikasi berbasis web untuk membantu tim sales dalam mencatat, mengelola, dan memantau aktivitas kunjungan ke berbagai entitas, baik perusahaan (B2B) maupun instansi pemerintah (B2G).

Project ini dibuat untuk memenuhi Technical Test Software Developer PT Mabel Solusi Mandiri.

Pada project ini saya menggunakan Laravel sebagai backend REST API dan React dengan TypeScript sebagai frontend. Untuk penyimpanan data saya menggunakan SQLite agar aplikasi lebih mudah dijalankan secara lokal tanpa perlu melakukan instalasi database server tambahan.

Seluruh data entitas, nama sales, dan aktivitas kunjungan yang digunakan merupakan data fiktif untuk kebutuhan demonstrasi aplikasi. Project ini tidak menggunakan data, API, maupun resource internal MabelHub.

## Identitas

- Nama: Dede Abdur Rafi Fauzan
- Posisi yang dilamar: Software Developer
- Repository: https://github.com/rafifauzan29/Visit-Flow

## Fitur aplikasi

Beberapa fitur yang tersedia pada aplikasi ini yaitu:

- Login dan logout menggunakan autentikasi Laravel Sanctum.
- Menampilkan daftar rencana dan riwayat kunjungan.
- Menampilkan nama entitas, jenis entitas, segmen, wilayah, tanggal kunjungan, nama sales, dan status kunjungan.
- Pencarian berdasarkan nama entitas.
- Filter berdasarkan segmen B2B dan B2G.
- Filter berdasarkan status kunjungan.
- Filter berdasarkan rentang tanggal.
- Penggunaan beberapa filter secara bersamaan.
- Menambahkan rencana kunjungan baru.
- Mengubah status kunjungan menjadi VISITED atau NOT_VISITED.
- Pemilihan entitas berdasarkan master data.
- Fallback pilihan entitas dari riwayat kunjungan apabila master data tidak memiliki hasil yang relevan.
- Validasi input dari frontend dan backend.
- Ringkasan jumlah kunjungan berdasarkan hasil filter.
- Persentase penyelesaian kunjungan.
- Pembatasan akses data berdasarkan pengguna yang sedang login.

Untuk membantu pengguna ketika berinteraksi dengan aplikasi, saya juga menambahkan beberapa bagian pada frontend seperti:

- Loading skeleton ketika data sedang dimuat.
- Empty state ketika data tidak ditemukan.
- Error state dan tombol untuk mencoba kembali.
- Dialog konfirmasi perubahan status dan logout.
- Toast notification setelah proses berhasil.
- Lazy loading pada halaman dashboard.
- Tampilan responsif.
- Antarmuka menggunakan Bahasa Indonesia.

## Tech stack yang digunakan

### Backend

- PHP
- Laravel
- Laravel Sanctum
- Eloquent ORM
- SQLite
- Composer
- Pest

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React
- Fontsource Inter

### Version control

- Git
- GitHub

## Alasan pemilihan tech stack dan library

### Laravel

Saya memilih Laravel karena sebelumnya sudah cukup familiar dengan framework PHP ini. Laravel juga sudah menyediakan fitur yang membantu dalam pengembangan backend seperti routing, middleware, validasi, ORM, migration, seeder, autentikasi, dan testing.

Dengan menggunakan Laravel, saya bisa lebih fokus pada kebutuhan business logic aplikasi tanpa harus membuat seluruh kebutuhan dasar backend dari awal.

### Laravel Sanctum

Sanctum digunakan untuk autentikasi antara frontend React dan backend Laravel.

Saya memilih autentikasi berbasis session dan cookie karena aplikasi ini merupakan Single Page Application (SPA). Dengan pendekatan ini, frontend tidak perlu menyimpan access token di localStorage.

Sanctum juga membantu membatasi akses endpoint API agar hanya dapat digunakan oleh pengguna yang sudah terautentikasi.

### Eloquent ORM

Eloquent digunakan untuk berinteraksi dengan database dan mendefinisikan relasi antar model.

Saya menggunakan Eloquent untuk proses pengambilan data, pencarian, filter, penambahan kunjungan, dan perubahan status.

### SQLite

Saya memilih SQLite karena aplikasi ini masih berupa prototype dengan jumlah data yang relatif kecil.

SQLite juga mempermudah proses instalasi karena reviewer tidak perlu menyiapkan MySQL atau PostgreSQL secara terpisah.

Data tetap tersimpan pada file database lokal sehingga tidak hilang ketika aplikasi dihentikan atau browser di-refresh.

### Pest

Pest digunakan untuk membuat automated testing pada backend.

Saya memilih Pest karena sintaksnya relatif sederhana dan mudah dibaca, serta dapat menggunakan fasilitas HTTP testing dan database testing yang sudah disediakan Laravel.

### React

React digunakan karena mendukung pengembangan frontend berbasis komponen.

Beberapa bagian seperti tabel, filter, ringkasan, modal, dan notifikasi dipisahkan menjadi komponen agar lebih mudah dikembangkan dan dipelihara.

### TypeScript

TypeScript digunakan untuk membantu menentukan tipe data yang digunakan frontend.

Dengan TypeScript, struktur request dan response API dapat didefinisikan secara lebih jelas sehingga membantu mengurangi kesalahan saat menggunakan data dari backend.

### Vite

Vite digunakan sebagai development server dan build tool untuk frontend.

Vite juga sudah mendukung React dan TypeScript dengan konfigurasi yang relatif sederhana.

### Tailwind CSS

Tailwind CSS digunakan untuk membantu proses styling dan pembuatan tampilan responsif.

Saya juga membuat beberapa design token dan reusable style agar warna, ukuran komponen, border, dan focus indicator lebih konsisten.

### Axios

Axios digunakan untuk melakukan komunikasi HTTP antara frontend dan backend.

Saya menggunakan satu konfigurasi Axios client untuk mengatur base URL, cookie credentials, XSRF token, header, dan timeout request.

### React Router

React Router digunakan untuk mengatur navigasi halaman login dan dashboard, termasuk redirect berdasarkan kondisi autentikasi pengguna.

### Lucide React

Lucide React digunakan untuk kebutuhan ikon pada antarmuka aplikasi.

### Fontsource Inter

Fontsource digunakan agar font Inter dapat tersedia secara lokal tanpa bergantung pada request ke Google Fonts ketika aplikasi dijalankan.

## Struktur project

Project ini memisahkan backend dan frontend ke dalam dua direktori.

```text
Visit-Flow/
├── backend/
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   └── Models/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   ├── tests/
│   ├── .env.example
│   └── composer.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

Secara umum direktori backend berisi proses autentikasi, business logic, validasi, pengolahan data, dan penyimpanan database.

Sedangkan direktori frontend berisi tampilan aplikasi, pengelolaan state, routing halaman, dan komunikasi dengan backend melalui REST API.

## Cara menjalankan aplikasi

### Persiapan

Sebelum menjalankan project, pastikan perangkat sudah memiliki:

- Git
- PHP yang kompatibel dengan versi Laravel pada composer.json
- Composer 2
- Node.js yang kompatibel dengan Vite pada package.json
- npm
- PHP extension PDO SQLite dan SQLite3

Pada saat pengembangan, saya menggunakan Windows dan menjalankan sebagian besar perintah melalui Git Bash.

Perintah instalasi di bawah menggunakan Git Bash atau terminal yang kompatibel.

### 1. Clone repository

```bash
git clone https://github.com/rafifauzan29/Visit-Flow.git
```

Masuk ke direktori project:

```bash
cd Visit-Flow
```

### 2. Setup backend

Masuk ke direktori backend:

```bash
cd backend
```

Install dependency Laravel:

```bash
composer install
```

Buat file environment:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Pastikan beberapa konfigurasi pada file `.env` backend sudah sesuai:

```env
APP_NAME="Visit Flow"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=sqlite

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_DOMAIN=null
SESSION_SECURE_COOKIE=false
SESSION_SAME_SITE=lax

SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:8000
```

Konfigurasi tersebut digunakan untuk kebutuhan development secara lokal.

Pastikan file database SQLite tersedia dengan menjalankan:

```bash
php -r "if (!file_exists('database/database.sqlite')) { touch('database/database.sqlite'); }"
```

Jalankan migration dan seeder:

```bash
php artisan migrate --seed
```

Perintah tersebut akan membuat tabel yang diperlukan sekaligus memasukkan data awal aplikasi.

Bersihkan cache konfigurasi:

```bash
php artisan optimize:clear
```

Jalankan backend:

```bash
php artisan serve --host=localhost --port=8000
```

Backend dapat diakses melalui:

```text
http://localhost:8000
```

### 3. Setup frontend

Buka terminal baru, kemudian masuk ke direktori frontend.

```bash
cd Visit-Flow/frontend
```

Sesuaikan lokasi direktori apabila terminal berada di path yang berbeda.

Install dependency frontend:

```bash
npm ci
```

Buat file environment:

```bash
cp .env.example .env
```

Pastikan isi file `.env` frontend:

```env
VITE_API_URL=http://localhost:8000
```

Jalankan development server:

```bash
npm run dev
```

Frontend dapat diakses melalui:

```text
http://localhost:5173
```

Pastikan frontend dan backend berjalan secara bersamaan.

Saya menggunakan localhost pada kedua aplikasi karena autentikasi Sanctum menggunakan cookie dan konfigurasi stateful domain. Sebaiknya tidak mencampurkan localhost dengan 127.0.0.1 saat menjalankan aplikasi.

## Akun demo

Akun demo akan tersedia setelah menjalankan migration dan seeder.

| Email | Password |
| --- | --- |
| demo@visitflow.test | Visitflow123@ |

Akun tersebut merupakan akun fiktif yang dibuat khusus untuk kebutuhan pengujian dan demonstrasi aplikasi.

Tidak tersedia fitur registrasi akun melalui frontend karena kebutuhan aplikasi pada technical test ini hanya berfokus pada autentikasi dan pengelolaan kunjungan.

## Cara menggunakan aplikasi

### Login

Buka halaman frontend, kemudian masukkan email dan password akun demo.

Setelah berhasil login, pengguna akan diarahkan ke halaman dashboard.

Apabila pengguna belum login dan mencoba mengakses halaman dashboard secara langsung, pengguna akan diarahkan kembali ke halaman login.

### Melihat daftar kunjungan

Pada dashboard terdapat ringkasan dan daftar aktivitas kunjungan.

Informasi yang ditampilkan pada tabel antara lain:

- Nama entitas.
- Jenis entitas.
- Segmen.
- Wilayah.
- Tanggal kunjungan.
- Nama sales.
- Status kunjungan.

Status yang digunakan pada database adalah:

| Status | Keterangan |
| --- | --- |
| NOT_VISITED | Belum dikunjungi |
| VISITED | Sudah dikunjungi |

### Pencarian dan filter

Pengguna dapat mencari data berdasarkan nama entitas, memilih segmen, memilih status, dan menentukan rentang tanggal.

Setelah menentukan filter, pengguna dapat menekan tombol Terapkan.

Beberapa filter dapat digunakan secara bersamaan. Seluruh filter dikirim ke backend melalui parameter API, bukan hanya menyembunyikan data pada frontend.

Tanggal awal dan tanggal akhir termasuk dalam hasil pencarian.

Untuk menghapus seluruh filter, pengguna dapat menekan tombol Atur ulang.

### Menambahkan kunjungan

1. Tekan tombol Tambah kunjungan.
2. Pilih segmen B2B atau B2G.
3. Cari dan pilih entitas.
4. Tentukan tanggal kunjungan.
5. Isi nama sales apabila diperlukan.
6. Tekan tombol simpan.

Nama sales bersifat opsional. Apabila dikosongkan, sistem menggunakan nama pengguna yang sedang login.

Kunjungan yang baru ditambahkan secara otomatis memiliki status NOT_VISITED.

### Mengubah status kunjungan

Pengguna dapat menekan tombol Ubah pada daftar kunjungan.

Sistem akan menampilkan dialog konfirmasi yang berisi status saat ini dan status yang baru.

Setelah dikonfirmasi, perubahan akan dikirim ke backend dan disimpan ke database.

Status dapat diubah dari NOT_VISITED menjadi VISITED maupun sebaliknya.

Data yang sudah diperbarui tetap tersimpan setelah halaman di-refresh.

### Logout

Pengguna dapat menekan tombol Keluar dari akun.

Aplikasi akan menampilkan dialog konfirmasi sebelum mengakhiri session pengguna.

## Master data dan fallback entitas

Pada project ini saya menggunakan tabel entities sebagai penyimpanan data entitas.

Saya menambahkan kolom is_master untuk membedakan entitas yang tersedia sebagai master data dan entitas yang hanya tersedia melalui riwayat kunjungan.

Ketika pengguna memilih segmen atau mencari nama entitas, frontend mengirim request ke endpoint GET /api/entities.

Backend terlebih dahulu mencari entitas dari master data yang sesuai dengan parameter segmen dan pencarian.

Apabila tidak ditemukan master data yang relevan, backend akan mencari entitas berdasarkan riwayat kunjungan milik pengguna yang sedang login.

Apabila keduanya tidak memiliki hasil yang sesuai, backend mengembalikan data kosong.

Untuk menghindari pilihan entitas yang berulang, saya menggunakan unique constraint pada kombinasi nama, jenis entitas, segmen, dan wilayah. Pengambilan entitas dari riwayat juga menggunakan relasi Eloquent sehingga entitas yang memiliki beberapa riwayat kunjungan tidak muncul berulang kali.

Nama entitas yang sama tetap dapat disimpan selama memiliki identitas yang berbeda.

Sebagai contoh, terdapat dua entitas bernama Melati:

- Melati dengan jenis Perusahaan dan segmen B2B.
- Melati dengan jenis Instansi dan segmen B2G.

Kedua entitas tersebut tetap dibedakan pada database dan pilihan entitas.

Saya tidak membuat halaman pengelolaan master data tersendiri karena pada scope technical test ini master data digunakan sebagai sumber pilihan ketika menambahkan rencana kunjungan.

### Contoh pengujian fallback

Untuk mencoba fitur fallback melalui frontend:

1. Buka form Tambah kunjungan.
2. Pilih segmen B2B.
3. Cari entitas dengan nama Solusi Inovatif.

PT Solusi Inovatif merupakan salah satu entitas non-master yang memiliki riwayat kunjungan pada data seed.

Karena nama tersebut tidak ditemukan pada master data, backend akan mengambilnya dari riwayat kunjungan.

Contoh lainnya adalah mencari Kenanga pada segmen B2G.

## Data seed

Data awal aplikasi dibuat melalui Laravel Seeder.

Seeder yang digunakan:

- UserSeeder
- EntitySeeder
- ActivitySeeder
- DatabaseSeeder

DatabaseSeeder digunakan untuk menjalankan seluruh seeder sesuai urutan kebutuhan relasi database.

Data awal yang disediakan terdiri dari:

| Data | Jumlah |
| --- | ---: |
| Pengguna demo | 1 |
| Master entitas | 8 |
| Entitas non-master | 2 |
| Total entitas | 10 |
| Aktivitas kunjungan | 12 |
| Sudah dikunjungi | 7 |
| Belum dikunjungi | 5 |

Data tersebut digunakan untuk membantu reviewer mencoba berbagai skenario pencarian, filter, penambahan kunjungan, perubahan status, dan fallback entitas.

Jumlah data dapat berubah setelah pengguna menambahkan atau memperbarui kunjungan.

## Desain database

Terdapat tiga tabel utama yang digunakan untuk kebutuhan aplikasi.

### users

Digunakan untuk menyimpan data pengguna dan kebutuhan autentikasi.

| Kolom | Keterangan |
| --- | --- |
| id | Primary key pengguna |
| name | Nama pengguna |
| email | Email pengguna |
| password | Password yang sudah di-hash |
| created_at | Waktu data dibuat |
| updated_at | Waktu data diperbarui |

### entities

Digunakan untuk menyimpan informasi entitas.

| Kolom | Keterangan |
| --- | --- |
| id | Primary key entitas |
| name | Nama entitas |
| type | Jenis entitas |
| segment | B2B atau B2G |
| region | Wilayah entitas |
| is_master | Penanda master data |
| created_at | Waktu data dibuat |
| updated_at | Waktu data diperbarui |

### activities

Digunakan untuk menyimpan rencana dan riwayat kunjungan.

| Kolom | Keterangan |
| --- | --- |
| id | Primary key kunjungan |
| user_id | Pengguna pemilik kunjungan |
| entity_id | Entitas yang dikunjungi |
| segment | Segmen kunjungan |
| visit_date | Tanggal kunjungan |
| status | Status kunjungan |
| sales_name | Nama sales |
| created_at | Waktu data dibuat |
| updated_at | Waktu data diperbarui |

Selain ketiga tabel tersebut, terdapat tabel bawaan Laravel untuk kebutuhan session, cache, queue, dan autentikasi.

### Relasi database

```mermaid
erDiagram
    USERS ||--o{ ACTIVITIES : memiliki
    ENTITIES ||--o{ ACTIVITIES : dikunjungi

    USERS {
        bigint id PK
        string name
        string email
        string password
    }

    ENTITIES {
        bigint id PK
        string name
        string type
        string segment
        string region
        boolean is_master
    }

    ACTIVITIES {
        bigint id PK
        bigint user_id FK
        bigint entity_id FK
        string segment
        date visit_date
        string status
        string sales_name
    }
```

Satu pengguna dapat memiliki beberapa aktivitas kunjungan dan satu entitas dapat memiliki beberapa riwayat kunjungan.

## Dokumentasi API

Base URL:

```text
http://localhost:8000
```

### Daftar endpoint

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| GET | /sanctum/csrf-cookie | Mendapatkan CSRF cookie |
| POST | /login | Login pengguna |
| POST | /logout | Logout pengguna |
| GET | /api/user | Mendapatkan informasi pengguna |
| GET | /api/entities | Mendapatkan pilihan entitas |
| GET | /api/activities | Mendapatkan daftar kunjungan |
| POST | /api/activities | Menambahkan kunjungan |
| PATCH | /api/activities/{id} | Mengubah status kunjungan |

Endpoint /api/user, /api/entities, dan /api/activities dilindungi menggunakan middleware auth:sanctum.

### Login

```http
POST /login
```

Contoh request body:

```json
{
    "email": "demo@visitflow.test",
    "password": "Visitflow123@"
}
```

Sebelum melakukan login melalui frontend, Axios terlebih dahulu mengakses endpoint /sanctum/csrf-cookie.

Apabila login berhasil, Laravel akan membuat session pengguna.

### Mendapatkan daftar kunjungan

```http
GET /api/activities
```

Parameter yang tersedia:

| Parameter | Keterangan |
| --- | --- |
| search | Pencarian berdasarkan nama entitas |
| segment | B2B atau B2G |
| status | VISITED atau NOT_VISITED |
| from | Tanggal awal |
| to | Tanggal akhir |

Seluruh parameter bersifat opsional dan dapat dikombinasikan.

Contoh request:

```http
GET /api/activities?segment=B2B&status=VISITED&from=2026-12-01&to=2026-12-10&search=PT
```

Response berisi daftar aktivitas yang sesuai dengan filter dan summary.

Contoh response yang disederhanakan:

```json
{
    "data": [
        {
            "id": 1,
            "entity_id": 1,
            "segment": "B2B",
            "visit_date": "2026-12-01",
            "status": "VISITED",
            "sales_name": "Andi",
            "entity": {
                "id": 1,
                "name": "PT Maju Mundur Tekno",
                "type": "Perusahaan",
                "segment": "B2B",
                "region": "Bandung"
            }
        }
    ],
    "summary": {
        "total": 1,
        "visited": 1,
        "not_visited": 0
    }
}
```

Summary dihitung berdasarkan seluruh data yang sesuai dengan filter, sehingga angka ringkasan dan daftar kunjungan tetap konsisten.

### Mendapatkan pilihan entitas

```http
GET /api/entities
```

Parameter yang tersedia:

- segment
- search

Contoh request:

```http
GET /api/entities?segment=B2B&search=Solusi
```

Response memiliki properti data dan source.

Source digunakan untuk mengetahui asal pilihan entitas:

| Source | Keterangan |
| --- | --- |
| master | Entitas berasal dari master data |
| history | Entitas berasal dari riwayat kunjungan |
| null | Tidak ada hasil yang sesuai |

### Menambahkan kunjungan

```http
POST /api/activities
```

Contoh request body:

```json
{
    "entityId": 1,
    "segment": "B2B",
    "visitDate": "2026-12-25",
    "salesName": "Andi"
}
```

Field yang wajib diisi:

- entityId
- segment
- visitDate

Field salesName bersifat opsional.

Backend melakukan validasi terhadap entitas yang dipilih dan memastikan bahwa segmen kunjungan sesuai dengan segmen entitas.

Apabila berhasil, API mengembalikan HTTP status 201 Created.

### Mengubah status kunjungan

```http
PATCH /api/activities/1
```

Contoh request body:

```json
{
    "status": "VISITED"
}
```

Untuk mengembalikan status menjadi belum dikunjungi:

```json
{
    "status": "NOT_VISITED"
}
```

Backend akan memeriksa apakah aktivitas tersebut tersedia dan merupakan milik pengguna yang sedang login sebelum melakukan perubahan.

### HTTP status code

Beberapa status code yang digunakan pada aplikasi:

| Status | Keterangan |
| --- | --- |
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 204 | Request berhasil tanpa response body |
| 401 | Pengguna belum terautentikasi atau kredensial salah |
| 404 | Data tidak ditemukan atau bukan milik pengguna |
| 419 | CSRF token tidak valid atau session bermasalah |
| 422 | Validasi input gagal |
| 429 | Terlalu banyak request |
| 500 | Terjadi kesalahan pada server |

## Alur komunikasi frontend dan backend

Secara sederhana, alur komunikasi aplikasi adalah sebagai berikut:

```mermaid
flowchart TD
    A[Pengguna] --> B[React Frontend]
    B --> C[Axios API Client]
    C --> D[Laravel REST API]
    D --> E[Middleware Authentication]
    E --> F[Controller]
    F --> G[Eloquent ORM]
    G --> H[SQLite Database]
    H --> G
    G --> F
    F --> C
    C --> B
```

Frontend bertanggung jawab pada tampilan aplikasi, pengelolaan state, dan interaksi pengguna.

Backend bertanggung jawab pada autentikasi, validasi, business logic, pengolahan data, serta penyimpanan database.

Saya memisahkan konfigurasi API client dan fungsi request ke dalam beberapa file agar komponen frontend tidak perlu menulis konfigurasi HTTP secara berulang.

## Autentikasi dan keamanan

Saya menggunakan Laravel Sanctum dengan autentikasi berbasis session dan cookie.

Secara umum alur autentikasinya:

1. Frontend meminta CSRF cookie dari Laravel.
2. Pengguna mengirim email dan password.
3. Laravel melakukan validasi kredensial.
4. Apabila valid, Laravel membuat dan memperbarui session.
5. Frontend mengambil informasi pengguna melalui /api/user.
6. Pengguna dapat mengakses endpoint yang dilindungi.
7. Ketika logout, session pengguna dihapus dan CSRF token diperbarui.

Selain autentikasi, saya juga menerapkan pembatasan akses aktivitas berdasarkan user_id pengguna yang sedang login.

Sebagai contoh, apabila pengguna mencoba mengganti ID aktivitas secara manual melalui URL untuk mengakses atau mengubah aktivitas milik pengguna lain, backend tidak akan mengizinkan perubahan tersebut dan mengembalikan response 404.

Dengan demikian, pembatasan akses tidak hanya dilakukan melalui tampilan frontend, tetapi juga melalui backend.

Beberapa hal lain yang diterapkan:

- Password disimpan dalam bentuk hash.
- Validasi request dilakukan pada backend.
- Login memiliki pembatasan jumlah percobaan request.
- Konfigurasi CORS dibatasi ke alamat frontend.
- Session diregenerasi setelah login.
- Session dihapus ketika logout.
- File environment asli dan database lokal tidak perlu disimpan ke repository.
- Frontend tidak menyimpan password atau access token di localStorage.

Konfigurasi keamanan pada project ini masih ditujukan untuk lingkungan development dan belum merupakan konfigurasi production.

## Pengujian

Saya menggunakan Pest untuk melakukan pengujian terhadap autentikasi, endpoint API, serta beberapa aturan bisnis aplikasi.

File pengujian utama berada pada:

```text
backend/tests/Feature/AuthTest.php
backend/tests/Feature/EntityTest.php
backend/tests/Feature/ActivityTest.php
```

### AuthTest

Pengujian autentikasi meliputi:

- Pengguna yang belum login tidak dapat mengakses protected API.
- Login dengan kredensial yang benar.
- Login dengan password yang salah.
- Validasi input login.
- Mengambil informasi pengguna yang sedang login.
- Logout.

### EntityTest

Pengujian data entitas meliputi:

- Mengambil master data.
- Filter berdasarkan segmen.
- Pencarian berdasarkan nama entitas.
- Membedakan entitas dengan nama yang sama.
- Fallback dari riwayat kunjungan.
- Mencegah pilihan entitas duplikat.
- Entitas non-master tanpa riwayat tidak ditampilkan.
- Hasil pencarian kosong.
- Validasi segmen.

### ActivityTest

Pengujian aktivitas kunjungan meliputi:

- Mengambil daftar kunjungan dan summary.
- Filter berdasarkan segmen.
- Filter berdasarkan status.
- Pencarian berdasarkan nama entitas.
- Kombinasi beberapa filter.
- Filter tanggal yang mencakup tanggal awal dan akhir.
- Validasi rentang tanggal.
- Empty result dan summary kosong.
- Menambahkan kunjungan.
- Validasi input penambahan kunjungan.
- Validasi kesesuaian segmen dengan entitas.
- Mengubah status menjadi VISITED.
- Mengubah status kembali menjadi NOT_VISITED.
- Validasi status kunjungan.
- Mencegah perubahan aktivitas milik pengguna lain.
- Mencegah pengambilan daftar aktivitas milik pengguna lain.

### Cara menjalankan pengujian

Masuk ke direktori backend:

```bash
cd backend
```

Jalankan seluruh pengujian:

```bash
php artisan test
```

Pengujian juga dapat dijalankan secara terpisah:

```bash
php artisan test --filter=AuthTest
php artisan test --filter=EntityTest
php artisan test --filter=ActivityTest
```

Database untuk kebutuhan testing menggunakan SQLite in-memory dan RefreshDatabase sehingga terpisah dari database development.

### Hasil pengujian

Pada pengujian backend yang telah saya jalankan, hasilnya adalah sebagai berikut:

| Pengujian | Passed |
| --- | ---: |
| AuthTest | 6 |
| EntityTest | 9 |
| ActivityTest | 16 |
| ExampleTest bawaan Laravel | 2 |
| Total | 33 |

Output pengujian:

```text
Tests:    33 passed (229 assertions)
Duration: 2.05s
```

Durasi pengujian dapat berbeda tergantung perangkat yang digunakan.

### Pengecekan frontend

Untuk memeriksa proses build dan lint frontend dapat menggunakan perintah berikut:

```bash
cd frontend

npm run build
npm run lint
```

Frontend juga diperiksa melalui browser selama proses pengembangan.

Untuk automated testing, fokus utama saya pada project ini adalah pengujian backend dan business logic. Automated testing frontend dan end-to-end testing belum ditambahkan.

## Beberapa keputusan teknis

Dalam pengerjaan project ini terdapat beberapa keputusan teknis yang saya ambil.

### Penggunaan REST API

Saya memisahkan frontend dan backend agar masing-masing memiliki tanggung jawab yang lebih jelas.

Komunikasi keduanya dilakukan melalui REST API dengan format JSON.

### Filter dilakukan pada backend

Pencarian dan filter diproses melalui query database pada backend.

Hal ini dilakukan agar hasil filter berasal dari data yang sebenarnya dan dapat digunakan untuk menghitung summary yang konsisten.

### Pengelolaan state frontend

Untuk kebutuhan state pada aplikasi ini saya menggunakan React Context, useState, dan custom hook.

Saya tidak menggunakan Redux karena kebutuhan pengelolaan state masih cukup sederhana dan belum memerlukan state management library tambahan.

### Penggunaan database lokal

Saya menggunakan SQLite untuk mempermudah proses setup dan demonstrasi aplikasi.

Reviewer dapat menjalankan aplikasi tanpa harus menyiapkan database server secara terpisah.

### Pembatasan data berdasarkan pengguna

Setiap aktivitas memiliki user_id sebagai penanda kepemilikan.

Saya memilih pendekatan ini karena aplikasi membutuhkan autentikasi dan pembatasan akses data, meskipun pada prototype saat ini hanya tersedia satu akun demo.

### Pemisahan master data dan riwayat

Master data dan entitas yang berasal dari riwayat disimpan pada tabel entities yang sama dengan pembeda kolom is_master.

Pendekatan ini dipilih agar struktur database dan relasi kunjungan tetap sederhana.

### Tampilan aplikasi

Untuk frontend, saya mencoba membuat tampilan yang sederhana, modern, dan mudah digunakan.

Saya menggunakan layout dashboard dengan navigasi, ringkasan kunjungan, filter, tabel, modal konfirmasi, dan notifikasi.

Saya juga menggunakan Bahasa Indonesia pada antarmuka agar lebih mudah dipahami oleh pengguna.

## Batasan yang diketahui

Karena project ini masih berupa prototype yang dibuat untuk kebutuhan technical test, terdapat beberapa batasan yang belum saya kembangkan lebih lanjut.

- Database masih menggunakan SQLite lokal, sehingga belum ditujukan untuk kebutuhan transaksi dan jumlah pengguna yang besar.
- Belum ada deployment ke server production.
- Belum tersedia fitur registrasi pengguna, lupa password, dan manajemen akun.
- Belum tersedia role dan permission yang lebih kompleks seperti admin, supervisor, dan sales.
- Pengelolaan master data melalui halaman khusus belum tersedia. Data awal entitas masih disediakan melalui seeder.
- Pengelolaan kunjungan berfokus pada penambahan rencana dan perubahan status, belum mencakup penghapusan dan perubahan seluruh detail kunjungan.
- Daftar kunjungan belum menggunakan pagination dari backend, sehingga seluruh hasil filter masih dikirim dalam satu response.
- Belum tersedia fitur export data dan laporan.
- Belum tersedia audit log untuk mencatat riwayat perubahan status secara terperinci.
- Penanganan session yang kedaluwarsa masih dapat dikembangkan lebih lanjut.
- Automated testing masih berfokus pada backend.
- Belum dilakukan load testing maupun security audit secara menyeluruh.

Apabila aplikasi akan dikembangkan lebih lanjut untuk kebutuhan production, beberapa bagian tersebut perlu disesuaikan dengan kebutuhan dan skala penggunaan aplikasi.

## Penggunaan AI dalam pengerjaan project

Dalam pengerjaan technical test ini saya menggunakan AI sebagai asisten pengembangan, terutama ChatGPT.

Jika diperkirakan dari keseluruhan proses pengembangan kode dan dokumentasi, penggunaan AI cukup dominan, yaitu sekitar 90%.

Persentase ini merupakan estimasi pribadi berdasarkan besarnya bantuan yang saya gunakan selama pengerjaan, bukan hasil penghitungan jumlah baris kode secara pasti.

Pada awal pengerjaan saya mencoba melakukan beberapa bagian secara mandiri dengan bantuan arahan dan penjelasan dari AI. Namun, pada bagian business logic backend dan pengembangan frontend, saya lebih banyak menggunakan bantuan AI, termasuk meminta contoh maupun implementasi kode secara lengkap.

Beberapa bagian yang menggunakan bantuan AI antara lain:

| Bagian | Bantuan AI |
| --- | --- |
| Perencanaan project | Membantu menentukan alur dan struktur project |
| Database | Membantu merancang tabel, relasi, constraint, dan migration |
| Model | Membantu konfigurasi fillable, casting, dan relasi |
| Seeder | Membantu membuat struktur dan data fiktif |
| AuthController | Membantu implementasi fungsi login dan logout |
| EntityController | Membantu fungsi index, pencarian, filter, fallback, dan deduplikasi |
| ActivityController | Membantu fungsi index, store, dan update |
| Business logic | Membantu validasi, kombinasi filter, dan pembatasan akses data |
| Sanctum | Membantu konfigurasi autentikasi, session, cookie, dan CORS |
| API client | Membantu konfigurasi Axios dan fungsi komunikasi API |
| TypeScript | Membantu menentukan interface request dan response |
| Authentication frontend | Membantu Auth Context, custom hook, login, dan protected route |
| Frontend dashboard | Membantu implementasi komponen tabel, filter, summary, dan modal |
| Custom hook | Membantu proses fetching data, loading, error, dan pembatalan request |
| UI/UX | Membantu memberikan referensi desain dan implementasi styling |
| Testing | Membantu menyusun skenario dan kode automated testing |
| Debugging | Membantu menganalisis error dan memberikan solusi perbaikan |
| Dokumentasi | Membantu penyusunan README |

Selama pengerjaan, saya terlibat dalam proses setup environment, implementasi sebagian kode awal, menjalankan migration dan seeder, mengintegrasikan kode, melakukan pengujian, menemukan error, melakukan penyesuaian tampilan, dan mengelola repository GitHub.

Saya juga melakukan beberapa revisi terhadap hasil yang diberikan AI, terutama ketika terdapat error pada implementasi maupun ketika tampilan aplikasi belum sesuai dengan yang saya inginkan.

Saya menyadari bahwa masih banyak bagian dari kode yang perlu saya pelajari lebih dalam, khususnya pada implementasi business logic dan beberapa konsep frontend.

Karena itu, saya tidak mengklaim bahwa seluruh kode pada project ini merupakan hasil penulisan saya secara mandiri.

Project ini juga menjadi bahan pembelajaran bagi saya untuk memahami pengembangan aplikasi full stack, mulai dari database, backend API, autentikasi, frontend, hingga testing.

## Troubleshooting

### Backend tidak dapat dijalankan

Pastikan dependency Composer sudah terinstall.

```bash
composer install
```

Pastikan file .env tersedia dan application key sudah dibuat.

```bash
php artisan key:generate
```

### Database SQLite tidak ditemukan

Pastikan file database/database.sqlite sudah tersedia.

Pastikan juga PHP extension SQLite sudah aktif, kemudian jalankan:

```bash
php artisan migrate --seed
```

### Frontend tidak dapat terhubung ke backend

Pastikan backend sedang berjalan pada:

```text
http://localhost:8000
```

Periksa VITE_API_URL pada file .env frontend.

Apabila melakukan perubahan pada environment frontend, restart development server.

### Login gagal karena CSRF atau session

Pastikan frontend dan backend menggunakan localhost.

Periksa konfigurasi SANCTUM_STATEFUL_DOMAINS dan CORS.

Bersihkan cache Laravel:

```bash
php artisan optimize:clear
```

Jika diperlukan, hapus cookie localhost pada browser kemudian coba login kembali.

### Akun demo tidak tersedia

Jika data demo belum dibuat, jalankan seeder setelah memastikan migration berhasil.

```bash
php artisan db:seed
```

### Mengembalikan database ke kondisi awal

Apabila ingin mengembalikan database development ke kondisi awal, dapat menggunakan:

```bash
php artisan migrate:fresh --seed
```

Perhatian: perintah tersebut akan menghapus seluruh data pada database yang sedang digunakan, kemudian membuat ulang tabel dan data seed.

Gunakan hanya jika memang ingin mereset database development.

## Referensi

Beberapa dokumentasi yang digunakan sebagai referensi dalam pengembangan project:

- Laravel: https://laravel.com/docs
- Laravel Sanctum: https://laravel.com/docs/sanctum
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs/
- Vite: https://vite.dev
- Tailwind CSS: https://tailwindcss.com/docs
- Axios: https://axios-http.com/docs/intro
- React Router: https://reactrouter.com
- Pest: https://pestphp.com/docs
- Lucide: https://lucide.dev

## Penutup

Project Visit Flow ini dibuat sebagai prototype untuk memenuhi kebutuhan Technical Test Software Developer PT Mabel Solusi Mandiri.

Dalam pengerjaannya saya berusaha memenuhi kebutuhan utama yang diberikan, mulai dari pengelolaan aktivitas kunjungan, pencarian, kombinasi filter, pemilihan entitas, fallback dari riwayat, autentikasi, hingga pengujian backend.

Saya menyadari masih terdapat beberapa kekurangan dan bagian yang dapat dikembangkan lebih lanjut.

Terima kasih atas kesempatan yang diberikan.

Dede Abdur Rafi Fauzan