# 🌐 IoT Node Placement Simulator

## Overview
A modern full-stack application for optimizing IoT gateway placement using **Differential Evolution** algorithm. This Next.js + Python application provides an intuitive interface for simulating and optimizing IoT network topologies in harsh environments.

## 🏗️ Architecture

### Frontend (Next.js 14)
- **Framework**: Next.js with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Custom React components with Lucide React icons
- **Features**: Real-time visualization, parameter controls, responsive design

### Backend (Python FastAPI)
- **Framework**: FastAPI for high-performance API
- **Algorithm**: Differential Evolution optimization
- **Visualization**: Matplotlib for network topology plots
- **Dependencies**: NumPy, SciPy for scientific computing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd iot-simulator
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

### Running the Application

#### Start Backend Server (Terminal 1)
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

#### Start Frontend Server (Terminal 2)
```bash
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:3000 (or 3001 if 3000 is occupied)
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 🎮 Usage

### 1. Configure Parameters
- **Field Size**: Deployment area size (meters)
- **Number of Sensors**: IoT devices to deploy (2-100)
- **Number of Gateways**: Gateway nodes to optimize (1-20)
- **Alpha**: Distance optimization weight
- **Beta**: Load balancing weight

### 2. Run Optimization
Click "Optimize Network" to execute the Differential Evolution algorithm

### 3. View Results
- **Fitness Score**: Overall optimization quality (lower is better)
- **Gateway Coordinates**: Optimal placement positions
- **Load Distribution**: Sensor assignment across gateways
- **Network Visualization**: Interactive topology plot

## 🧮 Algorithm Details

### Differential Evolution Parameters
- **Strategy**: `best1bin`
- **Population Size**: 15
- **Max Iterations**: 500
- **Mutation**: (0.5, 1.0)
- **Recombination**: 0.7

### Fitness Function
```
Fitness = α × Total_Distance + β × Load_Variance
```

Where:
- **Total_Distance**: Sum of sensor-to-gateway distances
- **Load_Variance**: Variance in sensor distribution
- **α (Alpha)**: Distance weight parameter
- **β (Beta)**: Load balance weight parameter

## 📊 Features

### Frontend Features
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Real-time parameter validation
- ✅ Interactive visualization with download capability
- ✅ Detailed results display with metrics
- ✅ Error handling and loading states
- ✅ Mobile-friendly design

### Backend Features
- ✅ High-performance FastAPI server
- ✅ Differential Evolution optimization
- ✅ Real-time plot generation
- ✅ CORS enabled for frontend integration
- ✅ Input validation and error handling
- ✅ Automatic API documentation
