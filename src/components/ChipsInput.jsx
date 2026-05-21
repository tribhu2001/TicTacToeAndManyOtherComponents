import { useState } from "react";

export default function ChipsInput() {
    const [inputText, setInputText] = useState("");
    const [itemsList, setItemsList] = useState([]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            if(inputText.trim()===""){
                setInputText("");
                return;
            }
            setItemsList(prev => [...prev, inputText]);
            setInputText("");
        }
    };
    const handleDeleteChip = (index) => {
        const newItems = [...itemsList];
        newItems.splice(index,1);
        setItemsList(newItems);
    }
    return (
        <div className="App" style={{ display: "flex", flexDirection: "column", alignItems: "left" }}>
            <h1>Chips Input</h1>
            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e)}
            />
            <div style={{display: 'flex', flexDirection: 'row', overflow: 'auto', flexWrap: 'wrap'}}>
            {itemsList.map((item, index) => {
                return <span style={{margin: '10px', width: 'auto', minWidth: '100px', backgroundColor: 'aqua', margin: '1px', borderRadius: '5px', fontSize: '16px', padding: '5px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span>{item}</span>
                    <button onClick={() => handleDeleteChip(index)} style={{background: 'none', border: 'none', float: 'right', cursor: 'pointer'}}>X</button>
                </span>;
            })}
            </div>
        </div>
    );
}
