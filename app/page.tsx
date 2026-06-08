"use client";

import { useState } from "react";
import { sampleConfig } from "./data/sampleConfig";
import ComponentRenderer from "./components/ComponentRenderer";

export default function Home() {
  const [jsonInput, setJsonInput] = useState(
    JSON.stringify(sampleConfig, null, 2)
  );

  let parsedConfig;

  try {
    parsedConfig = JSON.parse(jsonInput);
  } catch {
    parsedConfig = null;
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI App Generator
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 shadow">
          <h2 className="text-xl font-semibold mb-4">
            JSON Editor
          </h2>

          <textarea
            className="w-full h-[500px] border rounded-lg p-3 font-mono"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
          />
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <h2 className="text-xl font-semibold mb-4">
            Live Preview
          </h2>

          <div className="border rounded-lg h-[500px] p-4 overflow-auto">
            {parsedConfig?.components ? (
              parsedConfig.components.map(
                (component: any, index: number) => (
                  <ComponentRenderer
                    key={index}
                    component={component}
                  />
                )
              )
            ) : (
              <div className="text-red-500">
                Invalid JSON Configuration
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}