import React, { useState } from "react";
export default function ManagerSetup({ managers, onChange, onContinue }) {
  const [name, setName] = useState("");
  const addManager = () => {
    if (name.trim()) {
      onChange([...managers, { name, purse: 200000000, squad: [] }]);
      setName("");
    }
  };
  return (
    <div className="manager-setup">
      <h2>Add Managers</h2>
      <input type="text" placeholder="Manager Name" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={addManager}>Add</button>
      <ul>
        {managers.map(m => <li key={m.name}>{m.name}</li>)}
      </ul>
      <button onClick={onContinue}>Continue</button>
    </div>
  );
}
