const precoBase = 200;
const desconto = 0.1;
const frete = 23;

const valorDesconto = precoBase * desconto;
const precoFinal = precoBase - valorDesconto;

document.getElementById('preco-final').innerText = precoFinal;

const Precofrete = precoFinal + frete;


document.getElementById('frete').innerText = Precofrete;