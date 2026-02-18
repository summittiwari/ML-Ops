import { useState } from "react";

const phases = [
  {
    phase: "Phase 1",
    title: "Foundation",
    duration: "4–6 weeks",
    color: "bg-blue-50 border-blue-300",
    headerColor: "bg-blue-600",
    note: "You already have Docker & Git — skim these fast.",
    tools: [
      {
        name: "Linux CLI",
        why: "Models run on Linux servers. You'll SSH, manage processes, read logs daily.",
        pythonNeeded: "None",
        videos: [
          { label: "Linux for Beginners – TechWorld with Nana", url: "https://www.youtube.com/watch?v=sWbUDq4S6Y8" },
          { label: "Linux Command Line Crash Course – Traversy Media", url: "https://www.youtube.com/watch?v=yz7nYlnXLfE" },
        ],
      },
      {
        name: "Git & GitHub",
        why: "Version control for code, configs, and pipelines. Non-negotiable.",
        pythonNeeded: "None",
        videos: [
          { label: "Git & GitHub Full Course – TechWorld with Nana", url: "https://www.youtube.com/watch?v=3fUbBnN_H2c" },
          { label: "Git for Professionals – freeCodeCamp", url: "https://www.youtube.com/watch?v=Uszj_k0DGsg" },
        ],
      },
      {
        name: "Docker",
        why: "Package and deploy ML models as containers. Core MLOps skill.",
        pythonNeeded: "None",
        videos: [
          { label: "Docker Tutorial for Beginners – TechWorld with Nana", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" },
          { label: "Docker Crash Course – Traversy Media", url: "https://www.youtube.com/watch?v=pTFZFxd5hgI" },
        ],
      },
    ],
  },
  {
    phase: "Phase 2",
    title: "CI/CD & Pipelines",
    duration: "4–5 weeks",
    color: "bg-purple-50 border-purple-300",
    headerColor: "bg-purple-600",
    note: "This is where DevOps meets MLOps. You'll automate everything.",
    tools: [
      {
        name: "GitHub Actions",
        why: "Automate model testing, building, and deployment on every code push.",
        pythonNeeded: "Minimal — just YAML configs",
        videos: [
          { label: "GitHub Actions Full Course – TechWorld with Nana", url: "https://www.youtube.com/watch?v=R8_veQiYBjI" },
          { label: "CI/CD with GitHub Actions – freeCodeCamp", url: "https://www.youtube.com/watch?v=mFFXuXjVgkU" },
        ],
      },
      {
        name: "Apache Airflow",
        why: "Schedule and automate ML pipelines (data prep → training → deployment).",
        pythonNeeded: "Basic — writing DAG configs",
        videos: [
          { label: "Apache Airflow Tutorial – Astronomer", url: "https://www.youtube.com/watch?v=AHgxKfDTBFU" },
          { label: "Airflow for Beginners – Marc Lamberti", url: "https://www.youtube.com/watch?v=z7xyNOF8tak" },
        ],
      },
      {
        name: "DVC (Data Version Control)",
        why: "Version datasets and models like code. Essential for reproducibility.",
        pythonNeeded: "None — CLI tool",
        videos: [
          { label: "DVC Tutorial – Iterative AI (Official)", url: "https://www.youtube.com/watch?v=kLKBcPonMYw" },
          { label: "Data Versioning with DVC – Weights & Biases", url: "https://www.youtube.com/watch?v=UbL7VUpv1Bs" },
        ],
      },
    ],
  },
  {
    phase: "Phase 3",
    title: "Experiment Tracking & Model Registry",
    duration: "3–4 weeks",
    color: "bg-green-50 border-green-300",
    headerColor: "bg-green-600",
    note: "Track what works. Register what ships. This is the heart of MLOps.",
    tools: [
      {
        name: "MLflow",
        why: "Most widely used tool for tracking experiments, versioning models, and managing the model lifecycle.",
        pythonNeeded: "Minimal — mostly UI + configs",
        videos: [
          { label: "MLflow Tutorial – freeCodeCamp", url: "https://www.youtube.com/watch?v=-RJUs72Q7BQ" },
          { label: "MLflow Crash Course – AssemblyAI", url: "https://www.youtube.com/watch?v=mTQxFfcl8y8" },
        ],
      },
      {
        name: "Weights & Biases (W&B)",
        why: "Popular alternative to MLflow with better visualizations. Used at top product companies.",
        pythonNeeded: "Minimal",
        videos: [
          { label: "W&B Full Tutorial – Weights & Biases Official", url: "https://www.youtube.com/watch?v=G7GH0SeNBMA" },
          { label: "Experiment Tracking with W&B – Krish Naik", url: "https://www.youtube.com/watch?v=7j4MuMIwFQ0" },
        ],
      },
    ],
  },
  {
    phase: "Phase 4",
    title: "Kubernetes & Orchestration",
    duration: "5–6 weeks",
    color: "bg-orange-50 border-orange-300",
    headerColor: "bg-orange-500",
    note: "The hardest phase — but this is what separates junior from senior MLOps.",
    tools: [
      {
        name: "Kubernetes (K8s)",
        why: "Deploy and scale ML models in production. Every MLOps job requires this.",
        pythonNeeded: "None — YAML configs",
        videos: [
          { label: "Kubernetes Full Course – TechWorld with Nana", url: "https://www.youtube.com/watch?v=X48VuDVv0do" },
          { label: "Kubernetes Crash Course – freeCodeCamp", url: "https://www.youtube.com/watch?v=s_o8dwzRlu4" },
        ],
      },
      {
        name: "Kubeflow",
        why: "Run ML pipelines on Kubernetes. Used by Netflix, Google, and major enterprises.",
        pythonNeeded: "Basic — pipeline configs",
        videos: [
          { label: "Kubeflow Introduction – Google Cloud Tech", url: "https://www.youtube.com/watch?v=cTZArDgbIWw" },
          { label: "Kubeflow Pipelines Tutorial – Arrikto", url: "https://www.youtube.com/watch?v=dGK0DFqLef0" },
        ],
      },
    ],
  },
  {
    phase: "Phase 5",
    title: "GCP — Go Deeper",
    duration: "3–4 weeks",
    color: "bg-sky-50 border-sky-300",
    headerColor: "bg-sky-600",
    note: "You already use GCP Cloud Logging and env vars. This phase turns that into real expertise interviewers can quiz you on.",
    tools: [
      {
        name: "GCP Cloud Logging (Deep Dive)",
        why: "You already read logs — now learn to write log queries, set log-based alerts, and filter by severity, service, and time. This is what interviewers actually test.",
        pythonNeeded: "None",
        videos: [
          { label: "Google Cloud Logging Full Tutorial – Google Cloud Tech", url: "https://www.youtube.com/watch?v=gyNRhJbHEAA" },
          { label: "Cloud Logging & Monitoring – Antoni Tzavelas", url: "https://www.youtube.com/watch?v=2IJsqxHMrOw" },
        ],
        practice: "Write a log query that filters ERROR logs from a specific service in the last 24 hours. Create a log-based alert that notifies when errors spike.",
      },
      {
        name: "GCP Secret Manager (Deep Dive)",
        why: "You know how envs are stored — now learn to create secrets, version them, rotate them, and control access with IAM. This is the full picture.",
        pythonNeeded: "None — GCP Console + gcloud CLI",
        videos: [
          { label: "GCP Secret Manager Tutorial – Google Cloud Tech", url: "https://www.youtube.com/watch?v=JIE89dneaGo" },
          { label: "Managing Secrets on GCP – Priyanka Vergadia", url: "https://www.youtube.com/watch?v=sHRgRzH5e3k" },
        ],
        practice: "Create a secret, add a new version, access it via gcloud CLI, then restrict access to a specific service account using IAM roles.",
      },
      {
        name: "GCP IAM (Identity & Access Management)",
        why: "Controls who can access what on GCP. Every production GCP setup uses it. Knowing this makes you dangerous.",
        pythonNeeded: "None",
        videos: [
          { label: "GCP IAM Full Course – Google Cloud Tech", url: "https://www.youtube.com/watch?v=NnFSHCHBwPg" },
          { label: "GCP IAM Explained Simply – Sathish VJ", url: "https://www.youtube.com/watch?v=SPlMQpRiO74" },
        ],
        practice: "Create a custom IAM role with only Cloud Logging read access. Assign it to a service account. Test that it can read logs but not modify them.",
      },
      {
        name: "GCP Cloud Run",
        why: "Deploy containers serverlessly on GCP. If you know Docker, you're 80% there. Used everywhere for deploying ML models and APIs.",
        pythonNeeded: "None — just Docker + gcloud CLI",
        videos: [
          { label: "GCP Cloud Run Full Tutorial – TechWorld with Nana", url: "https://www.youtube.com/watch?v=cw34KMPSt4k" },
          { label: "Deploy to Cloud Run – Google Cloud Tech", url: "https://www.youtube.com/watch?v=Al2outiQ_IA" },
        ],
        practice: "Take any Docker container you've built before and deploy it to Cloud Run using gcloud CLI. Then update the secret it reads from Secret Manager.",
      },
      {
        name: "Vertex AI (GCP's MLOps Platform)",
        why: "Google's managed platform for training, deploying, and monitoring ML models. Natural next step since you're already on GCP.",
        pythonNeeded: "Minimal — mostly UI + configs",
        videos: [
          { label: "Vertex AI Full Walkthrough – Google Cloud Tech", url: "https://www.youtube.com/watch?v=SnQFMHeHl4U" },
          { label: "Vertex AI Pipelines for MLOps – Thu Vu Data Analytics", url: "https://www.youtube.com/watch?v=9aN_Zxw8JyY" },
        ],
        practice: "Create a Vertex AI pipeline that takes a dataset from Cloud Storage, runs a training job, and registers the model. No coding needed — use the UI first.",
      },
    ],
  },
  {
    phase: "Phase 6",
    title: "Monitoring & Observability",
    duration: "3–4 weeks",
    color: "bg-yellow-50 border-yellow-300",
    headerColor: "bg-yellow-600",
    note: "Models degrade silently in production. Monitoring is what keeps them alive.",
    tools: [
      {
        name: "Prometheus + Grafana",
        why: "Monitor model performance, latency, and system health with real-time dashboards.",
        pythonNeeded: "None",
        videos: [
          { label: "Prometheus & Grafana Full Course – TechWorld with Nana", url: "https://www.youtube.com/watch?v=QoDqxm7ybLc" },
          { label: "Monitoring ML Models with Prometheus – MLOps Community", url: "https://www.youtube.com/watch?v=ROAM1d_bgOc" },
        ],
      },
      {
        name: "Evidently AI",
        why: "Detect data drift and model performance degradation. Purpose-built for MLOps monitoring.",
        pythonNeeded: "Minimal",
        videos: [
          { label: "Evidently AI Tutorial – Evidently AI Official", url: "https://www.youtube.com/watch?v=k7FZBJBFjZ0" },
          { label: "ML Model Monitoring with Evidently – DataTalks.Club", url: "https://www.youtube.com/watch?v=9ATSRfJMBHo" },
        ],
      },
    ],
  },
];

const channels = [
  { name: "TechWorld with Nana", focus: "Docker, K8s, CI/CD, DevOps", url: "https://www.youtube.com/@TechWorldwithNana", subscribers: "1M+" },
  { name: "MLOps Community", focus: "MLOps tools, interviews, real industry talks", url: "https://www.youtube.com/@MLOps-community", subscribers: "30K+" },
  { name: "DataTalks.Club", focus: "MLOps Zoomcamp — free structured MLOps course", url: "https://www.youtube.com/@DataTalksClub", subscribers: "50K+" },
  { name: "Google Cloud Tech", focus: "Vertex AI, GCP MLOps, cloud-native ML", url: "https://www.youtube.com/@googlecloudtech", subscribers: "500K+" },
  { name: "freeCodeCamp", focus: "Full courses on Docker, K8s, Airflow, SageMaker", url: "https://www.youtube.com/@freecodecamp", subscribers: "9M+" },
  { name: "Krish Naik", focus: "MLOps, ML deployment, Indian industry context", url: "https://www.youtube.com/@krishnaik06", subscribers: "900K+" },
];

export default function MLOpsRoadmap() {
  const [openPhase, setOpenPhase] = useState(0);
  const [openTool, setOpenTool] = useState(null);

  return (
    <div className="max-w-3xl mx-auto p-4 font-sans">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold mb-1">🚀 MLOps Developer Roadmap</h1>
        <p className="text-blue-100 text-sm">Tools-first path · No deep Python required · ~6 months</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Docker ✓", "GCP ✓", "Git ✓", "CI/CD ✓"].map(s => (
            <span key={s} className="bg-white bg-opacity-20 text-white text-xs px-3 py-1 rounded-full">{s} Already know</span>
          ))}
        </div>
      </div>

      {/* Phases */}
      {phases.map((p, pi) => (
        <div key={pi} className={`border-2 rounded-xl mb-4 overflow-hidden ${p.color}`}>
          <button
            onClick={() => setOpenPhase(openPhase === pi ? null : pi)}
            className="w-full flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-3">
              <span className={`text-white text-xs font-bold px-2 py-1 rounded-full ${p.headerColor}`}>{p.phase}</span>
              <div className="text-left">
                <div className="font-bold text-gray-800">{p.title}</div>
                <div className="text-xs text-gray-500">{p.duration} · {p.tools.length} tools</div>
              </div>
            </div>
            <span className="text-gray-400 text-lg">{openPhase === pi ? "▲" : "▼"}</span>
          </button>

          {openPhase === pi && (
            <div className="px-4 pb-4">
              <p className="text-xs text-gray-500 italic mb-3 bg-white bg-opacity-60 px-3 py-2 rounded-lg">💡 {p.note}</p>
              {p.tools.map((t, ti) => {
                const key = `${pi}-${ti}`;
                return (
                  <div key={ti} className="bg-white rounded-xl mb-3 shadow-sm overflow-hidden">
                    <button
                      onClick={() => setOpenTool(openTool === key ? null : key)}
                      className="w-full flex items-center justify-between p-4"
                    >
                      <div className="text-left">
                        <div className="font-semibold text-gray-800">{t.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{t.why}</div>
                      </div>
                      <div className="flex items-center gap-2 ml-2 shrink-0">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full whitespace-nowrap">🐍 {t.pythonNeeded}</span>
                        <span className="text-gray-400">{openTool === key ? "▲" : "▼"}</span>
                      </div>
                    </button>
                    {openTool === key && (
                      <div className="px-4 pb-4 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 mt-3 mb-2">📺 YouTube Videos</p>
                        {t.videos.map((v, vi) => (
                          <a
                            key={vi}
                            href={v.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:underline mb-2"
                          >
                            <span className="text-red-500">▶</span>
                            {v.label}
                          </a>
                        ))}
                        {t.practice && (
                          <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                            <p className="text-xs font-semibold text-yellow-700 mb-1">🛠 Practice Task</p>
                            <p className="text-xs text-yellow-800">{t.practice}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {/* Channels */}
      <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 mb-4">
        <h2 className="font-bold text-gray-800 mb-3">📺 Must-Subscribe Channels</h2>
        <div className="grid grid-cols-1 gap-2">
          {channels.map((c, i) => (
            <a key={i} href={c.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between bg-white rounded-lg px-4 py-3 hover:bg-blue-50 border border-gray-100 transition">
              <div>
                <div className="font-semibold text-gray-800 text-sm">{c.name}</div>
                <div className="text-xs text-gray-500">{c.focus}</div>
              </div>
              <span className="text-xs text-gray-400 shrink-0 ml-2">{c.subscribers}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Pro tip */}
      <div className="bg-blue-700 text-white rounded-xl p-4 text-sm">
        <p className="font-bold mb-1">💼 Your Unfair Advantage</p>
        <p className="text-blue-100 mb-3">You already know Docker, GCP, CI/CD, and Git from your current job. You're not starting from zero — you're starting from Phase 2. Most candidates take 3 months just to get where you already are.</p>
        <p className="font-bold mb-1">🎓 Start Here — Free Structured Course</p>
        <a
          href="https://www.youtube.com/playlist?list=PL3MmuxUbc_hIUISrluw_A7wDSmfOhErJK"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 transition rounded-lg px-4 py-3 mt-1"
        >
          <span className="text-red-400 text-lg">▶</span>
          <div>
            <div className="font-semibold text-white text-sm">DataTalks.Club — MLOps Zoomcamp (Full Playlist)</div>
            <div className="text-blue-200 text-xs">Free · 9 weeks · MLflow, Airflow, Docker, AWS, Evidently AI · Start anytime</div>
          </div>
        </a>
        <div className="flex gap-2 mt-3">
          <a href="https://github.com/DataTalksClub/mlops-zoomcamp" target="_blank" rel="noopener noreferrer"
            className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-3 py-1.5 rounded-full transition">
            📁 GitHub Repo
          </a>
          <a href="https://courses.datatalks.club/mlops-zoomcamp-2025/" target="_blank" rel="noopener noreferrer"
            className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-3 py-1.5 rounded-full transition">
            🏆 Course Dashboard & Leaderboard
          </a>
        </div>
      </div>
    </div>
  );
}