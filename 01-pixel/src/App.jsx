import React from 'react'

const App = () => {
  let x = 10;
  let a;
  let r = 4.9;
  let c = true;
  let b =null;
  let y = 20;
  let add = x + y;
  let z = "Hello";
  let d = Symbol("id");
  let e = BigInt(1234567890123456789012345678901234567890);
  return (
    <div class='container'>
      <p >X+Y =  {add}</p>
      <p> X= 10 -{typeof x}
        <br />
        {typeof z}
          
        <br />
        {typeof r}
        <br />
        {typeof a}
        <br />
        {typeof z}
        <br />
        {typeof c}
        <br />
        {typeof b}
        <br />
        {typeof d}
        <br />
        {typeof e}

      </p>
     
      <button onClick={() => document.getElementById('demo').innerHTML = typeof x}>Check Type</button>
    </div>
  )
}

export default App
