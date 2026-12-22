let konum = 130;
    function sagGit() {
      if (!oyunDuruk) {
        if (konum < 250) {
          konum += 20;
          document.getElementById("araba").style.left = konum + "px";
        }}}

    function sagBasla() {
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
          document.getElementById("araba").style.left = konum + "px";
        }}}

    function solBasla() {
      solGit();
      clearInterval(solInterval);
      solInterval = setInterval(solGit, 100);
    }

    function solDur() {
      clearInterval(solInterval);
    }
    
    let dusmanTop = 0;
    let dusmanLeft = 130;
    let dusman2Top = -250;
    let dusman2Left = 230;
    let skor = 0;
    let rekor = 0;
    let hiz = 5;
    let cizgiKonum = 0;
    let oyunDuruk = false;
    let sagInterval = null;
    let solInterval = null;
    
    function asagiIn() {
      dusmanTop += hiz;
      if (dusmanTop > 500) {
        dusmanTop = 0;
        dusmanLeft = Math.floor(Math.random() * 250);
        document.getElementById("dusman").style.left = dusmanLeft + "px";
        skor++;
        hiz += 0.25;
        document.getElementById("skor").textContent = skor;
      }
      
      document.getElementById("dusman").style.top = dusmanTop + "px";
      
      carpismaKontrol();
    }

    function asagiIn2() {
      dusman2Top += hiz;
      if (dusman2Top > 500) {
        dusman2Top = 0;
        dusman2Left = Math.floor(Math.random() * 250);
        document.getElementById("dusman2").style.left = dusman2Left + "px";
        skor++;
        hiz += 0.25;
        document.getElementById("skor").textContent = skor;
      }
      document.getElementById("dusman2").style.top = dusman2Top + "px";

      carpismaKontrol();
    }
    
    function cizgiHareket() {
      cizgiKonum += hiz;
      document.getElementById("cizgi").style.backgroundPositionY = cizgiKonum + "px";
    }
    
    function carpismaKontrol() {
      let maviCarpti = 
        konum < dusmanLeft + 40 &&
        konum + 40 > dusmanLeft &&
        400 < dusmanTop + 70 &&
        470 > dusmanTop;
      let yesilCarpti = 
        konum < dusman2Left + 40 &&
        konum + 40 > dusman2Left &&
        400 < dusman2Top + 70 &&
        470 > dusman2Top;
      if (maviCarpti || yesilCarpti) {
        clearInterval(dusmanDongu);
        clearInterval(dusman2Dongu);
        clearInterval(cizgiDongu);

        oyunDuruk = true;

        if (skor > rekor) {
          rekor = skor;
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
      dusmanTop = 0;
      dusman2Top = -250;
      skor = 0;
      hiz = 5;
      cizgiKonum = 0;
      dusmanLeft = 130;
      dusman2Left = 230;
      oyunDuruk = false;

      document.getElementById("dusman").style.left = 130 + "px";
      document.getElementById("dusman2").style.left = 230 + "px";
      document.getElementById("skor").textContent = skor;
      document.getElementById("araba").style.left = 130 + "px";

      dusmanDongu = setInterval(asagiIn, 30);
      dusman2Dongu = setInterval(asagiIn2, 30);
      cizgiDongu = setInterval(cizgiHareket, 30);
    }
    
    let dusmanDongu = setInterval(asagiIn, 30);
    let dusman2Dongu = setInterval(asagiIn2, 30);
    let cizgiDongu = setInterval(cizgiHareket, 30);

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
