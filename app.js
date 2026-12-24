const ITEMS = [
  {
    id: "110609",
    title: "WORKING",
    desc: "Hammy digita concentrata al suo laptop rosa nella notte.",
    video: "assets/videos/110609.mp4",
    poster: "assets/posters/110609_WORKING.png",
    square: "assets/posters_square/110609_WORKING_1080x1080.png",
  },
  {
    id: "110614",
    title: "CHOCOLATE BREAK",
    desc: "Pausa cioccolata calda nella tazza con il gattino.",
    video: "assets/videos/110614.mp4",
    poster: "assets/posters/110614_CHOCOLATE_BREAK.png",
    square: "assets/posters_square/110614_CHOCOLATE_BREAK_1080x1080.png",
  },
  {
    id: "110615",
    title: "SURPRISED!",
    desc: "Espressione sorpresa davanti a una notifica improvvisa.",
    video: "assets/videos/110615.mp4",
    poster: "assets/posters/110615_SURPRISED.png",
    square: "assets/posters_square/110615_SURPRISED_1080x1080.png",
  },
  {
    id: "110617",
    title: "STRETCHING",
    desc: "Grande sbadiglio e stretching con le zampette in alto.",
    video: "assets/videos/110617.mp4",
    poster: "assets/posters/110617_STRETCHING.png",
    square: "assets/posters_square/110617_STRETCHING_1080x1080.png",
  },
  {
    id: "110618",
    title: "THINKING",
    desc: "Pausa riflessiva per decidere il prossimo passo.",
    video: "assets/videos/110618.mp4",
    poster: "assets/posters/110618_THINKING.png",
    square: "assets/posters_square/110618_THINKING_1080x1080.png",
  },
  {
    id: "110619",
    title: "EXCITED!",
    desc: "Zampette in aria entusiaste davanti al computer.",
    video: "assets/videos/110619.mp4",
    poster: "assets/posters/110619_EXCITED.png",
    square: "assets/posters_square/110619_EXCITED_1080x1080.png",
  },
  {
    id: "110620",
    title: "HELLO!",
    desc: "Saluto simpatico con la zampetta in camera.",
    video: "assets/videos/110620.mp4",
    poster: "assets/posters/110620_HELLO.png",
    square: "assets/posters_square/110620_HELLO_1080x1080.png",
  },
  {
    id: "110621",
    title: "FIXING BOW",
    desc: "Sistema il fiocchetto rosa guardando curiosa.",
    video: "assets/videos/110621.mp4",
    poster: "assets/posters/110621_FIXING_BOW.png",
    square: "assets/posters_square/110621_FIXING_BOW_1080x1080.png",
  },
  {
    id: "RAGE_MODE",
    title: "RAGE MODE",
    desc: "Hammy perde la pazienza alla sua scrivania rosa, con un'esplosione alle spalle.",
    video: "assets/videos/RAGE_MODE.mp4",
    poster: "assets/posters/RAGE_MODE.png",
    square: "assets/posters_square/RAGE_MODE_1080x1080.png",
  },
  {
    id: "OFFICE_BESTIE",
    title: "OFFICE BESTIE",
    desc: "Hammy chiacchiera con il collega mentre lui risolve un problema al computer.",
    video: "assets/videos/OFFICE_BESTIE.mp4",
    poster: "assets/posters/OFFICE_BESTIE.png",
    square: "assets/posters_square/OFFICE_BESTIE_1080x1080.png",
  },
]; 

const grid = document.getElementById("gallery-grid");
const modal = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalVideo = document.getElementById("modal-video");
const modalSquare = document.getElementById("modal-square");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const dlVideo = document.getElementById("dl-video");
const dlPoster = document.getElementById("dl-poster");
const dlSquare = document.getElementById("dl-square");

let lastTrigger = null;

function openDetail(item, triggerBtn) {
  lastTrigger = triggerBtn;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.desc;
  modalVideo.pause();
  modalVideo.src = item.video;
  modalVideo.poster = item.poster;
  modalVideo.currentTime = 0;
  modalSquare.src = item.square;
  modalSquare.alt = `Anteprima quadrata di ${item.title}`;

  dlVideo.href = item.video;
  dlVideo.setAttribute("download", `${item.id}_${item.title.replace(/[\s!]+/g, "_")}.mp4`);
  dlPoster.href = item.poster;
  dlPoster.setAttribute("download", item.poster.split("/").pop());
  dlSquare.href = item.square;
  dlSquare.setAttribute("download", item.square.split("/").pop());

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeDetail() {
  if (modal.hidden) return;
  modalVideo.pause();
  modalVideo.currentTime = 0;
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastTrigger) {
    lastTrigger.focus();
    lastTrigger = null;
  }
}

modalClose.addEventListener("click", closeDetail);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeDetail();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDetail();
});

for (const item of ITEMS) {
  const card = document.createElement("article");
  card.className = "item-card";
  card.innerHTML = `
    <img class="card-thumb" src="${item.square}" alt="${item.title}" loading="lazy" />
    <div class="item-body">
      <h3 class="item-title">${item.title}</h3>
      <p class="item-desc">${item.desc}</p>
      <button class="btn btn-primary" type="button" aria-label="Guarda e scarica ${item.title}">
        Guarda e scarica
      </button>
    </div>
  `;
  const btn = card.querySelector("button");
  btn.addEventListener("click", () => openDetail(item, btn));
  grid.appendChild(card);
}
