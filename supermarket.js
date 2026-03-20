// Cria um array vazio chamado 'items' que armazenará os produtos adicionados
var items = [];

// Adiciona um ouvinte de evento de clique ao botão de 'submit'. 
// Quando o botão é clicado, a função anônima será executada
document.querySelector('button[type=submit]').addEventListener('click', ()=>{

    // Obtém o valor do campo de entrada do nome do produto
    var product_name = document.querySelector('input[name=name]');
    
    // Obtém o valor do campo de entrada do valor do produto
    var product_value = document.querySelector('input[name=value]');

    // Adiciona um novo objeto ao array 'items' com o nome e o valor do produto
    items.push({
        name: product_name.value,  // Nome do produto (valor do campo input)
        value: product_value.value // Valor do produto (valor do campo input)
    });

    // Obtém o contêiner da lista de produtos onde os produtos serão exibidos
    let products = document.querySelector('.products');

    let add = 0
    
    // Limpa o conteúdo atual da lista de produtos, preparando para adicionar novos
    products.innerHTML = "";

    // Itera sobre o array 'items' e adiciona um bloco de HTML para cada produto
    items.map(function(val) {
        // Adiciona o HTML de cada produto à lista de produtos
        add+=parseFloat(val.value);
        products.innerHTML+= `
        <div class="products-list">
            <h3>${val.name}</h3>  <!-- Exibe o nome do produto -->
            <h3 class="price"><span>R$ ${val.value}</span></h3>  <!-- Exibe o preço do produto -->
        </div>
        `;
    });

    // Limpa os campos de entrada de nome e valor para que o usuário possa adicionar outro produto
    add = add.toFixed(2);
    product_name.value = "";
    product_value.value = "";

    let elementAdd = document.querySelector('.total h1');
    elementAdd.innerHTML = 'Total: R$ '+add;
});

document.querySelector('.clean').addEventListener('click',()=>{
    items = [];
    document.querySelector('.products').innerHTML = '';
    document.querySelector('.total h1').innerHTML = 'Total: R$ 0';
});