import React, { useState } from "react";
import PlayerCard from "./PlayerCard";
import SoldPanel from "./SoldPanel";
import ManagerPanel from "./ManagerPanel";
import ReactConfetti from 'react-confetti';
import PlayerNavPanel from "./PlayerNavPanel";


export default function AuctionView({ managers, settings, auctionQueue, soldPlayers, unsoldPlayers, managerSquads, onSoldChange, onUnsoldChange, onManagerSquadsChange, onPrevNextAuction, onToList }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);
    const [soldAnim, setSoldAnim] = useState(false);
    const [unsoldAnim, setUnsoldAnim] = useState(false);
    const [price, setPrice] = useState(0);
    const [manager, setManager] = useState("");
    const player = auctionQueue[currentIndex];
    const [screenSold, setScreenSold] = useState(false);
    const [screenUnsold, setScreenUnsold] = useState(false);
    const [showSoldStamp, setShowSoldStamp] = useState(false);
    const [showUnsoldStamp, setShowUnsoldStamp] = useState(false);

    // Function to jump to specific player
    const jumpToPlayer = (playerId) => {
        const index = auctionQueue.findIndex(p => p.id === playerId);
        if (index !== -1) setCurrentIndex(index);
    };



    const markSold = () => {
        const isPlayerAlreadySold = soldPlayers.some(sold => sold.player.id === player.id);
        if (isPlayerAlreadySold) {
            // Optionally show an alert/confetti/warning
            alert("This player has already been sold!");
            return;
        }
        setShowSoldStamp(true);
        setSoldAnim(true); // trigger anim
        setScreenSold(true)
        setShowConfetti(true); // start confetti
        onSoldChange([...soldPlayers, { player, price, manager }]);
        const squads = { ...managerSquads };
        squads[manager] = squads[manager] ? [...squads[manager], { ...player, price }] : [{ ...player, price }];
        onManagerSquadsChange(squads);
        managers.forEach(m => { if (m.name === manager) m.purse -= price; });
        setPrice(0);
        setManager("");

        setTimeout(() => {
            setSoldAnim(false); // remove anim
            setShowConfetti(false);
            setScreenSold(false);
            setShowSoldStamp(false);
            if (currentIndex < auctionQueue.length - 1) setCurrentIndex(currentIndex + 1);
        }, 3000);; // e.g., 1.7 seconds animation
    };

    const markUnsold = () => {
        setShowUnsoldStamp(true);
        setUnsoldAnim(true);
        setScreenUnsold(true)
        onUnsoldChange([...unsoldPlayers, player]);
        setPrice(0);
        setTimeout(() => {
            setUnsoldAnim(false);
            setScreenUnsold(false);
            setShowUnsoldStamp(false);
            // Move to next player in auction
            if (currentIndex < auctionQueue.length - 1) setCurrentIndex(currentIndex + 1);
        }, 2000);
    };
    return (

        <div className="auction-layout">
            {showConfetti && (
                <ReactConfetti numberOfPieces={550}
                    gravity={0.5} // Higher = faster fall
                    wind={0.02} width={5000} height={1000} recycle={false} style={{ position: 'absolute', zIndex: 10 }} />
            )}
            {screenSold && <div className="bg-flash sold" />}
            {screenUnsold && <div className="bg-flash unsold" />}

            <div className="auction-container">
                {/* Left: Player Navigation */}
                <PlayerNavPanel
                    auctionQueue={auctionQueue}
                    currentPlayerId={player?.id}
                    soldPlayers={soldPlayers}
                    unsoldPlayers={unsoldPlayers}
                    onPlayerSelect={jumpToPlayer}
                />

                <div className="center-panel">
                    {showConfetti && (
                        <ReactConfetti
                            width={5000} height={1000}
                            recycle={false}
                            numberOfPieces={550}
                            gravity={0.5}
                            wind={0.02}
                            style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 100 }}
                        />
                    )}
                    {player &&
                        <PlayerCard
                            animationClass={unsoldAnim ? "unsold-anim" : soldAnim ? "sold-anim" : ""}
                            isPlayerAlreadySold={soldPlayers.some(sold => sold.player.id === player.id)}
                            player={player}
                            status={soldPlayers.some(p => p.player.id === player.id) ? "sold" : unsoldPlayers.some(p => p.id === player.id) ? "unsold" : "available"}
                            managers={managers}
                            price={price} selectedManager={manager}
                            onPriceChange={setPrice} onManagerChange={setManager}
                            onMarkSold={markSold} onMarkUnsold={markUnsold}
                            soldTo={soldPlayers.find(p => p.player.id === player.id)}
                            showSoldStamp={showSoldStamp}
                            showUnsoldStamp={showUnsoldStamp}
                        />}
                </div>

                <ManagerPanel managers={managers} managerSquads={managerSquads} settings={settings} />
            </div>
            <button disabled={currentIndex <= 0} onClick={() => setCurrentIndex(currentIndex - 1)}>Previous</button>
            <button disabled={currentIndex >= auctionQueue.length - 1} onClick={() => setCurrentIndex(currentIndex + 1)}>Next</button>
            <SoldPanel soldPlayers={soldPlayers} />
        </div>
    );
}
