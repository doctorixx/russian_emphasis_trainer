'use client'
import {useEffect, useState} from "react";

export const OnlyClientRender = ({children}) => {

    const [rendered, setRendered] = useState(false)

    useEffect(() => {
        setRendered(true)
    }, []);

    return (
        <>
            {rendered &&
                <>
                    {children}
                </>
            }

        </>
    );
};


