import { createGraph, ringNodes } from "../../systems/WaypointNetwork";

// Sentiers de la Place Centrale : anneau de la fontaine, anneau de la place
// et amorces des quatre chemins du village.
const inner = ringNodes(4.9, 8, "in");
const outer = ringNodes(7.6, 8, "out", Math.PI / 8);

const extras = [
  { id: "exitCafe", position: [-7.9, 0, 4.8] },
  { id: "exitForet", position: [0.5, 0, 9.2] },
  { id: "exitPlage", position: [8.1, 0, -4.4] },
  { id: "exitMontagne", position: [-7.2, 0, -5.7] },
];

const links = [];
for (let i = 0; i < 8; i += 1) {
  links.push([`in${i}`, `in${(i + 1) % 8}`]);
  links.push([`out${i}`, `out${(i + 1) % 8}`]);
  links.push([`in${i}`, `out${i}`]);
  links.push([`in${i}`, `out${(i + 7) % 8}`]);
}

links.push(
  ["exitCafe", "out3"],
  ["exitCafe", "out2"],
  ["exitForet", "out1"],
  ["exitForet", "out2"],
  ["exitPlage", "out7"],
  ["exitPlage", "out6"],
  ["exitMontagne", "out4"],
  ["exitMontagne", "out5"]
);

export const TOWN_SQUARE_GRAPH = createGraph([...inner, ...outer, ...extras], links);