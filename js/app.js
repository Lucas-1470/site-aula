// Capturar o elemento HTML identificado pelo ID saudacao
const variavelSaudacao = document.getElementById("saudacao")
// Obter a hora atual
const hora = new Date().getHours()

if (hora < 12){
    variavelSaudacao.textContent = "Bom dia! Que tal um espresso para começar?"
} else if (hora < 18){
    variavelSaudacao.textContent = "Boa tarde! Hora do cafezinho com bolo?"
} else{
    variavelSaudacao.textContent = "Boa noite! Um descafeinado para relaxar?"
}