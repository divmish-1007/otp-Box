import { useState } from "react"
import { useRef } from "react"


export const Otp = ({ number }) => {

    const [isDisable, setIsDisable] = useState(true)
    const ref = useRef(Array(number).fill(0))
    const btnref = useRef()

    return(
        <div className="flex flex-col items-center gap-5">
            <div className="flex justify-center ">
                {Array(number).fill(1).map((x, index) =>
                    <SubOtpBox
                        key={index}
                        refrence={(el) => ref.current[index] = el}
                        
                        onDone={() => {
                            if (index + 1 >= number) {
                                btnref.current.focus()
                                setIsDisable(false)
                                return
                            }
                            ref.current[index + 1].focus()
                        }}

                        onClear = {() => {
                            setIsDisable(true)
                        }}

                        goBack={() => {
                            if (index == 0) {
                                return
                            }
                            ref.current[index - 1].focus()
                            setIsDisable(true)
                        }}
                    />
                )}
            </div>
            <div>
                <Button btnName= {"Verify"} refrence={btnref} isDisable={isDisable}/>
            </div>
        </div>
    )

    
}

const Button = ({
    btnName,
    refrence,
    isDisable
}) => {
    return <div>
        <button className={`rounded-2xl py-3 px-32 m-5 text-white outline-none font-semibold ${isDisable ? "bg-gray-700": "bg-green-400"}`}
        ref={refrence} 
        >{btnName}</button>
    </div>
}

function SubOtpBox({
    refrence, 
    onDone, 
    goBack,
    onClear 
}) {

    const [inputBoxVal, setInputBoxVal] = useState("")

    return <div>
        <input

            value={inputBoxVal}
            ref={refrence}
            maxLength="1" 

            onKeyDown={(e) => {
                if (e.key === "Backspace") {
                    if (inputBoxVal === "") {
                        goBack()
                    }
                    else{
                        setInputBoxVal("")
                        onClear()
                    }
                }
            }}
            onChange={(e) => {
                const value = e.target.value
                if (value === "") {
                    setInputBoxVal("")
                    onClear()
                    return
                }
                const val = parseInt(value)
                if (val >= 0 && val <= 9) {
                    setInputBoxVal(val)
                    onDone()
                }
            }}
            type="text" className="m-0.5 w-[40px] h-[50px] bg-blue-500 rounded-xl outline-none px-4 text-white" />
    </div>
}