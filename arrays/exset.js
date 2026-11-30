const p = new Set(); //creation de set vide
//add 
p.add("ali");
p.add("sara");
p.add("lina");
p.add("ali");
p.add("omar");
p.add("sara");
//nbr du participant
console.log(p.size);
//demander un prenom et voir si inscrit
/*let b = prompt("Saisir votre prénom :");

if (b !== null) {
    console.log(p.has(prenomFormate)); 
} else {
    console.log("Saisie annulée.");
}*/

//delete omar if exist
console.log("omar existe ?", p.delete("omar"));

for (const nom of p){
    console.log("list : ", nom)
}

//ex2
//1:
const stock = new Map();
stock.set("stylo", 12);
stock.set("cahier", 8);
stock.set("gomme", 5);

//2:
stock.set("stylo", 15);

//3:
if (stock.get("cahier") >= 3) {
    stock.set("cahier", stock.get("cahier") - 3);
} else {
    console.log("Stock insuffisant pour vendre 3 cahiers.");
}
//4:
for (const [produit, quantite] of stock.entries()){
        console.log(produit, ":" , quantite)
    }
//5:
console.log(stock);

//6:
let total = 0;
for (let quantite of stock.values()){
    total+=quantite;
}
console.log("le total :", total);

//ex3:
const ateliers = new Map();
ateliers.set("js", new Set());
ateliers.set("python", new Set());
ateliers.set("reseaux", new Set());

//2:
ateliers.get("js").add("Ali");
ateliers.get("js").add("Sara");
ateliers.get("python").add("lina");
ateliers.get("reseaux").add("omar");

//3:
console.log(ateliers.get("js").size);
ateliers.get("js").add("Ali");
console.log(ateliers.get("js"));
console.log(ateliers.get("js").size);

//4:
let a = prompt("saisir un atelier");
let n = prompt("saisir votre nom");

if(ateliers.has(a)){
    ateliers.get(a).add(n);
    console.log("inscrit")
}else{
    console.log("introuvable")
}
//5
for(let [n,i] of ateliers){
    console.log(n + " : "+i.size + "inscrits");
}
//6
if(ateliers.get("js").has("sara")){
    ateliers.get("js").delete("sara");
    console.log("supprimer");
}
//7
let maxx = 0;
let nA;
for(let [n,i] of ateliers){
    if(i.size > maxx){
        maxi = i.size;
        nA=n;
    }
}
console.log(nA);