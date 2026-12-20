import { useEffect, useState } from "react"
import { CounterContext } from "../context/counterContext"
import Button from "./Button"
import Count from "./Count"

export default function Dashboard()
{
    const [countValue, setCountValue] = useState()
    useEffect(()=>{
        setCountValue(0)
    },[])
    const addtion = ()=>{setCountValue(countValue+1)}
    const subraction = ()=>{
        if(countValue !==0)
        {
            setCountValue(countValue-1)
        }
        else
        {
            alert("Invalid value to subract")
        }
    }

    const resetValue = ()=>{setCountValue(0)}
    
    const buttons = [
        {name: "Increase (+)", color: "green", _id: "addition_button", buttonEvent: ()=>addtion()},
          {name: "Reset", _id: "reset_button", buttonEvent:()=>resetValue()},
        {name: "Decreese (-)", color: "red", _id: "subraction_button", buttonEvent: ()=>subraction()}
      
    ]
    return <div style={{textAlign: 'center', padding:"10px"}}>
        <div>
        <Count value={countValue}/>
        </div>
        <CounterContext.Provider value={buttons}>
        {
            buttons.map((button)=>{
                return <span style={{padding: "5px"}}>
                <Button lable={button.name} color={button.color} _id={button._id}/>
                </span>
            })
        }
        </CounterContext.Provider>
    </div>
}