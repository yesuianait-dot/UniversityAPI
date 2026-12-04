"use client";

import { useState } from "react";

export default function GlassInput({ label, id, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-row">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="input-toggle"
            onClick={() => setShow(s => !s)}
            aria-pressed={show}
          >
            {show ? "Нуух" : "Харуулах"}
          </button>
        )}
      </div>
    </div>
  );
}
