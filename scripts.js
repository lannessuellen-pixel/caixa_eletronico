//Definir classe contaBancaria
class contaBancaria {
    //Propriedades
    #saldo;
    constructor() {
        this.#saldo = 0;
    }

    //Métodos
    depositar(valor) {
        this.#saldo += valor;
    }

    sacar(valor) {
        this.#saldo -= valor;
    }

    temSaldoParaSacar(valor) {
        return valor <= this.#saldo;
    }

    get saldo() {
        return this.#saldo;
    }
}

//Propriedade caixa eletrônico
class CaixaEletronico {
    constructor(conta) {
        this.conta = conta;
    }

    depositar() {
        //Pegar o valor do depósito
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value);
        //Fazer o depósito na conta
        this.conta.depositar(valorDeposito);
        //Exibir o saldo atualizado
        this.mostrarSaldo(this.conta.saldo);

    }

    sacar() {
        //Pegar o valor do saquei
        const valorSaque = parseFloat(document.getElementById("valorSaque").value);
        //Fazer o saque da conta
        if (this.conta.temSaldoParaSacar(valorSaque)) {
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
        } else {
            //Mostrar saldo    
            this.mostrarSaldo("insuficiente");
        }

    }
    mostrarSaldo(saldo) {
        document.getElementById("saldo").textContent = `Saldo: R$ ${saldo}`;
        document.getElementById("valorDeposito").value = '';
        document.getElementById('valorSaque').value = '';
    }
}

//Criar instâncias
const conta = new contaBancaria();
const CaixaEletronico = new CaixaEletronico(conta);