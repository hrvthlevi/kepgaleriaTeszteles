describe("kepgaleria", () => {
  it("passes", () => {
    cy.visit("https://nao529.github.io/kepgaleria/");
  });

  it("kepekMegjelenitese", function () {
    cy.visit("https://nao529.github.io/kepgaleria/");

    cy.get(".kiskepek").find(".kiskep").should("have.length", 8);
    cy.get("div.nagykep img").should("have.length", 1);
    cy.get("div.nagykep img").should(
      "have.attr",
      "src",
      "kepek/kawasaki_ninja_zx6r.jpg",
    );
    const KEPLISTA = [
      {
        kep: "kepek/kawasaki_ninja_zx6r.jpg",
        modell: "Kawasaki Ninja ZX-6R",
      },
      {
        kep: "kepek/kawasaki_ninja_h2.jpg",
        modell: "Kawasaki Ninja H2",
      },
      {
        kep: "kepek/yamaha_mt07.jpg",
        modell: "Yamaha MT-07",
      },
      {
        kep: "kepek/indian_scout_bobber.jpg",
        modell: "Indian Scout Bobber",
      },
      {
        kep: "kepek/ducati_monster_1200s.jpg",
        modell: "Ducati Monster 1200S",
      },
      {
        kep: "kepek/honda_cbr_650r.jpg",
        modell: "Honda CBR 650R",
      },
      {
        kep: "kepek/honda_cb500fa.jpg",
        modell: "Honda CB500F",
      },
      {
        kep: "kepek/honda_gsxr750.jpg",
        modell: "Honda GSX-R750",
      },
    ];
    cy.get("div.kiskep img").each((img, index) => {
      expect(img).to.have.attr("src", KEPLISTA[index].kep);
    });
  });

  it("kattintasKisKepekre", function () {
    cy.visit("https://nao529.github.io/kepgaleria/");
    cy.get("div.kiskep img").each((img, index) => {
      cy.get("div.kiskep img")
        .eq(index)
        .invoke("attr", "src")
        .then((src) => {
          cy.get("div.kiskep img").eq(index).click();
          cy.get("div.nagykep img").should("have.attr", "src", src);
        });
    });
  });

  /*  it("jobbraLeptetes", function () {
    const KEPLISTA = [
      {
        kep: "kepek/kawasaki_ninja_zx6r.jpg",
        modell: "Kawasaki Ninja ZX-6R",
      },
      {
        kep: "kepek/kawasaki_ninja_h2.jpg",
        modell: "Kawasaki Ninja H2",
      },
      {
        kep: "kepek/yamaha_mt07.jpg",
        modell: "Yamaha MT-07",
      },
      {
        kep: "kepek/indian_scout_bobber.jpg",
        modell: "Indian Scout Bobber",
      },
      {
        kep: "kepek/ducati_monster_1200s.jpg",
        modell: "Ducati Monster 1200S",
      },
      {
        kep: "kepek/honda_cbr_650r.jpg",
        modell: "Honda CBR 650R",
      },
      {
        kep: "kepek/honda_cb500fa.jpg",
        modell: "Honda CB500F",
      },
      {
        kep: "kepek/honda_gsxr750.jpg",
        modell: "Honda GSX-R750",
      },
    ];
    cy.visit("https://nao529.github.io/kepgaleria/");
    cy.get(".jobb").should("be.visible").click();
    cy.get("div.nagykep img").should("have.attr", "src", KEPLISTA[1].kep);
  }); */

  it("jobbraLeptetes", function () {
    cy.visit("https://nao529.github.io/kepgaleria/");
    cy.get("div.kiskep img")
      .eq(1)
      .invoke("attr", "src")
      .then((kovetkezoSrc) => {
        /* cy.get(".jobb").click(); */
        cy.get(".jobb").should("be.visible").click();
        cy.get("div.nagykep img").should("have.attr", "src", kovetkezoSrc);
      });
  });
});
