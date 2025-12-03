
(function () {
  const IMAGE_ID = "image";
  const ORIGINAL_TEXT = "Pase el ratón por encima de una imagen para mostrarla aquí";
  const EMPTY_BG = "url('')";

  function getImageBox() {
    return document.getElementById(IMAGE_ID);
  }

 

  window.addEventListener("load", function onLoadInit() {
    console.log("onload: iniciando y agregando tabindex");
    addTabIndexToPreviews();
    addFocusBlurListeners();
  });

  function addTabIndexToPreviews() {
    const previews = document.querySelectorAll(".preview");
    for (let i = 0; i < previews.length; i++) {
      previews[i].setAttribute("tabindex", "0");
    }
    console.log("tabindex agregado a", previews.length, "imágenes");
  }

  function addFocusBlurListeners() {
    const previews = document.querySelectorAll(".preview");
    previews.forEach((img) => {
      img.addEventListener("focus", function () {
        console.log("focus:", img.alt, img.src);
        upDate(img);
      });
      img.addEventListener("blur", function () {
        console.log("blur: restaurando original");
        unDo();
      });
    });
    console.log("Listeners focus/blur agregados");
  }

  // Funciones requeridas (reutilizadas)
  window.upDate = function upDate(previewPic) {
    console.log("upDate disparado — alt:", previewPic.alt, "src:", previewPic.src);
    const box = getImageBox();
    box.style.backgroundImage = `url('${previewPic.src}')`;
    box.textContent = previewPic.alt;
  };

  window.unDo = function unDo() {
    console.log("unDo disparado — restaurando estado original");
    const box = getImageBox();
    box.style.backgroundImage = EMPTY_BG; 
    box.textContent = ORIGINAL_TEXT;      
  };
})();