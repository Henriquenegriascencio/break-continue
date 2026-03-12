let carros_estacionados = 0;
const limitemaximo = 4;
console.log("---Iniciando verificação de vagas---");
for (let vaga = 1; vaga <= 10; vaga++) {
    if (vaga === 4 || vaga === 7) {
        console.log(`vaga ${vaga}: [interditada]-Pulando...`)
        continue;
    }
    carros_estacionados++;
    console.log(`vaga ${vaga}: [livre] -> Carro Estacionado! (total: ${carros_estacionados})`);
    if(carros_estacionados=== limitemaximo){
      console.log("---Limite atingido! Fechar Portas---");
      break;}
}
console.log("Relatório final: Operação de entrada encerrada");