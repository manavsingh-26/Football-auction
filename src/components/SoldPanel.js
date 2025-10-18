import React from "react";
export default function SoldPanel({ soldPlayers }) {
  return (
    <div>
      <h3>Sold Players</h3>
      <ul>
        {soldPlayers.map(({player, price, manager}) =>
          <li key={player.id}>{player.firstName} {player.lastName} - {price/1000000}M (Manager: {manager})</li>
        )}
      </ul>
    </div>
  );
}
