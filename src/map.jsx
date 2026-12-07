import React from "react";

function map() {
    const name=["eshwar","sai","kumar"];
    return(
        <div>
            {
                name.map((value,index)=>{
                    return <h1 key={index}>{value}</h1>
                })
            }
        </div>
    )}

    export default map;