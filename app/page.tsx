"use client";

import { useState } from "react";
import { sampleConfig } from "./data/sampleConfig";
import ComponentRenderer from "./components/ComponentRenderer";
import ErrorCard from "./components/ErrorCard";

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
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8 bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            🚀 AI App Generator
          </h1>

          <p className="text-gray-700 mt-4 text-lg">
            Build forms, tables and dashboards dynamically from JSON
            configuration in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              JSON Editor
            </h2>

            <textarea
              className="w-full h-[850px] border-2 border-gray-200 rounded-2xl p-4 font-mono text-sm text-gray-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Live Preview
            </h2>

            <div className="border-2 border-gray-200 rounded-2xl h-[850px] p-4 overflow-auto bg-slate-50">
              {parsedConfig?.components ? (
                parsedConfig.components.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-gray-500 text-lg">
                    No Components Found
                  </div>
                ) : (
                  parsedConfig.components.map(
                    (component: any, index: number) => (
                      <ComponentRenderer
                        key={index}
                        component={component}
                      />
                    )
                  )
                )
              ) : (
                <ErrorCard
                  message="Invalid JSON Configuration"
                />
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}