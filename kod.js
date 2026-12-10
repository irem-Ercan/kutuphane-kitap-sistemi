 const kitaplar = ["JS 101", "Python Başlangıç", "React Rehberi", "Node.js", "HTML & CSS"];

// 1)Görev bir
const ul= document.getElementById("kitapList");
kitaplar.forEach(kitap=> {
    ul.innerHTML +="<li>"+kitap+"</li>";
});


// 2) Görev iki
const jsOlanlar = kitaplar.filter(kitap => kitap.startsWith("JS"));
document.getElementById("jsKitaplar").textContent = jsOlanlar;


// 3) Görev üç
const buyukler = kitaplar.map(kitap => kitap.toUpperCase());
document.getElementById("buyukHarf").textContent = buyukler;

// 4)Görev dört
let sayac = 0;
for (let i = 0; i < kitaplar.length; i++) {
  sayac++;
}
document.getElementById("kitapSayisi").textContent = sayac;

// 5)Görev beş
let uzunMetin = "";
for (let i = 0; i < kitaplar.length; i++) {
if (kitaplar[i].length < 4) continue; uzunMetin += kitaplar[i] + " ";}
document.getElementById("uzunKitaplar").textContent = uzunMetin;

// 6)Görev altı
const pythonBul = kitaplar.find(kitap => kitap.includes("Python"));
document.getElementById("pythonKitap").textContent = pythonBul;
