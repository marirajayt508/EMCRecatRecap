import { useContext } from "react"
import { CounterContext } from "../context/counterContext"

export default function Button(props)
{
    const buttonContext = useContext(CounterContext);

    const buttonClicked = ()=>{
        const clickedButtonId = props._id; 
        const clickedButtonAction = buttonContext.filter((_button)=> _button._id === clickedButtonId)[0]
        clickedButtonAction.buttonEvent()
    }

    return <button style={{color: props.color}} onClick={()=>buttonClicked()}>
        {props.lable}
    </button>
}