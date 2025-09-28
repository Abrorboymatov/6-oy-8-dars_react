import React, { useContext } from "react"
import { UserContext } from "./user-provider"

const Child2 = () => {
    const {name} = useContext(UserContext);
    
    return <div>
{name}
    </div>
}
export default Child2;
