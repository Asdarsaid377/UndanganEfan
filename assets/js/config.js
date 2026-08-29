// =======================================================
// EDIT SEMUA DATA ACARA DI SINI SAJA.
// File ini dipakai oleh index.html DAN generate.html.
// =======================================================
const CONFIG = {
	// Nama anak yang berkhitan
	childName: "Nur Faidah Septiani",
	childNickname: "Faidah",

	// Nama orang tua (untuk kalimat "putri dari ...")
	parentNames: "Bapak Rian Saputra & Ibu Dewi Anggraini",

	// Tanggal & waktu acara
	// format tanggal: YYYY-MM-DD (dipakai untuk hitung mundur & format otomatis)
	eventDate: "2026-09-14",
	timeStart: "09:00",
	timeEnd: "selesai",
	timezone: "WITA",

	// Lokasi
	venueName: "Kediaman Keluarga Bapak Rian Saputra",
	address: "Desa Barua, Kec. Eremerasa, Bantaeng, Sulawesi Selatan",
	mapsUrl: "https://maps.app.goo.gl/aNx5hhDQAvSEd1QV6",

	// Nomor WhatsApp tujuan konfirmasi kehadiran (format: 62xxxxxxxxxx, tanpa +/spasi)
	waNumber: "+6285256908674",

	// Kalimat pembuka & doa
	openingVerse:
		"“Kemudian Kami wahyukan kepadamu (Muhammad), 'Ikutilah agama Ibrahim yang lurus, dan dia bukanlah termasuk orang musyrik.'” (QS. An-Nahl: 123)",
	invitationMessage:
		"Dengan mengucap syukur kehadirat Allah SWT, kami bermaksud menyelenggarakan acara Khitanan putri kami. Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
	closingMessage:
		"Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada putri kami.",

	// Nama default kalau URL tidak membawa parameter ?to=
	defaultGuestName: "Tamu Undangan",
};
