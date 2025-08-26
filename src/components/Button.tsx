"use client";

import React from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
}

class Button extends React.Component<ButtonProps> {
  render() {
    const { label, onClick } = this.props;
    return (
      <button
        className="bg-primary hover:bg-secondary text-white font-bold py-2 px-4 rounded"
        onClick={onClick}
      >
        {label}
      </button>
    );
  }
}

export default Button;
