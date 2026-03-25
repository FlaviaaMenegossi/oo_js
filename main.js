/**
 * 1. CLASSE DE ABSTRAÇÃO: Veiculo
 * Define a estrutura comum para qualquer veículo da frota.
 */
class Veiculo {
    #quilometragem; // Encapsulamento: atributo privado

    constructor(marca, modelo, placa, kmInicial = 0) {
        // Simulação de classe abstrata: impede instanciar Veiculo diretamente
        if (this.constructor === Veiculo) {
            throw new Error("A classe Veiculo é abstrata e não pode ser instanciada.");
        }
        this.marca = marca;
        this.modelo = modelo;
        this.placa = placa;
        this.#quilometragem = kmInicial;
    }

    // Método herdado por todos: registra deslocamento
    registrarViagem(distancia) {
        if (distancia > 0) {
            this.#quilometragem += distancia;
            console.log(`${this.modelo} (${this.placa}) percorreu ${distancia}km.`);
        }
    }

    // Getter para acessar o valor privado de forma segura
    get quilometragem() {
        return this.#quilometragem;
    }

    // Método que será sobrescrito (Polimorfismo)
    exibirDetalhes() {
        return `Veículo: ${this.marca} ${this.modelo} | Placa: ${this.placa} | KM: ${this.#quilometragem}`;
    }
}

/**
 * 2. CLASSES HERDEIRAS
 */

// Herdeira 1: Caminhão (focada em carga)
class Caminhao extends Veiculo {
    constructor(marca, modelo, placa, capacidadeCarga, kmInicial) {
        super(marca, modelo, placa, kmInicial);
        this.capacidadeCarga = capacidadeCarga; // Atributo específico do caminhão
    }

    // Sobrescrita (Polimorfismo): Adiciona a capacidade de carga à descrição
    exibirDetalhes() {
        return `${super.exibirDetalhes()} | Carga: ${this.capacidadeCarga}t`;
    }
}

// Herdeira 2: Carro de Passageiro (focada em assentos)
class CarroDePassageiro extends Veiculo {
    constructor(marca, modelo, placa, numAssentos, kmInicial) {
        super(marca, modelo, placa, kmInicial);
        this.numAssentos = numAssentos; // Atributo específico do carro
    }

    // Sobrescrita (Polimorfismo): Adiciona o número de assentos à descrição
    exibirDetalhes() {
        return `${super.exibirDetalhes()} | Assentos: ${this.numAssentos}`;
    }
}

/**
 * 3. INSTÂNCIAS DE OBJETOS
 */
const caminhaoLogistica = new Caminhao("Volvo", "FH 540", "ABC-1234", 40, 50000);
const carroDiretoria = new CarroDePassageiro("Toyota", "Corolla", "XYZ-9876", 5, 1200);
const carroManutencao = new CarroDePassageiro("Fiat", "Uno", "MNT-5544", 2, 85000);

// Execução de exemplo:
console.log(caminhaoLogistica.exibirDetalhes());
caminhaoLogistica.registrarViagem(450);
console.log(`KM Atual: ${caminhaoLogistica.quilometragem}km`);
