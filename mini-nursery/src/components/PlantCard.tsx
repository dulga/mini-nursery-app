// src/components/PlantCard.tsx
import React from "react";
import type { Plant } from "../types/types";

type Props = {
  plant: Plant | null;
};

function renderLightIcons(level: string) {
  if (level === "Bright") return "☀️ ☀️ ☀️";
  if (level === "Medium") return "☀️ ☀️";
  return "☀️";
}

function renderWaterIcons(level: string) {
  if (level === "Frequent") return "💧 💧 💧";
  if (level === "Moderate") return "💧 💧";
  return "💧";
}

export default function PlantCard({ plant }: Props) {
  if (!plant) {
    return <div className="card p-3">No plant selected</div>;
  }

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">
          {plant.name}{" "}
          <small className="text-muted">{plant.scientific}</small>
        </h5>

        <p className="card-text">{plant.description}</p>

        <div className="mb-2">
          <span className="badge bg-secondary me-1">{plant.difficulty}</span>
          {plant.rarity && (
            <span className="badge bg-info text-dark">{plant.rarity}</span>
          )}
        </div>

        <div className="mb-2">
          <div><strong>Light:</strong> {renderLightIcons(plant.light)}</div>
          <div><strong>Water:</strong> {renderWaterIcons(plant.water)}</div>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary" disabled>
            View
          </button>
          <button className="btn btn-sm btn-success" disabled>
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}
