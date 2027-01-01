# Full-Stack Docker Application (Express + Flask)

A containerized full-stack web application featuring a **Node.js/Express** frontend and a **Python/Flask** backend connected via **Docker Compose**.

## Prerequisites

* [Docker & Docker Compose](https://docker.com) installed and running
* A [Docker Hub](https://docker.com) account
* A [GitHub](https://github.com) account with Git installed locally

---

## 1. Build and Run Containers Locally

From the root project directory (`fullstack-docker-app/`), build the images and start both services in detached mode:

```bash
docker-compose up --build -d
```

* **Frontend URL:** `http://localhost:3000`
* **Backend API URL:** `http://localhost:5000`

To verify that both containers are up and running:

```bash
docker ps
```

To stop and remove the containers when finished:

```bash
docker-compose down
```

---

## 2. Push Images to Docker Hub

> **Note:** Make sure to replace `yourusername` with your actual Docker Hub username in `docker-compose.yaml` before building.

1. Log in to your Docker Hub account via the terminal:
   ```bash
   docker login
   ```

2. Push both built images to Docker Hub:
   ```bash
   docker push yourusername/flask-backend:latest
   docker push yourusername/express-frontend:latest
   ```

---

## 3. Push Source Code to GitHub

> **Note:** Ensure `.gitignore` is present in the root folder so `node_modules/` and `.vscode/` are excluded.

Initialize Git, commit your files, and push to your GitHub repository (replace `yourusername` and `your-repo-name`):

```bash
git init
git add .
git commit -m "Containerized Express frontend and Flask backend"
git branch -M main
git remote add origin https://github.com
git push -u origin main
```
