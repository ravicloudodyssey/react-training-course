import { useState } from "react"    

export default function Usermanagement() {
    const [count, setCount] = useState(0);
  return (
  <div className="user">

    <h2>
      count : {count} 
    </h2>

    <button onClick={() => setCount = count + 1}> +1</button>

  </div>
  )
}
