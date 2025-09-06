import React from "react";

export default function Input({
    type,
    value,
    setValue,
    label,
}) {
    return(
    <div>
      <label>
        {label}
        <input type={type} value={value} onChange={(e)=> setValue(e.target.value)}/>
      </label>
    </div>
  )
}