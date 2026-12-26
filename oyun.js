let konum = 130;

let skor = 0;
let rekor = Number(localStorage.getItem("rekor"));
document.getElementById("rekor").textContent = rekor;

let hiz = 5;

let cizgiKonum = 0;

let oyunDuruk = false;

let sagInterval = null;
let solInterval = null;

let dusmanDongu = setInterval(function() { dusmanIn(mavi, "dusman"); }, 30);
let dusman2Dongu = setInterval(function() { dusmanIn(yesil, "dusman2"); }, 30);

let cizgiDongu = setInterval(cizgiHareket, 30);

let mavi = { left: 130, top: 0, };
let yesil = { left: 230, top: -250};



function sagGit() {
  if (!oyunDuruk) {
    if (konum < 250) {
      konum += 20;
      leftYaz("araba", konum);
    }}}

function sagBasla() {
  solDur();
  sagGit();
  clearInterval(sagInterval);
  sagInterval = setInterval(sagGit, 100);
}

function sagDur() {
  clearInterval(sagInterval);
}

function solGit() {
  if (!oyunDuruk) {
    if (konum > 10) {
      konum -= 20;
      leftYaz("araba", konum);
    }}}

function solBasla() {
  sagDur();
  solGit();
  clearInterval(solInterval);
  solInterval = setInterval(solGit, 100);
}

function solDur() {
  clearInterval(solInterval);
}

function topYaz(id, deger) {
  document.getElementById(id).style.top = deger + "px";
}

function leftYaz(id, deger) {
  document.getElementById(id).style.left = deger + "px";
}

function puanVer() {
  skor++;
  
  if (hiz < 15) {
    hiz += 0.25;
  }
  
  document.getElementById("skor").textContent = skor;
}

function dusmanIn(d, id) {
  d.top += hiz;
  
  if (d.top > 500) {
    d.top = -70;
    d.left = Math.floor(Math.random() * 250);
    
    leftYaz(id, d.left);

    puanVer();
  }
      
  topYaz(id, d.top);

  carpismaKontrol();
}
    
function cizgiHareket() {
  cizgiKonum += hiz;
  
  document.getElementById("cizgi").style.backgroundPositionY = cizgiKonum + "px";
}

function carptiMi (d) {
  return konum < d.left + 40 &&
    konum + 40 > d.left &&
    400 < d.top + 70 &&
    470 > d.top;
}
    
function carpismaKontrol() {
  let maviCarpti = carptiMi(mavi);
  
  let yesilCarpti = carptiMi(yesil);
  
  if (maviCarpti || yesilCarpti) {
    clearInterval(dusmanDongu);
    clearInterval(dusman2Dongu);
    clearInterval(cizgiDongu);
    
    oyunDuruk = true;

    if (skor > rekor) {
      rekor = skor;
      localStorage.setItem("rekor", rekor);
      
      document.getElementById("rekor").textContent = skor;
    }

    document.getElementById("oyunBitti").style.display = "block";
  }}

function yenidenBaslat() {
  document.getElementById("oyunBitti").style.display = "none";
  clearInterval(dusmanDongu);
  clearInterval(dusman2Dongu);
  clearInterval(cizgiDongu);

  konum = 130;
  mavi.top = 0;
  yesil.top = -250;
  mavi.left = 130;
  yesil.left = 230;
  skor = 0;
  hiz = 5;
  cizgiKonum = 0;
  oyunDuruk = false;
  
  leftYaz("dusman", mavi.left);
  leftYaz("dusman2", yesil.left);
  leftYaz("araba", konum);
  
  document.getElementById("skor").textContent = skor;
  
  dusmanDongu = setInterval(function() { dusmanIn(mavi, "dusman"); }, 30);
  dusman2Dongu = setInterval(function() {dusmanIn(yesil, "dusman2"); }, 30);
  
  cizgiDongu = setInterval(cizgiHareket, 30);
}

document.addEventListener("keydown", function(olay) {
  if (olay.repeat) { return; }
  
  if (olay.key === "ArrowRight") {
    sagBasla();
  } else if (olay.key === "ArrowLeft") {
    solBasla();
  }
});

document.addEventListener("keyup", function(olay) {
  if (olay.key === "ArrowRight") {
    sagDur();
  } else if (olay.key === "ArrowLeft") {
    solDur();
  }
});