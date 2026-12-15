import { describe, expect, it } from "vitest";
import {
  applyAction,
  applyElapsed,
  buyRemedy,
  finishShopTutorial,
  newSave,
  useRemedy,
} from "../lib/popop-engine";

const H = 3_600_000;
const base = () => newSave({ birthYear: 2000, species: "felin", name: "Mochi", now: 0 });

describe("Pop'Op M0.6", () => {
  it("ne tombe malade que si les quatre jauges sont à zéro", () => {
    const s = { ...base(), gauges: { faim: 0, joie: 0, energie: 0, hygiene: 50 } };
    expect(applyElapsed(s, 1000, true).health).toBe("bien");
    const z = { ...base(), gauges: { faim: 0, joie: 0, energie: 0, hygiene: 0 } };
    expect(applyElapsed(z, 1000, true).health).toBe("malade");
  });
  it("le remède rend 35 % sur chaque jauge et met fin à l'état malade", () => {
    const z = { ...base(), health: "malade" as const, remedies: 1, gauges: { faim: 0, joie: 0, energie: 0, hygiene: 0 } };
    const r = useRemedy(z);
    expect(r.gauges).toEqual({ faim: 35, joie: 35, energie: 35, hygiene: 35 });
    expect(r.health).toBe("bien");
    expect(r.remedies).toBe(0);
  });
  it("l'achat d'un remède coûte 20 pièces et l'ajoute au stock", () => {
    const s = { ...base(), coins: 50, remedies: 2 };
    const r = buyRemedy(s);
    expect(r.coins).toBe(30);
    expect(r.remedies).toBe(3);
  });
  it("l'achat d'un remède est refusé sans pièces suffisantes", () => {
    const s = { ...base(), coins: 19, remedies: 2 };
    const r = buyRemedy(s);
    expect(r.coins).toBe(19);
    expect(r.remedies).toBe(2);
  });
  it("la diminution pendant l'absence est ralentie", () => {
    const on = applyElapsed(base(), 2 * H, false).gauges.faim;
    const off = applyElapsed(base(), 2 * H, true).gauges.faim;
    expect(off).toBeGreaterThan(on);
  });
  it("caresser apporte 15 % de joie", () => {
    expect(applyAction(base(), "caresser").gauges.joie).toBe(55 + 15);
  });
  it("une très longue absence endort sans rien faire perdre", () => {
    const s = { ...base(), xp: 250 };
    const r = applyElapsed(s, 24 * 8 * H, true);
    expect(r.health).toBe("endormi");
    expect(r.xp).toBe(250);
  });
it("le tutoriel se termine par une récompense après la boutique", () => {
  let s = base();

  for (const a of ["caresser", "nourrir", "laver", "jouer"] as const) {
    s = applyAction(s, a);
  }

  expect(s.tutorial).toBe("boutique");
  expect(s.remedies).toBe(0);

  s = finishShopTutorial(s);

  expect(s.tutorial).toBe("fini");
  expect(s.shopTutorialDone).toBe(true);
  expect(s.remedies).toBe(1);
});
});
