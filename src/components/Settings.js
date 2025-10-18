import React from "react";
export default function Settings({ settings, onChange, onContinue }) {
  return (
    <div className="settings">
      <h2>Settings</h2>
      <div>
        <label>Squad Size:</label>
        <input type="number" value={settings.squadSize} min={1} onChange={e => onChange({ ...settings, squadSize: +e.target.value })} />
      </div>
      <div>
        <label>Budget (Million):</label>
        <input type="number" value={settings.budget / 1000000} min={1}
          onChange={e => onChange({ ...settings, budget: +e.target.value * 1000000 })} />
      </div>
      <button onClick={onContinue}>Start Auction</button>
    </div>
  );
}
