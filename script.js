let valorAtual = "";
let valorAnterior = "";
let operadorAtual = null;

const current = document.getElementById("current");
const previous = document.getElementById("previous");


function atualizarTela() {

  current.textContent = valorAtual || "0";

  if (valorAnterior && operadorAtual) {

    let simbolo = operadorAtual;

    if (operadorAtual === "*") simbolo = "×";
    if (operadorAtual === "/") simbolo = "÷";
    if (operadorAtual === "-") simbolo = "−";

    previous.textContent = valorAnterior + " " + simbolo;

  } else {

    previous.textContent = "";

  }
}


function numero(valor) {

  if (valor === "." && valorAtual.includes(".")) {
    return;
  }

  if (valorAtual === "0" && valor !== ".") {
    valorAtual = "";
  }

  valorAtual += valor;

  atualizarTela();
}


function operador(op) {

  if (valorAtual === "" && valorAnterior === "") {
    return;
  }

  if (valorAtual !== "") {

    if (valorAnterior !== "" && operadorAtual) {
      calcular();
    }

    valorAnterior = valorAtual;
    valorAtual = "";

  }

  operadorAtual = op;

  atualizarTela();
}


function calcular() {

  if (
    valorAnterior === "" ||
    valorAtual === "" ||
    operadorAtual === null
  ) {
    return;
  }

  const numero1 = parseFloat(valorAnterior);
  const numero2 = parseFloat(valorAtual);

  let resultado;


  switch (operadorAtual) {

    case "+":
      resultado = numero1 + numero2;
      break;

    case "-":
      resultado = numero1 - numero2;
      break;

    case "*":
      resultado = numero1 * numero2;
      break;

    case "/":

      if (numero2 === 0) {
        valorAtual = "Erro";
        valorAnterior = "";
        operadorAtual = null;

        atualizarTela();

        return;
      }

      resultado = numero1 / numero2;
      break;

  }


  // Evita números enormes de casas decimais
  resultado = Number(resultado.toFixed(10));

  valorAtual = resultado.toString();

  valorAnterior = "";

  operadorAtual = null;

  atualizarTela();
}


function limpar() {

  valorAtual = "";
  valorAnterior = "";
  operadorAtual = null;

  atualizarTela();
}


function apagar() {

  valorAtual = valorAtual.slice(0, -1);

  atualizarTela();
}


function porcentagem() {

  if (valorAtual === "") {
    return;
  }

  valorAtual = (
    parseFloat(valorAtual) / 100
  ).toString();

  atualizarTela();
}


document.addEventListener("keydown", (evento) => {

  const tecla = evento.key;


  // Números
  if (
    (tecla >= "0" && tecla <= "9") ||
    tecla === "."
  ) {

    numero(tecla);

  }


  // Operadores
  if (
    tecla === "+" ||
    tecla === "-" ||
    tecla === "*" ||
    tecla === "/"
  ) {

    operador(tecla);

  }


  // Enter ou =
  if (
    tecla === "Enter" ||
    tecla === "="
  ) {

    calcular();

  }


  // Backspace
  if (tecla === "Backspace") {

    apagar();

  }


  // Escape
  if (tecla === "Escape") {

    limpar();

  }


  // Porcentagem
  if (tecla === "%") {

    porcentagem();

  }

});