
var szemely = {
    nev: "István",
    kor: 25
}

var tmp = JSON.stringify(szemely)
console.log(tmp)

var visszaAlakitva = JSON.parse(tmp)
console.log(visszaAlakitva)