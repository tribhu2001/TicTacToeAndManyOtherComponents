import React from 'react'

const Eventpropogation = () => {

    const div1 = document.querySelector("div");
    const form1 = document.querySelector("form");
    const button1 = document.querySelector("button");
    div1.addEventListener("click", function () {
        alert("Clicked on DIV")
    })
    form1.addEventListener("click", function () {
        alert("Clicked on form")
    })
    button1.addEventListener("click", function () {
        alert("Clicked on button")
    })
    return (
        <div>
            DIV
            <form>
                Form
                <button>
                    Button
                </button>
            </form>
        </div>
    )
}

export default Eventpropogation
