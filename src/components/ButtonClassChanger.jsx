import {useState} from "react";

export const ButtonClassChanger = ({onClick,children,default_class="", ...props}) => {

    const [currentClass, setCurrentClass] = useState(default_class)

    const customOnClick = () => {
        onClick(setCurrentClass)
    }

    return (
        <button className={"btn my-2 me-2 " + currentClass} onClick={customOnClick} {...props}>{children}</button>
    );
};

