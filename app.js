const ITEMS = [
  {
    id: "110609",
    title: "WORKING",
    desc: "Hammy digita concentrata al suo laptop rosa nella notte.",
    video: "assets/videos/110609.mp4",
    poster: "assets/posters/110609_WORKING.png",
    square: "assets/posters_square/110609_WORKING_1080x1080.png",
    videoSize: "2.60 MB",
    posterSize: "748 KB",
    squareSize: "1.04 MB",
  },
  {
    id: "110614",
    title: "CHOCOLATE BREAK",
    desc: "Pausa cioccolata calda nella tazza con il gattino e baffetto di cacao.",
    video: "assets/videos/110614.mp4",
    poster: "assets/posters/110614_CHOCOLATE_BREAK.png",
    square: "assets/posters_square/110614_CHOCOLATE_BREAK_1080x1080.png",
    videoSize: "2.82 MB",
    posterSize: "718 KB",
    squareSize: "1.01 MB",
  },
  {
    id: "110615",
    title: "SURPRISED!",
    desc: "Espressione sorpresa davanti a una notifica improvvisa sullo schermo.",
    video: "assets/videos/110615.mp4",
    poster: "assets/posters/110615_SURPRISED.png",
    square: "assets/posters_square/110615_SURPRISED_1080x1080.png",
    videoSize: "2.59 MB",
    posterSize: "734 KB",
    squareSize: "1.01 MB",
  },
  {
    id: "110617",
    title: "STRETCHING",
    desc: "Grande sbadiglio e stretching con le zampette in alto. (Duplicato escluso: 110622.mp4)",
    video: "assets/videos/110617.mp4",
    poster: "assets/posters/110617_STRETCHING.png",
    square: "assets/posters_square/110617_STRETCHING_1080x1080.png",
    videoSize: "2.71 MB",
    posterSize: "749 KB",
    squareSize: "1.05 MB",
  },
  {
    id: "110618",
    title: "THINKING",
    desc: "Pausa riflessiva con la zampetta per decidere il prossimo passo.",
    video: "assets/videos/110618.mp4",
    poster: "assets/posters/110618_THINKING.png",
    square: "assets/posters_square/110618_THINKING_1080x1080.png",
    videoSize: "2.65 MB",
    posterSize: "743 KB",
    squareSize: "1.04 MB",
  },
  {
    id: "110619",
    title: "EXCITED!",
    desc: "Zampette in aria entusiaste davanti al computer. (Duplicato escluso: 110623.mp4)",
    video: "assets/videos/110619.mp4",
    poster: "assets/posters/110619_EXCITED.png",
    square: "assets/posters_square/110619_EXCITED_1080x1080.png",
    videoSize: "2.69 MB",
    posterSize: "720 KB",
    squareSize: "1.01 MB",
  },
  {
    id: "110620",
    title: "HELLO!",
    desc: "Saluto simpatico con la zampetta direttamente in camera.",
    video: "assets/videos/110620.mp4",
    poster: "assets/posters/110620_HELLO.png",
    square: "assets/posters_square/110620_HELLO_1080x1080.png",
    videoSize: "2.61 MB",
    posterSize: "752 KB",
    squareSize: "1.06 MB",
  },
  {
    id: "110621",
    title: "FIXING BOW",
    desc: "Sistema il fiocchetto rosa guardando curiosa lo schermo.",
    video: "assets/videos/110621.mp4",
    poster: "assets/posters/110621_FIXING_BOW.png",
    square: "assets/posters_square/110621_FIXING_BOW_1080x1080.png",
    videoSize: "2.63 MB",
    posterSize: "747 KB",
    squareSize: "1.04 MB",
  },
];

const grid = document.getElementById("gallery-grid");

for (const item of ITEMS) {
  const card = document.createElement("article");
  card.className = "item-card";
  card.innerHTML = `
    <div class="media-wrap">
      <video controls preload="none" playsinline poster="${item.poster}">
        <source src="${item.video}" type="video/mp4" />
      </video>
    </div>
    <div class="square-preview-row">
      <img class="square-thumb" src="${item.square}" alt="Anteprima quadrata 1080x1080 ${item.title}" loading="lazy" />
      <div class="square-label">
        <strong>1:1 Quadrata</strong>
        <span>1080×1080 PNG • ${item.squareSize}</span>
      </div>
    </div>
    <div class="item-body">
      <h3 class="item-title">${item.title}</h3>
      <p class="item-desc">${item.desc}</p>
      <div class="item-meta">Video ${item.videoSize} • Verticale ${item.posterSize} • Quadrata ${item.squareSize}</div>
      <div class="btn-group">
        <a class="btn btn-primary" href="${item.video}" download="${item.id}_${item.title.replace(/[\s!]+/g, "_")}_Veo_Original.mp4">
          ⬇ Scarica video originale
        </a>
        <a class="btn btn-secondary" href="${item.poster}" download>
          🖼 Scarica immagine verticale
        </a>
        <a class="btn btn-secondary" href="${item.square}" download>
          ⬜ Scarica immagine quadrata
        </a>
      </div>
    </div>
  `;
  grid.appendChild(card);
}
