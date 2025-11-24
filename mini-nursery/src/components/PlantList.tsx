// src/components/PlantList.tsx
import React from "react";
import type { Plant } from "../types/types";

type Props = {
  plants: Plant[];
  selectedId?: number;
  onSelect: (p: Plant) => void;
};

export default function PlantList({ plants, selectedId, onSelect }: Props) {
  return (
    <ul className="list-group">
      {plants.map((p) => (
        <li
          key={p.id}
          className={
            "list-group-item list-group-item-action " +
            (p.id === selectedId ? "active" : "")
          }
          style={{ cursor: "pointer" }}
          onClick={() => onSelect(p)}
        >
          <div className="fw-bold">
            {p.name}{" "}
            <small className="text-muted">({p.scientific})</small>
          </div>
          <div className="mt-1">
            <span className="badge bg-secondary me-1">{p.difficulty}</span>
            {p.rarity && (
              <span className="badge bg-info text-dark">{p.rarity}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
