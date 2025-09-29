# Postman Testing Guide

## Student Information
- **Student ID:** 22684591
- **Full Name:** Tran Thi Thanh Thao
- **Course:** Service-Oriented Programming

## 🔧 **Cách sửa lỗi Postman**

### ❌ **Lỗi hiện tại:**
```
Error: Cannot destructure property 'username' of 'req.body' as it is undefined.
```

### ✅ **Nguyên nhân:**
- Server chỉ hỗ trợ `application/x-www-form-urlencoded`
- Bạn đang gửi JSON format
- Server không thể parse JSON

## 🛠️ **Cách sửa trong Postman:**

### **Method 1: Sử dụng x-www-form-urlencoded (Khuyến nghị)**

1. **Body tab** → Chọn **"x-www-form-urlencoded"**
2. **Thêm key-value pairs:**
   ```
   Key: username    Value: testuser
   Key: password    Value: testpass123
   ```
3. **Headers** sẽ tự động set: `Content-Type: application/x-www-form-urlencoded`

### **Method 2: Sử dụng JSON (Sau khi sửa server)**

1. **Body tab** → Chọn **"raw"** → **"JSON"**
2. **JSON body:**
   ```json
   {
     "username": "testuser",
     "password": "testpass123"
   }
   ```

## 📋 **Test Cases cho Postman:**

### 1. **Register User**
- **Method:** POST
- **URL:** `http://localhost:3000/register`
- **Body:** x-www-form-urlencoded
  ```
  username: testuser
  password: testpass123
  ```
- **Expected:** 302 Redirect to `/login`

### 2. **Login User**
- **Method:** POST
- **URL:** `http://localhost:3000/login`
- **Body:** x-www-form-urlencoded
  ```
  username: testuser
  password: testpass123
  ```
- **Expected:** 302 Redirect to `/profile`

### 3. **Get Profile (Protected)**
- **Method:** GET
- **URL:** `http://localhost:3000/profile`
- **Expected:** 200 OK (if logged in) or 302 Redirect to `/login`

### 4. **Logout User**
- **Method:** GET
- **URL:** `http://localhost:3000/logout`
- **Expected:** 302 Redirect to `/login`

## 🎯 **Postman Collection Setup:**

### **Environment Variables:**
```
base_url: http://localhost:3000
username: testuser
password: testpass123
```

### **Pre-request Script:**
```javascript
// Set form data for POST requests
if (pm.request.method === "POST") {
    pm.request.body.mode = "urlencoded";
    pm.request.body.urlencoded = [
        { key: "username", value: pm.environment.get("username") },
        { key: "password", value: pm.environment.get("password") }
    ];
}
```

### **Test Script:**
```javascript
// Test response status
pm.test("Status code is 200 or 302", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 302]);
});

// Test response time
pm.test("Response time is less than 2000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

// Test redirect for POST requests
if (pm.request.method === "POST") {
    pm.test("POST request redirects", function () {
        pm.expect(pm.response.code).to.equal(302);
    });
}
```

## 🚀 **Quick Test Commands:**

### **Test với curl:**
```bash
# Register
curl -X POST http://localhost:3000/register \
  -d "username=testuser&password=testpass123" \
  -L

# Login
curl -X POST http://localhost:3000/login \
  -d "username=testuser&password=testpass123" \
  -c cookies.txt \
  -L

# Profile
curl -X GET http://localhost:3000/profile \
  -b cookies.txt \
  -L

# Logout
curl -X GET http://localhost:3000/logout \
  -b cookies.txt \
  -L
```

## ✅ **Kết quả mong đợi:**

- **Register:** 302 Redirect to login page
- **Login:** 302 Redirect to profile page  
- **Profile:** 200 OK (with user data) hoặc 302 Redirect to login
- **Logout:** 302 Redirect to login page

## 🔍 **Debug Tips:**

1. **Check server logs** để xem request body
2. **Use browser dev tools** để xem form data format
3. **Test với curl** để verify server hoạt động
4. **Check MongoDB** để xem user được tạo chưa
