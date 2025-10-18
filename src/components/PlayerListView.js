import React from "react";

// Utility function to get rounded base price in millions
function getBasePrice(overallRating, minOvr = 78, maxOvr = 91) {
  const rawPrice = ((overallRating - minOvr) / (maxOvr - minOvr)) * 20;
  const roundedToHalf = (Math.round(rawPrice * 2) / 2);
  const finalprice = roundedToHalf != 20 ? roundedToHalf + 0.5 : roundedToHalf;
  return finalprice;
}

export default function PlayerListView({ players, filterList, setFilterList, onAuction }) {
  const togglePlayer = (id) => {
    setFilterList({ ...filterList, [id]: !filterList[id] });
  };

  const attacker = ["ST", "CF", "LW", "RW", "LF", "RF"];
  const midfielder = ["CM", "CAM", "CDM", "LM", "RM"];
  const defender = ["CB", "LB", "RB", "LWB", "RWB"];
  const goalkeeper = ["GK"];
  const withDomain = players.map(p => {
    const pos = p.position?.shortLabel || "";
    let domain = "Defender";
    if (goalkeeper.includes(pos)) domain = "Goalkeeper";
    else if (attacker.includes(pos)) domain = "Attacker";
    else if (midfielder.includes(pos)) domain = "Midfielder";
    return { ...p, domain };
  });

  const attList = withDomain.filter(p => p.domain === "Attacker").sort((a, b) => b.overallRating - a.overallRating);
  const midList = withDomain.filter(p => p.domain === "Midfielder").sort((a, b) => b.overallRating - a.overallRating);
  const defList = withDomain.filter(p => p.domain === "Defender").sort((a, b) => b.overallRating - a.overallRating);
  const gkList = withDomain.filter(p => p.domain === "Goalkeeper").sort((a, b) => b.overallRating - a.overallRating);

  const renderGroup = (list, label) => (
    <>
      <h3 style={{ marginBottom: 6, marginTop: 18 }}>{label}</h3>
      <ul style={{ marginTop: 0, listStyle: "none", padding: 0 }}>
        {list.map(p => {
          const basePrice = getBasePrice(p.overallRating);
          return (
            <li key={p.id} style={{
              margin: "6px 0",
              display: "flex",
              alignItems: "center",
              gap: "11px"
            }}>
              <img
                src={p.avatarUrl}
                alt=""
                style={{
                  width: "38px", height: "38px",
                  objectFit: "cover",
                  borderRadius: "50%",
                  border: "2px solid #ffe18d",
                  boxShadow: "0 1px 8px #4443"
                }}
              />
              <input
                type="checkbox"
                checked={!!filterList[p.id]}
                onChange={() => togglePlayer(p.id)}
                style={{ marginRight: 6 }}
              />
              <div style={{ flex: 1 }}>
                {p.firstName} {p.lastName}
                <span style={{ fontSize: 12 }}> ({p.position?.shortLabel})</span>
                <span style={{
                  fontWeight: 700,
                  color: "#ffd146",
                  fontSize: 15,
                  marginLeft: "12px"
                }}>
                  {p.overallRating}
                </span>
                <span style={{
                  fontWeight: 500,
                  color: "#3bc479",
                  fontSize: 15,
                  marginLeft: "10px"
                }}>
                  {basePrice % 1 === 0 ? basePrice : basePrice.toFixed(1)}M
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );

  return (
    <div>
      <h2>Player List (include/exclude for auction)</h2>
      <button onClick={onAuction} style={{ marginTop: '18px', fontWeight: 'bold' }}>
        Start Auction
      </button>
      {renderGroup(attList, "Attackers")}
      {renderGroup(midList, "Midfielders")}
      {renderGroup(defList, "Defenders")}
      {renderGroup(gkList, "Goalkeepers")}
      
    </div>
  );
}
