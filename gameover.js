class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }

create(data){

let ancho = this.scale.width;
let alto = this.scale.height;

let fondo = this.add.image(ancho/2, alto/2, "fondo");
fondo.setDisplaySize(ancho, alto);

this.add.text(ancho / 2, alto * 0.35,"GAME OVER",{
    fontSize:"40px",
    fill:"#ff0000"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.50,"Puntos: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#ffffff"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.65,"TOCA PARA REINTENTAR",{
    fontSize:"20px",
    fill:"#ffffff",
    //se agrega el boton 
    backgroundColor:"#830202",
    padding:{x:10,y:5}
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Inicio");
        });
    }
}