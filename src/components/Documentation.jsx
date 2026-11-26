import AnimateIn from "./AnimateIn";
import SectionHeading from "./SectionHeading";

const INSTALL = `git clone https://github.com/RisHexx/MLdock.git
cd MLdock
docker compose up --build -d`;

const METADATA = `{
  "name": "car-price",
  "display_name": "Car Price Predictor",
  "framework": "sklearn",
  "version": "1.0.0",
  "input_schema": {
    "year": "integer",
    "km_driven": "integer",
    "fuel": "string",
    "transmission": "string"
  },
  "output_schema": { "prediction": "float" }
}`;

const CURL = `curl -X POST http://localhost:8000/predict/car-price \\
  -H "X-API-Key: <your-api-key>" \\
  -H "Content-Type: application/json" \\
  -d '{"input": {"year": 2020, "km_driven": 25000,
       "fuel": "Petrol", "transmission": "Manual"}}'`;

const FORMATS = [
  ["sklearn", ".pkl, .joblib"],
  ["pytorch", ".pt"],
  ["tensorflow", ".h5, .keras"],
  ["onnx", ".onnx"],
];

function Code({ children }) {
  return (
    <pre className="mt-3 bg-gray-900 rounded-[10px] p-4 overflow-x-auto text-[13px] text-gray-100 font-mono leading-relaxed">
      {children}
    </pre>
  );
}

function Step({ n, title, children }) {
  return (
    <div className="flex gap-4">
      <span className="flex-none w-7 h-7 rounded-full bg-primary text-white text-sm font-semibold flex items-center justify-center">
        {n}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        <div className="mt-1 text-sm text-gray-500 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Documentation() {
  return (
    <section id="documentation" className="py-24 bg-surface/60">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Documentation"
          subtitle="Go from a trained model to a live API in four steps."
        />

        <AnimateIn delay={0.05}>
          <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-white shadow-sm p-6 sm:p-8 space-y-10">
            <Step n={1} title="Run MLDock">
              Start the full stack (PostgreSQL, backend and dashboard) with
              Docker Compose.
              <Code>{INSTALL}</Code>
              <p className="mt-3">
                The dashboard opens at{" "}
                <code className="font-mono text-gray-700">http://localhost</code>{" "}
                and the API runs at{" "}
                <code className="font-mono text-gray-700">
                  http://localhost:8000
                </code>
                . On first launch, you&apos;ll be asked to create an admin
                account.
              </p>
            </Step>

            <Step n={2} title="Describe your model">
              Create a{" "}
              <code className="font-mono text-gray-700">metadata.json</code>{" "}
              next to your model file. MLDock uses it to check every request
              before it reaches the model. Schema types can be{" "}
              <code className="font-mono text-gray-700">integer</code>,{" "}
              <code className="font-mono text-gray-700">float</code>,{" "}
              <code className="font-mono text-gray-700">string</code> or{" "}
              <code className="font-mono text-gray-700">boolean</code>.
              <Code>{METADATA}</Code>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FORMATS.map(([fw, ext]) => (
                  <div
                    key={fw}
                    className="rounded-lg border border-border bg-surface px-3 py-2"
                  >
                    <div className="font-mono text-xs text-gray-700">{fw}</div>
                    <div className="text-xs text-gray-400">{ext}</div>
                  </div>
                ))}
              </div>
            </Step>

            <Step n={3} title="Upload it">
              In the dashboard, open <strong>Models</strong> and upload the
              model file together with its{" "}
              <code className="font-mono text-gray-700">metadata.json</code>.
              MLDock checks both files and creates the endpoint{" "}
              <code className="font-mono text-gray-700">
                /predict/&lt;name&gt;
              </code>{" "}
              right away. You can try it out in the Playground.
            </Step>

            <Step n={4} title="Call the API">
              Create an API key under <strong>API Keys</strong>, then send it
              in the{" "}
              <code className="font-mono text-gray-700">X-API-Key</code>{" "}
              header.
              <Code>{CURL}</Code>
              <p className="mt-3">
                The response contains{" "}
                <code className="font-mono text-gray-700">prediction</code>,
                the <code className="font-mono text-gray-700">model</code> name
                and <code className="font-mono text-gray-700">latency_ms</code>
                . Request logs and latency charts show up on the dashboard.
              </p>
            </Step>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
