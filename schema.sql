CREATE TABLE IF NOT EXISTS cerita (id INTEGER PRIMARY KEY AUTOINCREMENT, judul TEXT, gunung TEXT, tgl_daki TEXT, kategori TEXT, isi TEXT, nama TEXT, foto TEXT, status TEXT, alasan TEXT, ip_hash TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS tanya (id INTEGER PRIMARY KEY AUTOINCREMENT, judul TEXT, isi TEXT, gunung TEXT, nama TEXT, status TEXT, alasan TEXT, ip_hash TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS jawaban (id INTEGER PRIMARY KEY AUTOINCREMENT, tanya_id INTEGER, isi TEXT, nama TEXT, votes INTEGER DEFAULT 0, status TEXT, alasan TEXT, ip_hash TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS komentar (id INTEGER PRIMARY KEY AUTOINCREMENT, tipe TEXT, ref TEXT, nama TEXT, isi TEXT, status TEXT, alasan TEXT, ip_hash TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS laporan (id INTEGER PRIMARY KEY AUTOINCREMENT, tipe TEXT, ref_id INTEGER, alasan TEXT, ip_hash TEXT, created INTEGER, UNIQUE(tipe, ref_id, ip_hash));
CREATE TABLE IF NOT EXISTS vote (jawaban_id INTEGER, ip_hash TEXT, UNIQUE(jawaban_id, ip_hash));
