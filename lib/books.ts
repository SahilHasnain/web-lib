export type Book = {
  slug: string;
  downloadCounterId: string;
  title: string;
  description: string;
  collection: string;
  language: string;
  coverImage: string;
  pdf: string;
  fileName: string;
};

export const books: Book[] = [
  {
    slug: "addawlatul-makkiyyah-english",
    downloadCounterId: "addawlatul-makkiyyah",
    title: "Addawlatul Makkiyyah (English)",
    description:
      "Read the English digital edition of Addawlatul Makkiyyah from the Bayt Al-Ilm collection.",
    collection: "Islamic literature",
    language: "English",
    coverImage: "/covers/addawatul-makkiyyah-english-digital.png",
    pdf: "/pdfs/addawatul-makkiyyah-english-digital.pdf",
    fileName: "addawatul-makkiyyah-english-digital.pdf",
  },
  {
    slug: "bahar-e-shariat-easy-roman-urdu-part-1",
    downloadCounterId: "bahar-shariat-part-1",
    title: "Bahar-e-Shariat — Part 1 (Easy Roman Urdu)",
    description:
      "Read Part 1 of Bahar-e-Shariat in Easy Roman Urdu, covering foundational Islamic beliefs and related teachings.",
    collection: "Islamic law",
    language: "Easy Roman Urdu",
    coverImage: "/covers/bahar-e-shariat-easy-roman-urdu-part-1-digital.png",
    pdf: "/pdfs/bahar-e-shariat-easy-roman-urdu-part-1-digital.pdf",
    fileName: "bahar-e-shariat-easy-roman-urdu-part-1-digital.pdf",
  },
  {
    slug: "ikhteyarate-mustafa-english",
    downloadCounterId: "ikhteyarate-mustafa-english",
    title: "Ikhteyarate Mustafa (English)",
    description:
      "Read the English digital edition of Ikhteyarate Mustafa from the Bayt Al-Ilm Seerah collection.",
    collection: "Seerah",
    language: "English",
    coverImage: "/covers/ikhteyarate-mustafa-english-digital.png",
    pdf: "/pdfs/ikhteyarate-mustafa-english-digital.pdf",
    fileName: "ikhteyarate-mustafa-english-digital.pdf",
  },
  {
    slug: "mirat-ul-manajih-easy-roman-urdu-volume-1",
    downloadCounterId: "mirat-manajih-volume-1",
    title: "Mirat-ul-Manajih — Volume 1 (Easy Roman Urdu)",
    description:
      "Read the Easy Roman Urdu commentary on Mishkat al-Masabih, covering Hadith 1 to 290, by Mufti Ahmad Yar Khan Naeemi.",
    collection: "Hadith",
    language: "Easy Roman Urdu",
    coverImage:
      "/covers/mirat-ul-manajih-easy-roman-urdu-volume-1-digital.png",
    pdf: "/pdfs/mirat-ul-manajih-easy-roman-urdu-volume-1-digital.pdf",
    fileName: "mirat-ul-manajih-easy-roman-urdu-volume-1-digital.pdf",
  },
  {
    slug: "shifa-shareef-english",
    downloadCounterId: "shifa-shareef-english",
    title: "Shifa Shareef (English)",
    description:
      "Read the English digital edition of Shifa Shareef from the Bayt Al-Ilm Seerah collection.",
    collection: "Seerah",
    language: "English",
    coverImage: "/covers/shifa-shareef-english-digital.png",
    pdf: "/pdfs/shifa-shareef-english-digital.pdf",
    fileName: "shifa-shareef-english-digital.pdf",
  },
  {
    slug: "siratul-jinan-al-fatihah-english",
    downloadCounterId: "siratul-jinan-fatihah",
    title: "Siratul Jinan: Surah Al-Fatihah (English)",
    description:
      "Read the English translation and tafseer of Surah Al-Fatihah from Siratul Jinan in the Bayt Al-Ilm collection.",
    collection: "Tafseer",
    language: "English",
    coverImage: "/covers/siratul-jinan-al-fatihah-english-digital.png",
    pdf: "/pdfs/siratul-jinan-al-fatihah-english-digital.pdf",
    fileName: "siratul-jinan-al-fatihah-english-digital.pdf",
  },
  {
    slug: "tadbir-e-falah-w-najat-w-islah-english",
    downloadCounterId: "tadbir-falah-najat-english",
    title: "The Remedy for Success, Salvation and Reform (English)",
    description:
      "Read the English translation of a fatwa from Fatawa Razaviyyah by Imam Ahmad Raza Khan Barelvi on success, salvation, and reform.",
    collection: "Fatawa",
    language: "English",
    coverImage: "/covers/tadbir-e-falah-w-najat-w-islah-english-digital.png",
    pdf: "/pdfs/tadbir-e-falah-w-najat-w-islah-english-digital.pdf",
    fileName: "tadbir-e-falah-w-najat-w-islah-english-digital.pdf",
  },
  {
    slug: "tadbir-e-falah-w-najat-w-islah-easy-roman-urdu",
    downloadCounterId: "tadbir-falah-najat-roman-urdu",
    title: "Falah, Nijat aur Islah ki Tadbeer (Easy Roman Urdu)",
    description:
      "Read the Easy Roman Urdu edition of a fatwa from Fatawa Razaviyyah by Imam Ahmad Raza Khan Barelvi on success, salvation, and reform.",
    collection: "Fatawa",
    language: "Easy Roman Urdu",
    coverImage:
      "/covers/tadbir-e-falah-w-najat-w-islah-easy-roman-urdu-digital.png",
    pdf: "/pdfs/tadbir-e-falah-w-najat-w-islah-easy-roman-urdu-digital.pdf",
    fileName: "tadbir-e-falah-w-najat-w-islah-easy-roman-urdu-digital.pdf",
  },
  {
    slug: "tawakkul-the-missing-peace-in-the-journey-of-life",
    downloadCounterId: "tawakkul-life",
    title: "Tawakkul: The Missing Peace in the Journey of Life",
    description:
      "A consideration of reliance upon Allah (tawakkul) and inner peace on the journey of life.",
    collection: "Tasawwuf",
    language: "English",
    coverImage: "/covers/tawakkul-the-missing-peace-in-the-journey-of-life.png",
    pdf: "/pdfs/tawakkul-the-missing-peace-in-the-journey-of-life.pdf",
    fileName: "tawakkul-the-missing-peace-in-the-journey-of-life.pdf",
  },
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}
