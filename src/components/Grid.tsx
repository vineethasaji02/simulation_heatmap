import React from "react";
import "./Grid.css";
import { scaleSequential } from "d3-scale";
import { interpolateGreens } from "d3-scale-chromatic";

interface GridProps {
  grid: number[][];
  metricUnit?: string; // "°C", "K", etc.
}

const Grid: React.FC<GridProps> = ({ grid, metricUnit }) => {
  if (!grid || grid.length === 0) return null;

  const flat = grid.flat();
  const min = Math.min(...flat);
  const max = Math.max(...flat);

  // Light green color scale
  const colorScale = scaleSequential(interpolateGreens).domain([min, max]);

  // Adjust text color based on brightness
  const getTextColor = (val: number) => {
    const col = colorScale(val);
    const r = parseInt(col.slice(1, 3), 16);
    const g = parseInt(col.slice(3, 5), 16);
    const b = parseInt(col.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness < 140 ? "#fff" : "#000";
  };

  return (
    <div className="grid-container">
      {grid.map((row, i) => (
        <div key={i} className="grid-row">
          {row.map((val, j) => (
            <div
              key={j}
              className="grid-cell"
              style={{
                backgroundColor: colorScale(val),
                color: getTextColor(val),
              }}
            >
              {val}
              {metricUnit}
              <div className="tooltip">
                Row: {i}, Col: {j}, Value: {val}
                {metricUnit}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Grid;
