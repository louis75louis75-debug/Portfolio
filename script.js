//animation de l'image de bannière

const canvas = document.getElementById("bannerCanvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

// effets bannière lignes électriques

const lines = [];
for (let i = 0; i < 15; i++) {
  lines.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    length: 50 + Math.random() * 100,
    speed: 0.5 + Math.random(),
    angle: Math.random() * 2 * Math.PI,
    color: `hsl(${Math.random() * 60 + 180}, 100%, 50%)` // bleu/jaune
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  lines.forEach(line => {
    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    line.x += Math.cos(line.angle) * line.speed;
    line.y += Math.sin(line.angle) * line.speed;
    ctx.lineTo(line.x + Math.cos(line.angle) * line.length,
               line.y + Math.sin(line.angle) * line.length);
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = line.color;
    ctx.stroke();
    
    // revenir au départ si hors du canvas
    if(line.x > canvas.width || line.x < 0 || line.y > canvas.height || line.y < 0){
      line.x = Math.random() * canvas.width;
      line.y = Math.random() * canvas.height;
    }
  });

  requestAnimationFrame(animate);
}

animate();



window.addEventListener("load", () => {
  // lance le slider uniquement quand tout est chargé (images comprises)
  document.querySelectorAll(".slider").forEach(slider => {
    let slides = slider.querySelectorAll(".slide");
    let prevBtn = slider.querySelector(".prev");
    let nextBtn = slider.querySelector(".next");

    // si un élément manque, ne fait rien
    if (!prevBtn || !nextBtn || slides.length === 0) return;

    let index = 0;

    function showSlide(i) {
      slides.forEach(slide => slide.classList.remove("active"));
      slides[i].classList.add("active");
    }

    // affichage initial
    showSlide(index);

    nextBtn.addEventListener("click", () => {
      index = (index + 1) % slides.length;
      showSlide(index);
    });

    prevBtn.addEventListener("click", () => {
      index = (index - 1 + slides.length) % slides.length;
      showSlide(index);
    });

    setInterval(() => {
      index = (index + 1) % slides.length;
      showSlide(index);
    }, 5000);
  });
});