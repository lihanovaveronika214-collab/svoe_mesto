/* =====================================================================
   ЗДЕСЬ ЖИВЁТ ВЕСЬ КОНТЕНТ САЙТА. Чтобы поменять картинку:
   1. положите файл в папку  assets/img/
   2. впишите его имя в поле src (например "assets/img/my-photo.jpg").
   (или просто замените файл в папке, оставив то же имя)
   Любая картинка сама обрежется под свою ячейку (object-fit: cover),
   поэтому сетка квадратиков никогда не меняется.
   cat: illustration | design | photo | music — для фильтров в «Поиске».
   ===================================================================== */
window.D = {
  // ПОДСКАЗКА: аватарка по умолчанию (квадрат, лучше от 300×300)
  avatar: "assets/img/avatar.jpg",

  // ПОДСКАЗКА: все публикации (порядок = порядок в «Поиске»)
  posts: [
    { id: "p1", src: "assets/img/post-01.jpg", title: "Лампы", cat: "photo" },
    { id: "p2", src: "assets/img/post-02.jpg", title: "Обезьянка", cat: "photo" },
    { id: "p3", src: "assets/img/post-03.jpg", title: "Таксы", cat: "photo" },
    { id: "p4", src: "assets/img/post-04.jpg", title: "Котёнок", cat: "photo" },
    { id: "p5", src: "assets/img/post-05.jpg", title: "Дом", cat: "photo" },
    { id: "p6", src: "assets/img/post-06.jpg", title: "Портрет", cat: "photo" },
    { id: "p7", src: "assets/img/post-07.jpg", title: "Start", cat: "design" },
    { id: "p8", src: "assets/img/post-08.jpg", title: "Море", cat: "illustration" },
    { id: "p9", src: "assets/img/post-09.jpg", title: "Глаз", cat: "illustration" },
    { id: "p10", src: "assets/img/post-10.jpg", title: "Плитка", cat: "illustration" },
    { id: "p11", src: "assets/img/post-11.jpg", title: "Балкон", cat: "photo" },
    { id: "p12", src: "assets/img/post-12.jpg", title: "Пластинки", cat: "music" },
    { id: "p13", src: "assets/img/post-13.jpg", title: "Диджей", cat: "music" },
    { id: "p14", src: "assets/img/post-14.jpg", title: "Торт", cat: "photo" },
    { id: "p15", src: "assets/img/post-15.jpg", title: "Винил", cat: "music" },
    { id: "p16", src: "assets/img/post-16.jpg", title: "Туман", cat: "photo" },
    { id: "p17", src: "assets/img/post-17.jpg", title: "Лес", cat: "photo" },
    { id: "p18", src: "assets/img/post-18.jpg", title: "Ветви", cat: "photo" },
    { id: "p19", src: "assets/img/post-19.jpg", title: "Матча", cat: "photo" },
    { id: "p20", src: "assets/img/post-20.jpg", title: "Концерт", cat: "photo" },
    { id: "p21", src: "assets/img/post-21.jpg", title: "Переход", cat: "photo" },
    { id: "p22", src: "assets/img/post-22.jpg", title: "Кубики", cat: "design" },
    { id: "p23", src: "assets/img/post-23.jpg", title: "Кассеты", cat: "music" },
    { id: "p24", src: "assets/img/post-24.jpg", title: "Керамика", cat: "design" },
    { id: "p25", src: "assets/img/post-25.jpg", title: "Клавиши", cat: "design" }
  ],

  // ПОДСКАЗКА: что показывать на «Главной» (id постов выше, по порядку)
  home: ["p1", "p2", "p3", "p4", "p5", "p6", "p20", "p21", "p13", "p15"],

  // ПОДСКАЗКА: «Мои публикации» в личном кабинете
  myPosts: ["p22", "p23", "p24", "p25", "p10", "p7"],

  // ПОДСКАЗКА: обложки сообществ — квадрат. color — цвет названия
  communities: [
    { id: "c1", name: "ART-CLUB",     n: 11600, cover: "assets/img/community-1.jpg", color: "#ff875e" },
    { id: "c2", name: "FILM ADDICTS", n: 6700,  cover: "assets/img/community-2.jpg", color: "#3b2416" }
  ],
  newCommunityCover: "assets/img/community-1.jpg",

  // ПОДСКАЗКА: подборки — обложка вертикальная (3:4); base — сколько сохранений показывать
  collections: [
    { id: "k1", name: "Новый год",    cover: "assets/img/collection-1.jpg", base: 7,  items: [] },
    { id: "k2", name: "Вдохновение",  cover: "assets/img/collection-2.jpg", base: 58, items: [] },
    { id: "k3", name: "Воспоминания", cover: "assets/img/collection-3.jpg", base: 24, items: [] }
  ]
};
