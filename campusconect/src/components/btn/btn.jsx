import React, { useMemo } from "react";
import styles from "./btn.module.css";

const GeneralBtn = ({ text }) => {
  const color = useMemo(() => {
    if (text === "Editar") return "#ffe797"
    if (text === "Crear") return "#84994f"
    return "#a72703"
  }, [text]);
  return <button style={{backgroundColor: color}}>{text}</button>;
};

export default GeneralBtn;
