// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css"; // required by the lab

import type { Plant } from "./types/types";

// create at least 3 sample plants
const samplePlants: Plant[] = [
  {
    id: 1,
    name: "Snake Plant",
    scientific: "Sansevieria trifasciata",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "A very low maintenance indoor plant."
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    scientific: "Ficus lyrata",
    difficulty: "Medium",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description: "A plant with large beautiful leaves."
  },
  {
    id: 3,
    name: "Peace Lily",
    scientific: "Spathiphyllum",
    difficulty: "Easy",
    light: "Medium",
    water: "Frequent",
    rarity: "Common",
    description: "A plant that produces white flowers."
  }
];

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App initialPlants={samplePlants} />
  </React.StrictMode>
);
