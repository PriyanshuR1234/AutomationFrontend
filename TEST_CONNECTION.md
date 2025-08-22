# 🧪 Test Frontend-Backend Connection

## ✅ **Your Backend is Running:**
- **URL**: http://localhost:8000
- **Status**: ✅ Active (FastAPI with uvicorn)
- **Port**: 8000

## 🔗 **Test the Connection:**

### **Step 1: Check Backend Status**
Visit: http://localhost:8000/api/status
Expected: JSON response with Nova state

### **Step 2: Test Start Endpoint**
Visit: http://localhost:8000/api/start
Expected: JSON response with "Nova is on standby" message

### **Step 3: Test Frontend Integration**
1. Open your React app
2. Click "Start" button
3. Check browser console for successful API calls
4. Nova should speak: "Nova is on standby. Say 'wake up Nova' to begin."

## 🎯 **Expected Behavior:**

### **When Backend is Available:**
- ✅ Frontend connects successfully
- ✅ Nova speaks the standby message
- ✅ Speech recognition starts
- ✅ Text is sent to backend via `/api/receive-text`
- ✅ Backend responds with appropriate messages

### **When Backend is Unavailable:**
- ⚠️ Frontend shows "waiting_for_backend" status
- 🔄 Repeats standby message every 5 seconds
- 🔍 Shows "Check Backend" button

## 🐛 **Troubleshooting:**

### **If Still Getting Connection Refused:**
1. **Check port**: Ensure backend is on port 8000
2. **Check CORS**: Backend has CORS enabled for all origins
3. **Check network**: Both frontend and backend on same machine

### **If Speech Recognition Not Working:**
1. **Check microphone permissions** in browser
2. **Check console** for Web Speech API errors
3. **Ensure HTTPS** or localhost (required for microphone access)

## 🎉 **Success Indicators:**
- ✅ No connection refused errors
- ✅ Nova speaks and responds to voice
- ✅ Backend processes text and returns responses
- ✅ Full conversation flow works
- ✅ Ride booking conversation flows properly

---

**Your backend is running perfectly! The frontend should now connect without issues.**
