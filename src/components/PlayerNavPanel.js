import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function PlayerNavPanel({ 
  auctionQueue, currentPlayerId, soldPlayers, unsoldPlayers, onPlayerSelect 
}) {
  const [openSections, setOpenSections] = useState({
    "Attackers": true,
    "Midfielders": true, 
    "Defenders": true,
    "Goalkeepers": true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Group players by domain
  const attacker = ["ST","CF","LW","RW","LF","RF"];
  const midfielder = ["CM","CAM","CDM","LM","RM"];
  const defender = ["CB","LB","RB","LWB","RWB"];
  const goalkeeper = ["GK"];

  const withDomain = auctionQueue.map(p => {
    const pos = p.position?.shortLabel || "";
    let domain = "Defenders";
    if (goalkeeper.includes(pos)) domain = "Goalkeepers";
    else if (attacker.includes(pos)) domain = "Attackers";
    else if (midfielder.includes(pos)) domain = "Midfielders";
    return { ...p, domain };
  });

  const groups = {
    "Attackers": withDomain.filter(p => p.domain === "Attackers"),
    "Midfielders": withDomain.filter(p => p.domain === "Midfielders"), 
    "Defenders": withDomain.filter(p => p.domain === "Defenders"),
    "Goalkeepers": withDomain.filter(p => p.domain === "Goalkeepers")
  };

  const getPlayerStatus = (player) => {
    if (soldPlayers.some(p => p.player.id === player.id)) return "sold";
    if (unsoldPlayers.some(p => p.id === player.id)) return "unsold";
    return "available";
  };

  const statusColors = {
    sold: "#4ade80",
    unsold: "#ef4444", 
    available: "#64748b"
  };

  return (
    <div className="player-nav-panel">
      <h3 style={{margin: "0 0 15px 0", color: "#f0f0f0ff"}}>Auction Players</h3>
      
      {Object.entries(groups).map(([groupName, players]) => (
        <div key={groupName} style={{marginBottom: 15}}>
          <button
            onClick={() => toggleSection(groupName)}
            style={{
              width: "100%",
              background: "#f1f5f9",
              border: "1px solid #cbd5e1",
              borderRadius: 6,
              padding: "8px 12px",
              fontSize: 14,
              fontWeight: 600,
              color: "#334155",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <span>{groupName} ({players.length})</span>
            {openSections[groupName] ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          
          {openSections[groupName] && (
            <div style={{marginTop: 8}}>
              {players.map(player => {
                const status = getPlayerStatus(player);
                const isSelected = player.id === currentPlayerId;
                return (
                  <div
                    key={player.id}
                    onClick={() => onPlayerSelect(player.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 10px",
                      borderRadius: 6,
                      cursor: "pointer",
                      backgroundColor: isSelected ? "#282554" : "transparent",
                      border: isSelected ? "2px solid #3b82f6" : "2px solid transparent",
                      marginBottom: 4
                    }}
                  >
                    <img
                      src={player.avatarUrl}
                      alt=""
                      style={{
                        width: 24, height: 24,
                        borderRadius: "50%",
                        objectFit: "cover"
                      }}
                    />
                    <div style={{flex: 1, fontSize: 13}}>
                      <div style={{fontWeight: 500}}>
                        {player.firstName} {player.lastName}
                      </div>
                      <div style={{fontSize: 11, color: "#64748b"}}>
                        {player.position?.shortLabel}
                      </div>
                    </div>
                    <div style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#fbbf24"
                    }}>
                      {player.overallRating}
                    </div>
                    <div
                      style={{
                        width: 8, height: 8,
                        borderRadius: "50%",
                        backgroundColor: statusColors[status]
                      }}
                      title={status}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
