function mostrar() {

  var nombre = document.getElementById("nombre").value;
  var fecha = document.getElementById("fecha").value;
  var sangre = document.getElementById("sangre").value;
  var altura = document.getElementById("altura").value;
  var peso = document.getElementById("peso").value;
  var genero = document.getElementById("genero").value;

  var nacimiento = new Date(fecha);
  var hoy = new Date();

  var edad = hoy.getFullYear() - nacimiento.getFullYear();

  if (
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() == nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())
  ) {
    edad--;
  }

  var alturaCm = altura * 2.54;
  var pesoLb = peso * 2.2;

  var icono;
  if (genero == "f") {
    icono = "👩🏻🌸";
  } else {
    icono = "🧑🏻🧢";
  }

  document.getElementById("resultado").innerHTML =
    icono + "<br><br>" +
    "Nombre: " + nombre + "<br>" +
    "Fecha de nacimiento: " + fecha + "<br>" +
    "Edad: " + edad + " años<br>" +
    "Tipo de sangre: " + sangre + "<br>" +
    "Altura: " + alturaCm.toFixed(2) + " cm<br>" +
    "Peso: " + pesoLb.toFixed(2) + " lb";
}