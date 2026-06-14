import React, { useState, useEffect } from "react";

const SIMULATIONS = {
  "socket.emit('message')": [
    "connection established...",
    "encrypting message payload",
    "broadcast: [user_1] 'hello!'",
    "socket.on('ack', status_200)"
  ],
  "cart.sync('/allgames')": [
    "GET /api/v1/games - 304 cached",
    "loading inventory [12/12]",
    "syncing localstorage",
    "cart syncd - status_200"
  ],
  "alerts.predict(region)": [
    "fetching meteorology feeds...",
    "running predictions",
    "danger level: 12% (LOW)",
    "prediction complete - status_200"
  ]
};

export default function ProjectPreview({ command, isHovered }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (!isHovered) {
      setLogs([]);
      return;
    }

    const simLogs = SIMULATIONS[command] || ["running process...", "done"];
    let currentLogIndex = 0;

    const interval = setInterval(() => {
      if (currentLogIndex < simLogs.length) {
        setLogs((prev) => [...prev, simLogs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
      }
    }, 350);

    return () => clearInterval(interval);
  }, [isHovered, command]);

  return (
    <div className="project-preview select-none">
      <div className="preview-window w-full flex flex-col items-start gap-1">
        <div className="flex gap-2">
          <span className="prompt">$</span>
          <span className="text-white">{command}</span>
        </div>
        {logs.map((log, index) => (
          <div key={index} className="text-[10px] text-mint pl-3">
            {`> `}
            {log}
          </div>
        ))}
      </div>
      {!isHovered && (
        <div className="preview-bars">
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  );
}
