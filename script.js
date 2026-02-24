const optionImages = document.querySelectorAll('.option-img')
const contanier = document.querySelector('.contanier')
const resultText = document.querySelector('.result-text')
const computerResult = document.querySelector('.computer-result img')
const userResult = document.querySelector('.user-result img')



const computerSrcImg = ['./imagens/pedra.png', './imagens/papel.png' , './imagens/tesoura.png']

const winner = {

    RR: "Empate",
    RP: "Computador ganhou",
    RS: "Você ganhou",
    PP:"Empate",
    PR:"Você ganhou",
    PS:"Computador ganhou",
    SS:"Empate",
    SR:"Computador ganhou",
    SP:"Você ganhou"
   
}

function handleOptionClick(event){
const clickedImage =  event.currentTarget
const userIndex = Array.from(optionImages).indexOf(clickedImage)


contanier.classList.add('start')
resultText.textContent = '...'

 userResult.src = computerResult.src = computerSrcImg[0]

setTimeout(() =>{
        contanier.classList.remove('start')

        userResult.src = computerSrcImg[userIndex]

        const randomNumber = Math.floor(Math.random() * computerSrcImg.length)
        computerResult.src = computerSrcImg[randomNumber]

       const userValue = ['R', 'P', 'S'][userIndex]
        const computerValue = ['R', 'P', 'S'][randomNumber]
        const usercomputerResult = userValue + computerValue
        const finalResult = winner[usercomputerResult]
        

        console.log(finalResult)
       


        resultText.textContent = finalResult



} , 2000);

}


optionImages.forEach( img => {
    img.addEventListener('click' , handleOptionClick)
})