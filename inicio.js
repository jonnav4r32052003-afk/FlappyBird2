class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","Fondo.png");
    this.load.image("bird","Mike1.png");
    this.load.image("pipe","Puerta.png");
}


create(){

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height

let ancho = this.scale.width;
let alto = this.scale.height;

let fondo = this.add.image(ancho/2, alto/2, "fondo");
fondo.setDisplaySize(ancho, alto); //alto y ancho

this.add.text(ancho/2, alto*0.3, "El chiken \nvolador",{
    fontSize:"40px",
    fill:"#ffffff",
    align:"center"
}).setOrigin(0.5);
// ACTIVIDAD:

// Agrega un boton para iniciar el juego, al hacer click en el boton te tiene que llevar a la escena juego

this.add.text(90,300,"CLICK PARA JUGAR",{
    fontSize:"20px",
    fill:"#ffffff",
    backgroundColor:"#830202", //boton
    padding:{x:10,y:5}
});



this.input.once("pointerdown",()=>{
            this.scene.start("GameOver");
        });

        
    }
}