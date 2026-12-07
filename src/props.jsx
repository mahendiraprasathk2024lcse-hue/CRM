import React from "react";
import { useState } from "react";

function Student({name,age}){
    return (
        <div>
            <h1>{name}</h1>
            <p>Age: {age}</p>
        </div>
    );
}

function props(){
    return (
        <div>
            <h1>Props Example</h1>
            <Student name="John" age={20} />
            <Student name="Bob" age={24} />
            <Student name="Alice" age={22} />
        </div>
    )
}
export default props;