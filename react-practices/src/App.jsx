import React from "react";
import Demo from "./Demo";   
import Student from "./Student";
import Toggle from "./Toggle";

function App(){
  return(
    <div>
      <Demo/>                                                   
      <User name="fathi😂" />
      <Student />
      <Toggle />
    </div>
  );
}

function User(props){
  return <h1>{props.name}</h1>;
}

export default App;