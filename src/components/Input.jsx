import React from "react";

export default function Input({
  type,
  id,
  name,
  styles,
  divStyles,
  placeholder,
  icon,
  iconIncluded = false,
  iconStyles,
}) {
  return (
    <div
      className={`flex items-center justify-center w-full gap-2 ${divStyles}`}
    >
      {iconIncluded && <i className={iconStyles}>{icon}</i>}

      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        className={`py-4 px-7 text-xl outline-0 text-black ${styles}`}
      />
    </div>
  );
}
