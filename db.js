const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const initDB = async () => {
    try {
        // 1. Hapus tabel lama agar kita bisa memasukkan data yang baru (Clean Slate)
        await pool.query('DROP TABLE IF EXISTS quotes');

        // 2. Buat tabel ulang
        await pool.query(`
            CREATE TABLE quotes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                text TEXT NOT NULL,
                author VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 3. Masukkan 27 daftar quotes unik yang baru
        await pool.query(`
            INSERT INTO quotes (text, author) VALUES
            ('Keberanian bukan berarti tidak takut, melainkan bertindak meskipun merasa takut.', 'Nelson Mandela'),
            ('The best time to plant a tree was 20 years ago. The second best time is now.', 'Chinese Proverb'),
            ('Disiplin adalah jembatan antara tujuan dan pencapaian.', 'Jim Rohn'),
            ('Kesuksesan adalah jumlah dari upaya kecil yang diulangi hari demi hari.', 'Robert Collier'),
            ('It does not matter how slowly you go as long as you do not stop.', 'Confucius'),
            ('Impian tidak akan menjadi kenyataan melalui sihir; dibutuhkan keringat, tekad, dan kerja keras.', 'Colin Powell'),
            ('Rahasia untuk maju adalah memulai.', 'Mark Twain'),
            ('Jangan menunggu. Waktu tidak akan pernah tepat.', 'Napoleon Hill'),
            ('I have not failed. I have just found 10,000 ways that will not work.', 'Thomas A. Edison'),
            ('Kegagalan adalah bumbu yang memberikan rasa pada kesuksesan.', 'Truman Capote'),
            ('Jadilah perubahan yang ingin kamu lihat di dunia.', 'Mahatma Gandhi'),
            ('Cara terbaik untuk memprediksi masa depan adalah dengan menciptakannya.', 'Abraham Lincoln'),
            ('Jangan biarkan masa lalu mencuri masa depan Anda.', 'Unknown'),
            ('Kesuksesan bukanlah kunci kebahagiaan. Kebahagiaan adalah kunci kesuksesan.', 'Albert Schweitzer'),
            ('The only impossible journey is the one you never begin.', 'Tony Robbins'),
            ('Pendidikan adalah senjata paling ampuh yang bisa kamu gunakan untuk mengubah dunia.', 'Nelson Mandela'),
            ('Success is not final, failure is not fatal: it is the courage to continue that counts.', 'Winston Churchill'),
            ('Hidup itu seperti bersepeda. Untuk menjaga keseimbangan, kamu harus terus bergerak.', 'Albert Einstein'),
            ('Jangan takut gagal, takutlah untuk tidak mencoba.', 'Unknown'),
            ('Orang yang optimis melihat peluang di setiap bencana; orang pesimis melihat bencana di setiap peluang.', 'Winston Churchill'),
            ('Kebahagiaan bukanlah sesuatu yang siap pakai. Itu berasal dari tindakanmu sendiri.', 'Dalai Lama'),
            ('Hardships often prepare ordinary people for an extraordinary destiny.', 'C.S. Lewis'),
            ('Kita tidak bisa mengendalikan arah angin, tapi kita bisa menyesuaikan layar kita.', 'Jimmy Dean'),
            ('Jika kamu lelah, belajarlah untuk beristirahat, bukan untuk menyerah.', 'Banksy'),
            ('Do not watch the clock; do what it does. Keep going.', 'Sam Levenson'),
            ('Masa depan milik mereka yang percaya pada keindahan mimpi-mimpi mereka.', 'Eleanor Roosevelt'),
            ('In the middle of difficulty lies opportunity.', 'Albert Einstein')
        `);
        console.log('Tabel quotes berhasil diperbarui dengan 27 data baru!');
    } catch (err) {
        console.error('Terjadi kesalahan saat inisialisasi database:', err);
    }
};

initDB();

module.exports = pool;