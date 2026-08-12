import React, { useState } from 'react'

const Count = () => {

    console.log("start");
    

    let [count, setCount] = useState(0)

    let tempCount=0


    function CountInc() {

        if(count<10)
        setCount(count+1)
        // setCount(count+1)
        // setCount(count+1)

        // setCount((prev)=>prev+1)
        // setCount((prev)=>prev+1)
        // setCount((prev)=>prev+1)
        
    }



    console.log(count,"==count");
    

    function CountDec() {


        if(count>0){
        setCount(count - 1)
        }
        
    }

    console.log("end");
    
 

    return (
        <div className="count-div">
            {/* {count<=5 ? <h1>Less</h1>: <h1>Greater</h1>} */}

            <div className="card">
                <button className="btn-left"onClick={()=>CountDec()}>
                    <p>-</p>
                </button>
                
            <h1>{count}</h1>
            
            

        {/* No need to call the function like this CountInc().Just use CountInc.If you want to pass an argument use callback fn like done in above */}
        {/* CountDec() function in the first button  */}
                <button  className="btn-right"onClick={CountInc}>
                    <p>+</p>
                </button>

            </div>
        </div>
    )
}

export default Count