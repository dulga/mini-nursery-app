// src/components/PlantForm.tsx
import React from "react";

export default function PlantForm() {
  return (
    <form className="card p-3">

      <div className="mb-2">
        <label className="form-label">Plant Name</label>
        <input className="form-control" disabled value="(disabled)" />
      </div>

      <div className="mb-2">
        <label className="form-label">Scientific Name</label>
        <input className="form-control" disabled value="(disabled)" />
      </div>

      <div className="row">
        <div className="col mb-2">
          <label className="form-label">Difficulty</label>
          <select className="form-select" disabled>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <div className="col mb-2">
          <label className="form-label">Rarity</label>
          <select className="form-select" disabled>
            <option>Common</option>
            <option>Uncommon</option>
            <option>Rare</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col mb-2">
          <label className="form-label">Light</label>
          <select className="form-select" disabled>
            <option>Low</option>
            <option>Medium</option>
            <option>Bright</option>
          </select>
        </div>

        <div className="col mb-2">
          <label className="form-label">Water</label>
          <select className="form-select" disabled>
            <option>Low</option>
            <option>Moderate</option>
            <option>Frequent</option>
          </select>
        </div>
      </div>

      <div className="mb-2">
        <label className="form-label">Description</label>
        <textarea className="form-control" rows={3} disabled>
        </textarea>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled>Add Plant</button>
        <button className="btn btn-secondary" disabled>Clear</button>
      </div>

    </form>
  );
}
