# Discharge Summary Generator

A modern web application that generates comprehensive patient discharge summaries using AI. Built with FastAPI backend and React frontend.

## Features

- **Comprehensive Form Interface**: Easy-to-use web form for entering medical information
- **AI-Powered Generation**: Uses OpenAI GPT models to generate professional discharge summaries
- **Dual Output Format**: Generates both clinician-facing summaries and patient-friendly instructions
- **Model Selection**: Choose between different GPT models (gpt-4o-mini, gpt-4o, gpt-4o-mini)
- **Quality Checks**: Built-in validation and quality assessment
- **Export Options**: Copy to clipboard or download as Markdown files
- **Azure Ready**: Containerized for easy deployment to Azure

## Quick Start

### Prerequisites

- Docker and Docker Compose
- OpenAI API key

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd discharge-summary-generator
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your OpenAI API key
```

3. Run with Docker Compose:
```bash
docker-compose up --build
```

4. Open your browser to `http://localhost:8000`

### Manual Setup

#### Backend Setup
```bash
cd backend
pip install -r ../requirements.txt
# Run from the project root directory
cd ..
uvicorn backend.main:app --reload --port 8000
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Deployment to Azure

### Using Azure Container Instances (ACI)

1. Build and push to Azure Container Registry:
```bash
# Create Azure Container Registry
az acr create --resource-group myResourceGroup --name myregistry --sku Basic

# Build and push image
az acr build --registry myregistry --image discharge-summary:latest .
```

2. Deploy to Azure Container Instances:
```bash
az container create \
  --resource-group myResourceGroup \
  --name discharge-summary-app \
  --image myregistry.azurecr.io/discharge-summary:latest \
  --cpu 1 \
  --memory 2 \
  --ports 8000 \
  --environment-variables OPENAI_API_KEY=<your-api-key> \
  --dns-name-label discharge-summary-unique
```

### Using Azure Web Apps

1. Create a Web App for Containers:
```bash
az webapp create \
  --resource-group myResourceGroup \
  --plan myAppServicePlan \
  --name discharge-summary-app \
  --deployment-container-image-name myregistry.azurecr.io/discharge-summary:latest
```

2. Configure app settings:
```bash
az webapp config appsettings set \
  --resource-group myResourceGroup \
  --name discharge-summary-app \
  --settings OPENAI_API_KEY=<your-api-key> DEFAULT_MODEL=gpt-4o-mini
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key (required) | - |
| `DEFAULT_MODEL` | Default GPT model to use | `gpt-4o-mini` |

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/models` - Get available AI models
- `POST /api/generate-discharge-summary` - Generate discharge summary

## Project Structure

```
discharge-summary-generator/
├── backend/                 # FastAPI backend
│   ├── main.py             # Application entry point
│   ├── config.py           # Configuration settings
│   ├── models.py           # Pydantic models
│   ├── routers/            # API route handlers
│   └── services/           # Business logic services
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── services/       # API services
│   └── public/             # Static assets
├── Dockerfile              # Container configuration
├── docker-compose.yml      # Local development setup
└── requirements.txt        # Python dependencies
```

## Security Notes

- Never commit your `.env` file with real API keys
- Use environment variables for all sensitive configuration
- The application runs as a non-root user in the container
- CORS is configured for development - adjust for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.