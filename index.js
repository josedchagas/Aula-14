import { v4 as gerarId } from 'uuid';

console.log("--- INICIANDO FUNIL DE TELEMETRIA ---");

// 1. O GERADOR DE CAOS (Fornecido pelo Professor)
const nomesRobos = ['Lucas', 'Gustavo', 'Antônio', 'Ian', 'Eduardo'];
const pacotesBrutos = [];

// Simulando 50.000 requisições chegando misturadas
for (let i = 0; i < 50000; i++) {
    const roboAleatorio = nomesRobos[Math.floor(Math.random() * nomesRobos.length)];
    // Gera temperaturas entre -100 e 200 (algumas irreais) e 5% de chance de ser null
    const tempAleatoria = Math.random() > 0.05 ? Math.floor(Math.random() * 300) - 100 : null; 
    
    pacotesBrutos.push({
        robo: roboAleatorio,
        temperatura: tempAleatoria,
        timestamp_chegada: Date.now() // Muitos terão o mesmo timestamp!
    });
}

//Filtrar os pacotes com temperatulas não nulas ou com falores irreais (temperatura < -50 ou > 150)
//Adicionar uma propriedade id_rastreio em cada pacote 
//Agrupar os pacotes por Robô, e calcular a média da temperatura dos pacotes de cada um. 


const filtrados = pacotesBrutos.filter(
    function(pacote){
    if(pacote.temperatura == null || pacote.temperatura < -50 || pacote.temperatura > 150){
        return false
    }
        return true
    }
)

filtrados.forEach((robo)=>{console.log(robo)})