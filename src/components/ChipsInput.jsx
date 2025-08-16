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
        <div className="App" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <h1>Chips Input</h1>
            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e)}
            />
            {itemsList.map((item, index) => {
                return <div style={{width: '300px', backgroundColor: 'aqua', margin: '1px', borderRadius: '5px', fontSize: '16px', padding: '5px'}}>
                    <span>{item}</span>
                    <button onClick={() => handleDeleteChip(index)} style={{background: 'none', border: 'none', float: 'right', cursor: 'pointer'}}>X</button>
                </div>;
            })}
        </div>
    );
}
