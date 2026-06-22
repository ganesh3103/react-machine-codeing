import React from "react";
import "./styles/model.scss";
interface ModelProp {
  title: string;
  desc: string;
  onClose: () => void;
}
function Model({ title, desc, onClose }: ModelProp) {
  return (
    <div className="model-bg" onClick={onClose}>
      Model
      <div className="model-body">
        <h2>{title}</h2>
        <h4>{desc}</h4>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Model;
