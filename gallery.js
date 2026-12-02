function upDate(previewPic) {
  console.log("El evento upDate se disparó");
  console.log("Alt: " + previewPic.alt);
  console.log("Src: " + previewPic.src);

  var imagen = document.getElementById("image");
  imagen.innerHTML = previewPic.alt;
  imagen.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("El evento unDo se disparó");

  var imagen = document.getElementById("image");
  imagen.style.backgroundImage = "url('')";
  imagen.innerHTML = "Pase el ratón por encima de una imagen para mostrarla aquí";
}
