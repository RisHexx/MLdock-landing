```text
 /\_/\\
( o.o )
 > ^ <
```

# MLDock Frontend

The landing page for [MLDock](https://github.com/RisHexx/MLdock), an open-source platform for self-hosting ML models. It covers scikit-learn, PyTorch, TensorFlow/Keras and ONNX.

**Stack:** React 19, Vite, Tailwind CSS v4, Framer Motion, lucide-react

## Run locally

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
npm run lint      # oxlint
```

## Docker

```bash
# build and run from source
docker build -t mldock-fe .
docker run -p 3001:80 mldock-fe

# or use the published image
docker compose up -d
```

The site will be at http://localhost:3001. The image builds with Node 20 and serves the files with nginx (`nginx.conf`).

## Project structure

```
src/
  App.jsx          # page layout: puts the sections in order
  components/      # one file per section (Hero, Workflow, Features, DeploymentFlow,
                   # Documentation, ApiExample, CTA, Navbar, Footer, plus small helpers)
  index.css        # Tailwind setup and theme colors
```

To add or reorder a section, edit `src/App.jsx`.
