function gerarticket(){
    const nomeRaw = document.getElementById("input-nome").value;
    const nomeLimpo = nomeRaw.toUpperCase().trim();

    //instanciando a data classe Date na variavel dataAtual se tornando o objeto dataAtual
    const dataAtual = new Date();
    const dataPrazo = new Date();
 
    //Validção de string
    if (nomeLimpo.length < 3) {
        alert("Erro: o nome deve ter pelo menos 3 caracteres.");
        return;
    }

    //Formatação
    const nomedividido = nomeLimpo.split(" ");
    const primeironome = nomedividido[0];
    const ultimonome = nomedividido[nomedividido.length - 1];
    const nomeformatado = primeironome + " " + ultimonome;
    
    if (nomedividido.length === 1) {
        alert("nome invalido, informe nome e sobrenome.");
        return;
    } 

    //Data dinamica
    const selecturgencia = document.getElementById("urgencia").value;

    if (selecturgencia === "alta"){
        dataPrazo.setDate(dataAtual.getDate() + 2);
    } else if (selecturgencia === "media"){
        dataPrazo.setDate(dataAtual.getDate() + 7);

    } else if (selecturgencia === "baixa"){
        dataPrazo.setDate(dataAtual.getDate() + 10);
    }


    document.getElementById("out-nome").innerText = nomeformatado;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById("ticket-resultado").style.display = "block"


}