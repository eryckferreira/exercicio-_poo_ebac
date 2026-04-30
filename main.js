
class Animal {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  emitirSom() {
    console.log(`${this.nome} está emitindo um som...`);
  }
}

// herdeira um
class Cachorro extends Animal {
  emitirSom() {
    console.log(`${this.nome} está latindo: Au Au!`);
  }
}

// herdeira dois
class Gato extends Animal {
  emitirSom() {
    console.log(`${this.nome} está miando: Miau!`);
  }
}

// instâncias
const cachorro1 = new Cachorro("Rex", 5);
const gato1 = new Gato("Mimi", 3);
const cachorro2 = new Cachorro("Bob", 2);

// Teste
cachorro1.emitirSom(); // Rex está latindo: Au Au!
gato1.emitirSom();     // Mimi está miando: Miau!
cachorro2.emitirSom(); // Bob está latindo: Au Au!
