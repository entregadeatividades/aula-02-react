import type { ReactElement } from "react";

interface CardComponentInterface {
  title: string;
  value: string;
  icon: ReactElement;
}

export const CardComponent = ({
  title,
  value,
  icon,
}: CardComponentInterface) => {
  return (
    <div className="card">
      {icon}

      <div>
        <h6>{title}</h6>
        <p>{value}</p>
      </div>
    </div>
  );
};
