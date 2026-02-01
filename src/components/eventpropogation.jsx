import React from 'react';

const Eventpropogation = () => {
    const handleDivClick = () => alert("Clicked on DIV");
    const handleFormClick = (e) => {
        e.stopPropagation(); // optional, if you want to stop bubbling
        alert("Clicked on form");
    };
    const handleButtonClick = () => {
        alert("Clicked on button");
    };

    return (
        <div onClick={handleDivClick}>
            DIV
            <form onClick={handleFormClick}>
                Form
                <button type="button" onClick={handleButtonClick}>
                    Button
                </button>
            </form>
        </div>
    );
};

export default Eventpropogation;
