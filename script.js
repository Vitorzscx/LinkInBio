
let mudarButton = document.querySelectorAll("a.button");

    mudarButton.forEach(function(botao){

    botao.addEventListener("mouseenter", function(){
    botao.style.backgroundImage = "linear-gradient(190deg, #616161, #787878)";
});

    botao.addEventListener("mouseout", function(){
    botao.style.backgroundImage = "none";
    botao.style.backgroundColor = "#011142";

});

    });

