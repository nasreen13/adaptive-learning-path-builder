# Adaptive Learning Path Builder

An interactive full-stack web application that allows curriculum designers to create adaptive learning paths visually using a drag-and-drop flow builder.

Built as part of the Nila Apps Full-Stack Developer Assessment.

---

# Features

## Frontend
- React + TypeScript + Vite
- React Flow interactive canvas
- Dynamic node creation from API
- Drag and reposition nodes
- Connect nodes with edges
- Edit node labels
- Edit edge conditions
- Delete nodes and edges
- Responsive 3-panel layout

## Backend
- FastAPI backend
- REST API endpoints
- In-memory persistence
- Swagger API documentation

## Learning Path Features
- Save learning paths
- Reload saved learning paths
- Conditional edge labels
- Graph-based flow modeling

---

# Tech Stack

## Frontend
- React
- TypeScript
- Vite
- React Flow
- Axios
- CSS Modules

## Backend
- Python
- FastAPI
- Uvicorn

---

# Project Structure

```txt
adaptive-learning-path/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── types/
│   │   └── App.tsx
│
├── backend/
│   ├── main.py
│   ├── seed_data.py
│   └── requirements.txt
│
└── README.md

# Screenshots

## Main Builder UI

![Main UI](./screenshots/main-ui.png)

---

## Edge Condition Editing

![Edge Condition](./screenshots/edge-condition.png)

---

## Node Editing

![Node Editing](./screenshots/node-editing.png)

---

## Save Functionality

![Save Functionality](./screenshots/save-functionality.png)

---

## Swagger API Documentation

![Swagger API](./screenshots/swagger-api.png)
