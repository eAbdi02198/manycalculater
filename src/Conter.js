import React, { useState } from "react";
import Button from "./Button";

export default function Conter() {
  const [cont, setCont] = useState(0);

  const increase = () => setCont(prev => prev + 1);
  const decrease = () => setCont(prev => prev - 1);
  const reseat = () => setCont(0);

  const data = [
    { text: "+", funck: increase },
    { text: "-", funck: decrease },
    { text: "0", funck: reseat }
  ];

  return (
    <div className="conter">
      <h1>{cont}</h1>
      <div>
        <Button {...data[0]} />
        {cont > 0 && <Button {...data[1]} />}
        {cont > 0 && <Button {...data[2]} />}
      </div>
    </div>
  );
}
