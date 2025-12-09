import React, { useState } from "react";

function Control() {
  const [value, setValue] = useState("");

  function handleClick(){
    console.log(value);
    setValue("")

  };

  return (
    <div>
      <input type="text" value={value} onChange={(event) => setValue(event.target.value)} />
      <button onClick={handleClick}>submit</button>
    </div>
  );
}

export default Control;
