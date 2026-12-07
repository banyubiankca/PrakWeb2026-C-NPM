// data/games.js

export const games = [
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    genre: "RPG / Action",
    developer: "CD PROJEKT RED",
    releaseYear: 2023,
    price: 349000,
    description:
      "RPG aksi-petualangan dunia terbuka dengan latar distopia Night City yang memukau. Kustomisasi karakter sibernetik dan tentukan jalan ceritamu sendiri.",
    image: "/images/cyberpunk-2077.jpg",
    rating: 4.8,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i7-6700",
      memory: "12 GB RAM",
      graphics: "GTX 1060 6GB",
      storage: "70 GB SSD",
    },
  },
  {
    id: "elden-ring",
    title: "Elden Ring",
    genre: "Souls-like / RPG",
    developer: "FromSoftware Inc.",
    releaseYear: 2024,
    price: 599000,
    description:
      "Sebuah mahakarya fantasi gelap dunia terbuka karya Hidetaka Miyazaki dan George R. R. Martin dengan pertarungan menantang dan eksplorasi bebas.",
    image: "/images/elden-ring.jpg",
    rating: 4.9,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-8400",
      memory: "12 GB RAM",
      graphics: "GTX 1060 3GB",
      storage: "60 GB SSD",
    },
  },
  {
    id: "black-myth-wukong",
    title: "Black Myth: Wukong",
    genre: "Action / Mythology",
    developer: "Game Science",
    releaseYear: 2024,
    price: 489000,
    description:
      "Aksi laga memukau berakar dari mitologi klasik Journey to the West. Kuasai jurus bela diri dan 72 transformasi Sun Wukong.",
    image: "/images/black-myth-wukong.jpg",
    rating: 4.9,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-8400",
      memory: "16 GB RAM",
      graphics: "GTX 1060 6GB",
      storage: "130 GB SSD",
    },
  },
  {
    id: "helldivers-2",
    title: "Helldivers 2",
    genre: "Shooter / Co-op",
    developer: "Arrowhead Game Studios",
    releaseYear: 2024,
    price: 579000,
    description:
      "Game penembak skuad orang ketiga taktis serba cepat beranggotakan 4 pemain demi memperjuangkan kebebasan galaksi.",
    image: "/images/helldivers-2.jpg",
    rating: 4.7,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i7-4790K",
      memory: "8 GB RAM",
      graphics: "GTX 1050 Ti 4GB",
      storage: "100 GB HDD/SSD",
    },
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    genre: "Open World / Adventure",
    developer: "Rockstar Games",
    releaseYear: 2019,
    price: 211000,
    description:
      "Kisah epik koboi Amerika di akhir abad ke-19 yang menceritakan perjalanan Arthur Morgan dan geng Van der Linde melintasi daratan liar.",
    image: "/images/red-dead-redemption-2.jpg",
    rating: 4.9,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-2500K",
      memory: "8 GB RAM",
      graphics: "GTX 770 2GB",
      storage: "150 GB HDD",
    },
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    genre: "RPG / Turn-Based",
    developer: "Larian Studios",
    releaseYear: 2023,
    price: 489000,
    description:
      "RPG generasi baru dengan kebebasan cerita tak terbatas, puluhan variasi ras, kelas, dan pertempuran strategi berbasis giliran.",
    image: "/images/baldurs-gate-3.jpg",
    rating: 4.9,
    minSpecs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-4690",
      memory: "8 GB RAM",
      graphics: "GTX 970 4GB",
      storage: "150 GB SSD",
    },
  },
];

export function getAllGames() {
  return games;
}

export function getGameById(id) {
  return games.find((g) => g.id === id);
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
