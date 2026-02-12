
import { CategoryType, QuestionCard, CategoryInfo } from './types';

export const CATEGORIES: Record<CategoryType, CategoryInfo> = {
  [CategoryType.PINK]: {
    type: CategoryType.PINK,
    label: 'Soft',
    description: 'Momen manis & koneksi halus',
    colorClass: 'bg-rose-400',
    bgGradient: 'from-pink-300 to-rose-400',
    borderColor: 'border-rose-100',
    textColor: 'text-rose-500'
  },
  [CategoryType.PURPLE]: {
    type: CategoryType.PURPLE,
    label: 'Deep',
    description: 'Pikiran mendalam & keterbukaan',
    colorClass: 'bg-red-600',
    bgGradient: 'from-red-500 to-rose-700',
    borderColor: 'border-red-100',
    textColor: 'text-red-600'
  },
  [CategoryType.ORANGE]: {
    type: CategoryType.ORANGE,
    label: 'Challenge',
    description: 'Tantangan seru & aksi nyata',
    colorClass: 'bg-amber-500',
    bgGradient: 'from-amber-400 to-yellow-600',
    borderColor: 'border-amber-100',
    textColor: 'text-amber-600'
  }
};

export const QUESTIONS: QuestionCard[] = [
  // PINK CARDS (Soft)
  { id: 'p1', category: CategoryType.PINK, text: 'Apa hal kecil yang aku lakukan yang tanpa sadar membuatmu tersenyum?' },
  { id: 'p2', category: CategoryType.PINK, text: 'Apa lagu yang paling mengingatkanmu padaku?' },
  { id: 'p3', category: CategoryType.PINK, text: 'Apa kualitas fisik favoritmu dari diriku hari ini?' },
  { id: 'p4', category: CategoryType.PINK, text: 'Kalau kita punya waktu luang seharian tanpa gadget, apa yang ingin kamu lakukan?' },
  { id: 'p5', category: CategoryType.PINK, text: 'Apa kencan paling berkesan yang pernah kita lalui versi kamu?' },
  { id: 'p6', category: CategoryType.PINK, text: 'Sebutkan satu kebiasaanku yang menurutmu lucu atau menggemaskan.' },
  { id: 'p7', category: CategoryType.PINK, text: 'Apa panggilan sayang dariku yang paling kamu suka?' },
  { id: 'p8', category: CategoryType.PINK, text: 'Apa makanan yang menurutmu paling menggambarkan hubungan kita?' },
  { id: 'p9', category: CategoryType.PINK, text: 'Kapan terakhir kali kamu merasa sangat dihargai olehku?' },
  { id: 'p10', category: CategoryType.PINK, text: 'Sebutkan satu hal yang ingin kamu pelajari bersamaku tahun ini.' },

  // PURPLE CARDS (Deep)
  { id: 'pu1', category: CategoryType.PURPLE, text: 'Apa ketakutan terbesarmu tentang kehidupan kita dan bagaimana kamu mengatasi ketakutan itu?' },
  { id: 'pu2', category: CategoryType.PURPLE, text: 'Kapan momen yang membuatmu merasa paling dicintai olehku?' },
  { id: 'pu3', category: CategoryType.PURPLE, text: 'Apa satu hal yang ingin kamu ubah dari cara kita berkomunikasi?' },
  { id: 'pu4', category: CategoryType.PURPLE, text: 'Apa pelajaran hidup paling berharga yang kamu dapatkan sejak kita bersama?' },
  { id: 'pu5', category: CategoryType.PURPLE, text: 'Bagaimana caraku bisa menjadi pendukung yang lebih baik untuk karirmu?' },
  { id: 'pu6', category: CategoryType.PURPLE, text: 'Apa hal yang paling sulit kamu ungkapkan padaku selama ini?' },
  { id: 'pu7', category: CategoryType.PURPLE, text: 'Apa ekspektasi kamu tentang hubungan kita di 5 tahun kedepan?' },
  { id: 'pu8', category: CategoryType.PURPLE, text: 'Apa momen terberat yang kita lalui yang justru membuatmu makin yakin denganku?' },
  { id: 'pu9', category: CategoryType.PURPLE, text: 'Jika kita menikah nanti dan punya anak, siapakah yang akan menjadi prioritasmu? Urutkan 1-3 antara aku, anak atau ibumu.' },
  { id: 'pu10', category: CategoryType.PURPLE, text: 'Apa arti "rumah" bagimu dan apakah aku sudah menjadi bagian dari rumahmu?' },

  // ORANGE CARDS (Challenge)
  { id: 'o1', category: CategoryType.ORANGE, text: 'Berikan pujian yang belum kamu katakan sebelumnya.' },
  { id: 'o2', category: CategoryType.ORANGE, text: 'Tatap mataku selama 30 detik tanpa bicara, lalu peluk aku.' },
  { id: 'o3', category: CategoryType.ORANGE, text: 'Sebutkan 1 hal yang ingin kamu minta aku lakukan sekarang (in positive and good way).' },
  { id: 'o4', category: CategoryType.ORANGE, text: 'Tirukan gaya bicaraku saat sedang manja atau marah (pilih salah satu).' },
  { id: 'o5', category: CategoryType.ORANGE, text: 'Berikan 1 kata atau kalimat yang paling sering saya ucapkan dan tirukan gaya saya mengucapkannya.' },
  { id: 'o6', category: CategoryType.ORANGE, text: 'Berikan 1 tantangan kecil untukku yang harus aku lakukan besok.' },
  { id: 'o7', category: CategoryType.ORANGE, text: 'Berikan aku pijatan singkat di area yang kamu pikir sedang terasa pegal.' },
  { id: 'o8', category: CategoryType.ORANGE, text: 'Ceritakan satu rahasia konyol yang belum pernah kamu ceritakan.' },
  { id: 'o9', category: CategoryType.ORANGE, text: 'Ambilkan 1 barang yang menurutmu adalah favoritku dan jelaskan kenapa.' },
  { id: 'o10', category: CategoryType.ORANGE, text: 'Call 1 orang (siapapun itu) dan bilang padanya bahwa kamu sangat mencintai ku.' }
];
