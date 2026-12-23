import React from "react";
import { iconsList } from "../components/constants";
import TechIcon from "./animated/component/TechIcon";

const TechStack = () => {
  return (
    <div
      id="TechStack"
      className="relative w-full min-h-[220px] overflow-hidden"
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "auto 240px",
      }}
    >
      <div className="relative z-10 w-full h-full bg-blue-300/30 py-2">
        <div className="marquee h-52 flex items-center">
          <div className="marquee-box gap-5 flex">
            {iconsList.map((icon, index) => (
              <TechIcon key={`a-${index}`} icon={icon} />
            ))}
            {iconsList.map((icon, index) => (
              <TechIcon key={`b-${index}`} icon={icon} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
