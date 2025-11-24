// src/App.tsx
import React, { useState } from "react";
import type { Plant } from "./types/types";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PlantList from "./components/PlantList";
import PlantCard from "./components/PlantCard";
import PlantForm from "./components/PlantForm";

type Props = { initialPlants: Plant[] };

export default function App({ initialPlants }: Props) {
  const [plants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(plants[0] ?? null);
  const [search, setSearch] = useState("");

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container my-4">
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Search (UI-only)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <h5>Plant List</h5>
            <PlantList plants={plants} selectedId={selectedPlant?.id} onSelect={(p) => setSelectedPlant(p)} />
          </div>

          <div className="col-md-8">
            <h5>Add Plant (presentational)</h5>
            <PlantForm />

            <div className="mt-4">
              <h5>Featured Plant</h5>
              <PlantCard plant={selectedPlant} />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
