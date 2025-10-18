import React, { useState } from "react";
import { FaStar, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";


export default function ManagerPanel({ managers = [], managerSquads = {} }) {
  const [openSquad, setOpenSquad] = useState({});

  const toggleSquad = name => setOpenSquad(prev => ({
    ...prev,
    [name]: !prev[name]
  }));

  return (
    <div className="manager-panel">
      {managers.map(manager => {
        // Always safely lookup the squad
        const squad = Array.isArray(managerSquads[manager.name]) ?
          managerSquads[manager.name] : [];
        const captainId = squad[0]?.id;
        return (
          <div className="manager-card" key={manager.name}>
            <div className="manager-header">
              <FaUserCircle
                className="manager-avatar"
                style={{
                  color: "#cfcfcf",
                  background: "#fff9ef",
                }}
              />
              <div>
                <div className="manager-name">{manager.name}</div>
                <div className="manager-purse">
                  Purse: <b>{manager.purse?.toLocaleString?.() ?? manager.purse}</b>
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleSquad(manager.name)}
              style={{
                background: "#ffe18d", border: "none", marginBottom: 8,
                borderRadius: 4, fontWeight: 700, color: "#465492", padding: "3px 18px",
                cursor: "pointer", fontSize: 14,
                boxShadow: "0 1px 4px #0002"
              }}
            >
              {openSquad[manager.name] ? <FaChevronUp /> : <FaChevronDown />}
              {openSquad[manager.name]
                ? "Hide Squad"
                : `Show Squad (${squad.length})`}
            </button>
            {openSquad[manager.name] && (
              <div className="squad-list">
                {squad.length > 0 ? squad.map((p, idx) => (
                  <div className="squad-item" key={p.id}>
                    <span style={{
                      fontWeight: 700,
                      fontSize: 16,
                      minWidth: 22,
                      marginRight: 3,
                      color: "#ad9854"
                    }}>{idx + 1}.</span>
                    <img src={p.avatarUrl} alt="" className="player-mini-img" />
                    <span>
                      {p.firstName} {p.lastName}{" "}
                      <span style={{
                        color: "#9638fa", fontWeight: 500
                      }}>{p.position?.shortLabel}</span>
                      {p.id === captainId &&
                        <FaStar style={{
                          color: "#ffd146",
                          marginLeft: 3, marginBottom: -3
                        }} title="Captain" />
                      }
                    </span>
                    <span style={{
                      marginLeft: 6, color: "#ffd146",
                      fontWeight: 700
                    }}>{p.overallRating}</span>
                    <span style={{
                      marginLeft: 8, color: "#3bc479", fontSize: 14
                    }}>
                      {Math.round(p.price / 100000) / 10}M
                    </span>
                  </div>
                )) : (
                  <div style={{
                    color: "#eee", opacity: 0.7
                  }}>No players yet</div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
