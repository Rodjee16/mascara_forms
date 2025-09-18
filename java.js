function jtelefone()
{
    let tel = document.getElementById("telefone").value
    if(tel[0]!= "(" ){
        if(tel[0] != undefined){
            document.getElementById("telefone").value = "("+ tel[0]
        }
    }
    if (tel[3]!= ")"){
        if (tel[3]!= undefined){
            document.getElementById("telefone").value =tel.slice(0,3)+ ")"+tel[3]
        }

    }
    if(tel[9]!= "-" ){
        if(tel[9] != undefined){
            document.getElementById("telefone").value = tel.slice(0,9)+"-"+ tel[9]
        }
    }
}
function jcpf() {
    let cpf = document.getElementById("cpf").value;

    cpf = cpf.slice(0, 14);

    if (cpf[3] != ".") {
        if (cpf[3] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 3) + "." + cpf[3];
        }
    }

    if (cpf[7] != ".") {
        if (cpf[7] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 7) + "." + cpf[7];
        }
    }

    if (cpf[11] != "-") {
        if (cpf[11] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 11) + "-" + cpf[11];
        }
    }

    console.log(cpf);
}

function jcnpj() {
    let cnpj = document.getElementById("cnpj").value;
    cnpj = cnpj.slice(0, 18); 

    if (cnpj[2] != ".") {
        if (cnpj[2] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 2) + "." + cnpj[2];
        }
    }

    if (cnpj[6] != ".") {
        if (cnpj[6] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 6) + "." + cnpj[6];
        }
    }

    if (cnpj[10] != "/") {
        if (cnpj[10] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 10) + "/" + cnpj[10];
        }
    }

    if (cnpj[15] != "-") {
        if (cnpj[15] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 15) + "-" + cnpj[15];
        }
    }
}

    
function jcep() {
    let cep = document.getElementById("cep").value;
    cep = cep.slice(0, 9); 
if (cep[2] != ".") {
        if (cep[2] != undefined) {
            document.getElementById("cep").value = cep.slice(0, 2) + "." + cep[2];
        }
    }

    
    if (cep[6] != "-") {
        if (cep[6] != undefined) {
            document.getElementById("cep").value = cep.slice(0, 6) + "-" + cep[6];
        }
    }
}

function jcodigo() {
    let codigo = document.getElementById("codigo").value;
    codigo = codigo.slice(0, 21); 

    if (codigo[2] != "_") {
        if (codigo[2] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 2) + "_" + codigo[2];
        }
    }


    if (codigo[5] != "/") {
        if (codigo[5] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 5) + "//" + codigo[5];
        }
    }

    if (codigo[10] != "-") {
        if (codigo[10] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 10) + "-" + codigo[10];
        }
    }

    if (codigo[14] != ".") {
        if (codigo[14] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 14) + "." + codigo[14];
        }
    }

    if (codigo[16] != ".") {
        if (codigo[16] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 16) + "." + codigo[16];
        }
    }
}
function enviado(){
    alert("Formulario enviado com sucesso!!")
}