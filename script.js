// Exercício 1
function exercicio1() {
  let nomes = [];
  for (let i = 0; i < 5; i++) {
    nomes.push(prompt(`Digite o ${i + 1}º nome:`));
  }
  alert("Nomes digitados: " + nomes.join(", "));
}

// Exercício 2
function exercicio2() {
  let numeros = [];
  let soma = 0;
  for (let i = 0; i < 5; i++) {
    let num = Number(prompt(`Digite o ${i + 1}º número:`));
    numeros.push(num);
    soma += num;
  }
  alert("Soma total: " + soma);
}

// Exercício 3
function exercicio3() {
  let numeros = [];
  for (let i = 0; i < 5; i++) {
    numeros.push(Number(prompt(`Digite o ${i + 1}º número:`)));
  }
  alert("Maior número: " + Math.max(...numeros));
}

// Exercício 4
function exercicio4() {
  let numeros = [];
  for (let i = 0; i < 6; i++) {
    numeros.push(Number(prompt(`Digite o ${i + 1}º número:`)));
  }
  let pares = numeros.filter(num => num % 2 === 0);
  alert("Números pares: " + pares.join(", "));
}

// Exercício 5
function exercicio5() {
  let numeros = [];
  for (let i = 0; i < 8; i++) {
    numeros.push(Number(prompt(`Digite o ${i + 1}º número:`)));
  }
  let maioresQue10 = numeros.filter(num => num > 10);
  alert(`Quantidade de números maiores que 10: ${maioresQue10.length}`);
}

// Exercício 6
function exercicio6() {
  let notas = [];
  let soma = 0;
  for (let i = 0; i < 4; i++) {
    let nota = Number(prompt(`Digite a ${i + 1}ª nota:`));
    notas.push(nota);
    soma += nota;
  }
  let media = soma / notas.length;
  alert(`Média final: ${media.toFixed(2)}`);
}

// Exercício 7
function exercicio7() {
  let nomes = [];
  for (let i = 0; i < 5; i++) {
    nomes.push(prompt(`Digite o ${i + 1}º nome:`));
  }
  let busca = prompt("Digite um nome para procurar:");
  if (nomes.includes(busca)) {
    alert(`${busca} está na lista!`);
  } else {
    alert(`${busca} não foi encontrado.`);
  }
}

// Exercício 8
function exercicio8() {
  let numeros = [];
  for (let i = 0; i < 5; i++) {
    numeros.push(Number(prompt(`Digite o ${i + 1}º número:`)));
  }
  alert("Ordem inversa: " + numeros.reverse().join(", "));
}

// Exercício 9
function exercicio9() {
  let nomes = [];
  for (let i = 0; i < 5; i++) {
    nomes.push(prompt(`Digite o ${i + 1}º nome:`));
  }
  alert("Nomes com push(): " + nomes.join(", "));
}

// Exercício 10
function exercicio10() {
  let numeros = [];
  for (let i = 0; i < 5; i++) {
    numeros.unshift(Number(prompt(`Digite o ${i + 1}º número:`)));
  }
  alert("Array final com unshift(): " + numeros.join(", "));
}

// Exercício 11
function exercicio11() {
  let nomes = ["Ana", "Bruno", "Carlos", "Daniela"];
  alert("Array original: " + nomes.join(", "));
  nomes.pop();
  alert("Após remover o último: " + nomes.join(", "));
}

// Exercício 12
function exercicio12() {
  let frutas = ["Maçã", "Banana", "Pera", "Uva", "Manga"];
  alert("Array original: " + frutas.join(", "));
  frutas.shift();
  alert("Após remover a primeira fruta: " + frutas.join(", "));
}

// Exercício 13
function exercicio13() {
  let nomes = [];

  for (let i = 0; i < 3; i++) {
    nomes.push(prompt(`Digite o nome ${i + 1} (push):`));
  }

  for (let i = 0; i < 3; i++) {
    nomes.unshift(prompt(`Digite o nome ${i + 1} (unshift):`));
  }

  nomes.shift();
  nomes.pop();

  alert("Array final: " + nomes.join(", "));
}
