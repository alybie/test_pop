import { createGraph, ringNodes } from "../../systems/WaypointNetwork";

// Sentiers piétons de la Place Centrale : anneau autour de la fontaine,
// anneau extérieur, parvis de l'Hôtel de Ville, bancs et amorces des quartiers.
const inner = ringNodes(4.9, 8, "in");
const outer = ringNodes(9.9, 8, "out");

const extras = [
  { id: "hallLeft", position: [-2.8, 0, -11.4] },
  { id: "hallRight", position: [2.8, 0, -11.4] },
  { id: "benchEast", position: [7.4, 0, 2.6] },
  { id: "benchWest", position: [-7.4, 0, 2.6] },
  { id: "exitSouth", position: [0, 0, 13.4] },
  { id: "exitWest", position: [-13.4, 0, 1.6] },
  { id: "exitEast", position: [13.4, 0, 1.6] },
];

const links = [];
for (let i = 0; i < 8; i += 1) {
  links.push([`in${i}`, `in${(i + 1) % 8}`]);
  links.push([`out${i}`, `out${(i + 1) % 8}`]);
  links.push([`in${i}`, `out${i}`]);
}

links.push(
  ["hallLeft", "out6"],
  ["hallLeft", "out5"],
  ["hallRight", "out6"],
  ["hallRight", "out7"],
  ["benchEast", "out0"],
  ["benchEast", "out1"],
  ["benchWest", "out4"],
  ["benchWest", "out3"],
  ["exitSouth", "out2"],
  ["exitWest", "out4"],
  ["exitEast", "out0"]
);

export const TOWN_SQUARE_GRAPH = createGraph([...inner, ...outer, ...extras], links);