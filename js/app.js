function comprar(){
    let tipoDeIngresso = document.getElementById('tipo-ingresso').value;

    let quantidade = parseInt(document.getElementById('qtd').value);

    if(isNaN(quantidade) || quantidade <= 0){
        alert('Quantidade indisponivel para compra, por favor, selecione um numero valido');
        return;
    }

    if(tipoDeIngresso == 'pista'){
        comprarTipoDeIngresso('pista', quantidade);

    } else if(tipoDeIngresso === 'superior'){
        comprarTipoDeIngresso('superior', quantidade)
    
    } else {
        comprarTipoDeIngresso('inferior', quantidade);
    }
}

function comprarTipoDeIngresso(tipo, qtdeSolicitada){
    let assento = document.getElementById(`qtd-${tipo}`);
    let ingressosDisponiveis = parseInt(assento.textContent);

    if(qtdeSolicitada > ingressosDisponiveis){
        alert('Quantidade indisponivel para compra, por favor, selecione um numero valido');
        return;

    } else {
        ingressosDisponiveis -= qtdeSolicitada;
        assento.textContent = ingressosDisponiveis;
        alert('Compra feita com sucesso');
    }
}