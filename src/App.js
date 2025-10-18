import React, { useState, useEffect } from "react";
import ManagerSetup from "./components/ManagerSetup";
import Settings from "./components/Settings";
import AuctionView from "./components/AuctionView";
import PlayerListView from "./components/PlayerListView.js";
import players_1 from "./data/playersListAuction1.json";
import players_2 from "./data/playersListAuction2.json";
import players_3 from "./data/playersListAuction3.json";
import players_4 from "./data/playersListAuction4.json";

const DEFAULT_SQUAD = 18;
const DEFAULT_BUDGET = 200000000; // 200 Million

function App() {
  const [managers, setManagers] = useState([]);
  const [settings, setSettings] = useState({ squadSize: DEFAULT_SQUAD, budget: DEFAULT_BUDGET });
  const [players, setPlayers] = useState([]);
  const [auctionQueue, setAuctionQueue] = useState([]);
  const [soldPlayers, setSoldPlayers] = useState([]);
  const [unsoldPlayers, setUnsoldPlayers] = useState([]);
  const [managerSquads, setManagerSquads] = useState({});
  const [filterList, setFilterList] = useState({});
  const [view, setView] = useState("managerSetup");

  useEffect(() => {
    // Use "items" array from each file!
    const allPlayers = [
      ...(players_1.items || []),
      ...(players_2.items || []),
      ...(players_3.items || []),
      ...(players_4.items || [])
    ];
    setPlayers(allPlayers);

    let filterObj = {};
    allPlayers.forEach(p => filterObj[p.id] = true);
    setFilterList(filterObj);
  }, []);

  const startAuction = () => {
    const auctionPlayers = players.filter(p => filterList[p.id]);
    const attacker = ["ST", "CF", "LW", "RW", "LF", "RF"];
    const midfielder = ["CM", "CAM", "CDM", "LM", "RM"];
    const defender = ["CB", "LB", "RB", "LWB", "RWB"];
    const goalkeeper = ["GK"];

    // Assign domains and group!
    const withDomain = auctionPlayers.map(p => {
      const pos = p.position?.shortLabel || "";
      let domain = "Defender";
      if (goalkeeper.includes(pos)) domain = "Goalkeeper";
      else if (attacker.includes(pos)) domain = "Attacker";
      else if (midfielder.includes(pos)) domain = "Midfielder";
      return { ...p, domain };
    });

    // Partition by type, in the desired order:
    const attackers = withDomain.filter(p => p.domain === "Attacker");
    const mids = withDomain.filter(p => p.domain === "Midfielder");
    const defs = withDomain.filter(p => p.domain === "Defender");
    const gks = withDomain.filter(p => p.domain === "Goalkeeper");

    // Combine in order
    setAuctionQueue([...attackers, ...mids, ...defs, ...gks]);
    setView("auction");
  };


  if (view === "managerSetup") {
    return <ManagerSetup managers={managers} onChange={setManagers} onContinue={() => setView("settings")} />;
  }
  if (view === "settings") {
    return <Settings settings={settings} onChange={setSettings} onContinue={() => setView("list")} />;
  }
  if (view === "list") {
    return (
      <PlayerListView
        players={players}
        filterList={filterList}
        setFilterList={setFilterList}
        onAuction={startAuction} // Only allow auction AFTER list confirm!
      />
    );
  }

  if (view === "auction") {
    return (
      <AuctionView
        managers={managers}
        settings={settings}
        auctionQueue={auctionQueue}
        soldPlayers={soldPlayers}
        unsoldPlayers={unsoldPlayers}
        managerSquads={managerSquads}
        onSoldChange={setSoldPlayers}
        onUnsoldChange={setUnsoldPlayers}
        onManagerSquadsChange={setManagerSquads}
        onPrevNextAuction={setAuctionQueue}
        onToList={() => setView("list")}
      />
    );
  }
  if (view === "list") {
    return <PlayerListView
      players={players}
      filterList={filterList}
      setFilterList={setFilterList}
      onAuction={() => setView("auction")}
    />;
  }
  return null;
}
export default App;
