
/*const habitación = {
 library:[],

 book(mybook){
this.library = [mybook]
}
}

const libro1 =  habitación.book("joder")
const libro2 =  habitación.book("cholo")

console.log(libro1)
console.log(libro2)

function addBookToLibrary(){

}*/
const tdp = document.querySelector("#tdp")


const input = document.querySelector("#entradaDePrueba")  
const boton1 = document.querySelector(".boton")
function guardarInput(){
let saveInput = input.value 
let separation = saveInput.split(",") 
let libroNuevo = agregarUnLibro(separation[0],separation[1],separation[2])
creationTr(libroNuevo)

}

boton1.addEventListener("click", guardarInput)



let armario 
 
const myLibrary = [];

function Book(name,author,pag) {
this.name = name,
this.author = author,
this.pag = pag,
this.id = crypto.randomUUID()
};



function agregarUnLibro(name,author,pag){
armario = new Book(name,author,pag)    
  myLibrary.push(armario)
  return armario
  }



agregarUnLibro("En busca del tiempo perdido", "Marcel Proust","3000")
agregarUnLibro("Cien años de soledad", "Gabriel Garcia","500")
agregarUnLibro("La odisea de Homero", "Homero","300")

console.log(myLibrary[2])


const prueba2 = document.querySelector(".prueba2")  
let fila1 = document.querySelectorAll(".fila1")  



let cell = document.createElement("fila1")
cell.textContent = "me pica el culini"

let anidar

let firstLap = 0
let secondLap = 0
let i 

/*myLibrary.length*/
function organizadorDeTabla(fila){
for (let a = firstLap; a < myLibrary.length; a++) {

for ( i = secondLap; i < secondLap+4; i++){  
 
switch (i){  
case secondLap:
  fila[i].textContent = myLibrary[a].name
  break;
case secondLap+1:
  fila[i].textContent = myLibrary[a].author
  break;
case secondLap+2:
  fila[i].textContent = myLibrary[a].pag
  break; 
case secondLap+3:
  fila[i].textContent = myLibrary[a].id   
}
} 
secondLap = i 
} 
}
organizadorDeTabla(fila1)


console.log(firstLap)



function creationTr(libro){
let row1 = document.createElement("tr")
tdp.appendChild(row1)
for (let i = 0;i < 4;i++){
let data = document.createElement("td")
row1.appendChild(data)
switch (i){  
case 0: 
  data.textContent = libro.name
  break;
case 1:
  data.textContent = libro.author
  break;
case 2:
  data.textContent = libro.pag
  break; 
case 3:
  data.textContent = libro.id   
}

}
}



const mdp = document.querySelector("#mdp")  


anidar = document.createElement("h1")
anidar.textContent = "mi pichulaaaaaaaa"
mdp.appendChild(anidar)



let prueba = document.querySelector(".prueba")
prueba.textContent = "me duele el pitulin"






/* INPUT, necesito agregar un input que reciba 3 datos distintos en donde los 2 primeros se tome como texto 
y el ultimo (pag) se tome como numero, ademas el numero no debe de ser negativo. Una vez hecho esto o se puede hacer antes, es
hacer que el input tenga un boton que confirme esos datos y que aparezca en la pagina*/ 




/*
let almacen = {}
let bookNumber = libro0

almacen[bookNumber]= {
id : crypto.randomUUID(),   

}
console.log(almacen[bookNumber].id)


function mover(){
return biblioteca.push(almacen[bookNumber])   
}
mover()

function obtenerID(){
armario = biblioteca.find(libro => libro.id === almacen[bookNumber])
}
obtenerID()
 */
 



/*

function CreateBook(name,autor){
this.name = name
this.autor = autor

this.addBookToLibrary = function(){
 libro = {
name : this.name, 
autor : this.autor,
}
}
}
console.log(CreateBook.addBookToLibrary())

function addBookToLibrary(name,libro,autor) {
this.name = name,
this.libro = libro,
this.autor = autor  
}
*/

