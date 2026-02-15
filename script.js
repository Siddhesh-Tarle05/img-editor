let canvas = document.getElementById("Canvas");
let ctx = canvas.getContext("2d");
let Input = document.querySelector("#Input")
let Inpdiv = document.querySelector("#Inpdiv")
let sliders = document.querySelectorAll("#slider")
let slidercontainer = document.querySelectorAll(".slider-container")
let slidervalue = document.querySelectorAll(".slider-value")
let filters = document.querySelector(".ri-color-filter-fill")
let shapes = document.querySelector(".ri-shapes-fill")
let pencil = document.querySelector(".ri-text")
let filterSection = document.querySelector(".filterSection")
let shapesSection = document.querySelector(".shapesSection")
let rotateacw = document.querySelector(".ri-anticlockwise-fill")
let rotatecw = document.querySelector(".ri-clockwise-fill")
let flipHBtn = document.querySelector(".ri-flip-horizontal-fill")
let flipVBtn = document.querySelector(".ri-flip-vertical-fill")
let pencilSection = document.querySelector(".pencilSection")
let Addtext = document.querySelector(".AddText")
let crop=document.querySelector("#crop")




shapes.addEventListener("click", function () {
  filterSection.style.display = "none";
  shapesSection.style.display = "flex"
  pencilSection.style.display = "none"
})
filters.addEventListener("click", function () {
  filterSection.style.display = "flex";
  shapesSection.style.display = "none"
  pencilSection.style.display = "none"
})
pencil.addEventListener("click", function () {
  filterSection.style.display = "none";
  shapesSection.style.display = "none";
  pencilSection.style.display = "flex"

})
let img = new Image();

function uploadImg() {
  Input.addEventListener("change", function (e) {
    let file = e.target.files[0];


    img.onload = function () {
      ctx.filter = "none";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    img.src = URL.createObjectURL(file);
    Inpdiv.style.display = "none"

  })
}
uploadImg()

function filterfnc() {
  sliders.forEach(function (slider, idx) {

    slider.addEventListener("input", function () {
      let value = slider.value
      slidervalue[idx].textContent = value

      if (idx == 0) {
        ctx.filter = `brightness(${value}%)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      if (idx == 1) {
        ctx.filter = `contrast(${value}%)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      if (idx == 2) {
        ctx.filter = `saturate(${value}%)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      if (idx == 3) {
        ctx.filter = `blur(${value}px)`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      if (idx == 4) {
        ctx.filter = `opacity(${value / 100})`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }

    })

  })
}
filterfnc();

function shapesfnc() {
  let currentAngle = 0; // rotation in degrees
  let flipH = 1;         // horizontal flip: 1 normal, -1 flipped
  let flipV = 1;         // vertical flip: 1 normal, -1 flipped

  // function to redraw image with current rotation & flip
  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(currentAngle * Math.PI / 180);
    ctx.scale(flipH, flipV);

    // Calculate rotated dimensions
    let angle = currentAngle % 180 === 0 ? 0 : 90; // simple 90° check
    let imgWidth = (angle === 0 ? img.width : img.height);
    let imgHeight = (angle === 0 ? img.height : img.width);

    // scale to fit canvas
    let scale = Math.min(canvas.width / imgWidth, canvas.height / imgHeight);
    let w = imgWidth * scale;
    let h = imgHeight * scale;

    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.restore();
  }


  // Button events
  rotateacw.addEventListener("click", () => {
    currentAngle -= 90;
    redraw();
  });

  rotatecw.addEventListener("click", () => {
    currentAngle += 90;
    redraw();
  });

  flipHBtn.addEventListener("click", () => {
    flipH *= -1; // toggle horizontal flip
    redraw();
  });

  flipVBtn.addEventListener("click", () => {
    flipV *= -1; // toggle vertical flip
    redraw();
  });
}
shapesfnc()

let textX=100;
let textY=100;
let isDragging = false;

let inptext;
// Addtext.addEventListener("click", function () {


let text = document.querySelector("#text")
// pencilSection.appendChild(text)
text.addEventListener("change", function (dets) {
    inptext=dets.target.value
    draw();
  })

 function draw(){
ctx.clearRect(0, 0, canvas.width, canvas.height);
console.log(sliders[5].value);

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
     ctx.font = `${sliders[5].value}px Arial`;        // Font size and family
    ctx.fillText(`${inptext}`,textX, textY); // Text and (x, y) position

 }

 const colorPicker = document.getElementById("colorPicker");

 sliders[5].addEventListener("mouseup",function(){
  draw();
 })

colorPicker.addEventListener("input", () => {
  
    ctx.fillStyle = colorPicker.value;
    
    draw(); // redraw text/image with new color
});

 
    

    


  
  function isMouseOnText(mouseX, mouseY) {
   
    
    const width = ctx.measureText(text).width;
    const height = 30; // approx height
    return (
        mouseX >= textX &&
        mouseX <= textX + width &&
        mouseY <= textY &&
        mouseY >= textY - height
    );
}

// Mouse down → start dragging
canvas.addEventListener("mousedown", (e) => {
  
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isMouseOnText(mouseX, mouseY)) {
        isDragging = true;
    }
});

// Mouse move → update text position
canvas.addEventListener("mousemove", (e) => {
    if (isDragging) {
        const rect = canvas.getBoundingClientRect();
        textX = e.clientX - rect.left;
        textY = e.clientY - rect.top;

     draw();
    }
});

// Mouse up → stop dragging
canvas.addEventListener("mouseup", () => {
    isDragging = false;
});
// })

































function downloadImage() {
  const link = document.createElement("a"); // create temporary link
  link.download = "edited-image.png";       // filename
  link.href = canvas.toDataURL("image/png"); // canvas content as image
  link.click();                             // trigger download
}

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", downloadImage);





