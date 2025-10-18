import React, { useState } from "react";
import "../styles/card.css";

// Util function for scaling price
function getBasePrice(overallRating, minOvr = 78, maxOvr = 91) {
    // Calculate raw millions, then round to nearest 0.5
    const rawPrice = ((overallRating - minOvr) / (maxOvr - minOvr)) * 20;
    const roundedToHalf = Math.round(rawPrice * 2) / 2;
    const final = roundedToHalf != 20 ? roundedToHalf + 0.5 : roundedToHalf;
    return final * 1000000; // Return as integer currency (1.5M = 1,500,000)
}


export default function PlayerCard({
    player, status, onMarkSold, onMarkUnsold,
    managers, onPriceChange, onManagerChange,
    price, selectedManager, animationClass, isPlayerAlreadySold, soldTo, showUnsoldStamp, showSoldStamp
}) {
    const [flipped, setFlipped] = useState(false);

    const stats = player.stats || {};
    const statVal = name => stats[name]?.value ?? "";

    const isGK = player.domain === "Goalkeeper";
    const cardStatsFront = isGK
        ? {
            "GK Diving": statVal("gkDiving"),
            "GK Handling": statVal("gkHandling"),
            "GK Kicking": statVal("gkKicking"),
            "GK Reflexes": statVal("gkReflexes"),
            "GK Speed": statVal("gkSpeed"),
            "GK Positioning": statVal("gkPositioning")
        }
        : {
            "PAC": statVal("pac"),
            "SHO": statVal("sho"),
            "PAS": statVal("pas"),
            "DRI": statVal("dri"),
            "DEF": statVal("def"),
            "PHY": statVal("phy"),
        };

    // For the back: show all stats (excluding gk ones for outfield)
    const cardStatsBack = isGK
        ? Object.entries(stats).map(([key, v]) => [key, v.value])
        : Object.entries(stats).filter(([key]) => !key.startsWith("gk")).map(([key, v]) => [key, v.value]);

    return (
        <div className="playercard-outer">
            {showSoldStamp && (
                <div className="stamp sold-stamp">SOLD</div>
            )}
            {showUnsoldStamp && (
                <div className="stamp unsold-stamp">UNSOLD</div>
            )}

            <div className={`fc-card ${flipped ? "flipped" : ""} ${animationClass || ""}`} onClick={() => setFlipped(!flipped)}>
                <div className="fc-card-front">
                    <div className="base-price-top">
                        {`${(getBasePrice(player.overallRating) / 1000000).toFixed(getBasePrice(player.overallRating) % 1000000 === 0 ? 0 : 1)} M`}
                    </div>

                    <img src={player.avatarUrl} alt="avatar" className="player-avatar" />
                    <div className="player-ovr">{player.overallRating}</div>
                    <div className="player-name">{player.firstName} {player.lastName}</div>
                    <div className="player-pos">
                        {player.position?.shortLabel}
                        {player.alternatePositions?.length > 0 &&
                            <span> ({player.alternatePositions.map(pos => pos.shortLabel).join(", ")})</span>}
                    </div>
                    <div className="player-team">
                        {player.team?.label} - {player.leagueName}
                    </div>
                    <div className="player-nat">
                        {player.nationality?.imageUrl && <img src={player.nationality.imageUrl} alt="nat" />}
                        {player.nationality?.label}
                    </div>
                    <div className="card-stats">
                        {Object.entries(cardStatsFront).map(([key, val]) =>
                            <span key={key}>{key}: {val}</span>
                        )}
                    </div>
                </div>
                <div className="fc-card-back">
                    <div className="card-section">
                        <div className="section-title">Stats</div>
                        <div className="back-stats-grid">
                            {cardStatsBack.map(([key, val]) => (
                                <div key={key} className="stat-line">
                                    <span className="stat-name">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                    <span className="stat-value">{val}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="card-section playable-section">
                        <div className="section-title">Playstyles</div>
                        <div className="playstyles-list">
                            {(player.playerAbilities && player.playerAbilities.map(tr => tr.label).join(", ")) || "-"}
                        </div>
                    </div>
                    <div className="card-section playable-section">
                        <div className="section-title">Foot</div>
                        <div className="foot-info">
                            Foot: {player.weakFootAbility} | {player.preferredFoot === 1 ? "Right footed" : "Left footed"}
                        </div>
                    </div>
                </div>

            </div>
            {/* Controls outside the card, always visible */}
            <div className="card-controls">
                <div>
                    Status: {
                        soldTo
                            ? <span style={{ color: "#5fd15f" }}>
                                sold to {soldTo.manager} for {(soldTo.price / 1000000).toFixed(soldTo.price % 1000000 === 0 ? 0 : 1)}M
                            </span>
                            : <strong>{status}</strong>
                    }
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                        type="number"
                        min={getBasePrice(player.overallRating) / 1000000}
                        step={0.5}
                        value={price ? price / 1000000 : ""}
                        onChange={e => onPriceChange(Number(e.target.value) * 1000000)}
                        placeholder={`Base: ${(getBasePrice(player.overallRating) / 1000000).toFixed(getBasePrice(player.overallRating) % 1000000 === 0 ? 0 : 1)}M`}
                        style={{ width: '90px', marginRight: '5px' }}
                    />

                </div>


                <select value={selectedManager} onChange={e => onManagerChange(e.target.value)}>
                    <option value="">Select Manager</option>
                    {managers.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                </select>
                <button onClick={onMarkSold} disabled={isPlayerAlreadySold || !selectedManager || !price}>Mark Sold</button>
                <button onClick={onMarkUnsold}>Mark Unsold</button>
            </div>
        </div>
    );
}
