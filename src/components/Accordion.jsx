import React, { useState } from 'react'
import '../styles/Accordion.css'
const dataList = [
    {
        id: 1,
        title: "How do I reset my password?",
        content: "Click 'Forgot Password' on the login page, enter your email, and follow the instructions sent to your inbox."
    },
    {
        id: 2,
        title: "What payment methods are accepted?",
        content: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers."
    },
    {
        id: 3,
        title: "How long does shipping take?",
        content: "Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business days."
    },
    {
        id: 4,
        title: "How can I contact support?",
        content: "You can reach us via email at support@example.com, live chat on our website, or call us at 1-800-EXAMPLE."
    }
];
const Accordion = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    const handleClick = (idx) => {
        if (idx === activeIndex) {
            setActiveIndex(null);
            return
        }
        setActiveIndex(idx);
    }
    return (
        <div className='Accordion'>
            <h1>Accordion :)</h1>
            {dataList.map((item) => {
                return <div id={item.id} onClick={() => handleClick(item.id)}>
                    <div className='AccordionItem'>
                        <span>{item.title}</span>
                        <span>{item.id === activeIndex ? '🔼' : '🔽'}</span>
                    </div>
                    {item.id === activeIndex && <div className='AccordionItemContent'>
                        {item.content}
                    </div>}
                </div>
            })}
        </div>
    )
}

export default Accordion;
