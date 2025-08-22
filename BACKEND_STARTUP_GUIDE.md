# 🚀 Backend Startup Guide

## ❌ **Current Error:**
```
POST http://localhost:8000/api/start net::ERR_CONNECTION_REFUSED
```

This means the backend server is not running!

## 🔧 **Fix: Start the Backend Server**

### **Step 1: Open a new terminal/PowerShell**

### **Step 2: Navigate to backend directory**
```bash
cd latestBackend.pu/firebase-nova-hindi
```

### **Step 3: Start the FastAPI server**
```bash
uvicorn conversation_api:app --reload --host 0.0.0.0 --port 8000
```

**OR use the batch file:**
```bash
start_conversation_api.bat
```

## ✅ **Success Indicators:**

When the backend starts successfully, you should see:
```
🎯 NovaCab API Server Startup
==================================================
📦 Checking dependencies...
✅ flask
✅ flask_cors
✅ google.cloud.speech
✅ google.cloud.texttospeech
✅ pyaudio

🔑 Checking Google Cloud credentials...
✅ Google credentials found: [path]

✅ All checks passed!
🚀 Starting FastAPI server...
✅ FastAPI Server started successfully!
📡 Server running at: http://localhost:8000
🔗 Frontend can connect to: http://localhost:8000/api
🌐 API documentation at: http://localhost:8000/docs
```

## 🌐 **Test the Connection:**

1. **Backend running**: http://localhost:8000
2. **Frontend**: Your React app should now connect successfully
3. **API endpoints**: http://localhost:8000/api
4. **API docs**: http://localhost:8000/docs

## 🎯 **What Happens Now:**

1. ✅ Backend server runs on port 8000
2. ✅ Frontend connects to backend automatically
3. ✅ Speech services work properly
4. ✅ No more connection refused errors
5. ✅ Full conversation flow with ride booking

## 🚨 **If Backend Won't Start:**

1. **Check if port 8000 is free:**
   - Close any other applications using port 8000
   - Or change port in `uvicorn conversation_api:app --port 8000`

2. **Check Google Cloud credentials:**
   - Ensure `google-credentials.json` exists in backend folder
   - Or set `GOOGLE_APPLICATION_CREDENTIALS` environment variable

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## 💡 **Pro Tip:**
Keep the backend terminal open while using the frontend. The backend needs to stay running to handle requests from your React app.

---

**Remember:** Always start the backend first, then the frontend!
