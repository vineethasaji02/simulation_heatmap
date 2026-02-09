import { useEffect, useState } from "react";
import "./ResultsVisualization.css";
import { Metric } from "../../types/grid";
import { buildGridIterations } from "../../utils/buildGridIterations";
import Grid from "../../components/Grid";

const METRICS: Metric[] = ["temperature", "pressure", "kelvin"];

const ResultsVisualization: React.FC = () => {
  const [grids, setGrids] = useState<number[][][]>([]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [metric, setMetric] = useState<Metric>("temperature");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch and prepare grids
  useEffect(() => {
    const fetchGridData = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5001/api/iterations");
        if (!res.ok) throw new Error("Failed to fetch grid data");

        const data = await res.json();
        console.log('data', data);
        const preparedGrids = buildGridIterations(data.iterations, 10, metric);
        setGrids(preparedGrids);
        setStep(0);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    fetchGridData();
  }, [metric]);

  // Handle auto-play
  useEffect(() => {
    if (!playing || grids.length === 0) return;

    const id = setInterval(() => {
      setStep((prev) => {
        if (prev >= grids.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(id);
  }, [playing, grids]);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container">Error: {error}</div>;
  if (!grids.length) return <div className="container">No data</div>;

  return (
    <div className="container">
      {/* Metric Buttons */}
      <div className="metric-buttons">
        {METRICS.map((m) => (
          <button
            key={m}
            className={metric === m ? "active" : ""}
            onClick={() => setMetric(m)}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <Grid grid={grids[step]} 
        metricUnit={metric === "temperature" ? "°C" : metric === "kelvin" ? "K" : ""} 
      />

      {/* Controls */}
      <div className="controls-row">
        <div className="controls-left">
          <button onClick={() => setPlaying(true)}>Play</button>
          <button onClick={() => setPlaying(false)} disabled={!playing}>Pause</button>
          <button onClick={() => setStep(0)}>Reset</button>
        </div>
        <div className="controls-right">Step: {step}</div>
      </div>
    </div>
  );
};

export default ResultsVisualization;
