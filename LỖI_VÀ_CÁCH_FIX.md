# 🐛 Phân Tích Lỗi và Cách Khắc Phục

## ❌ Lỗi Gặp Phải
```
Uncaught (in promise) TypeError: Cannot read properties of null (reading 'words')
```

**Vị trí:** `LessonDetailPage.jsx:19`

---

## 🔍 Nguyên Nhân Lỗi

### Vấn đề trong `useEffect`

```javascript
useEffect(() => {
  const fetchLessonDetail = async () => {
    const response = await getLessonById(lessonId);  // ✅ Có dữ liệu
    setMockResponse(response);                        // ❌ Async - chưa cập nhật
    console.log('Response từ Backend:', response);
    setLoading(false);
    setWord(mockResponse.words);    // ❌ mockResponse vẫn là null!
    setGrammar(mockResponse.grammars); // ❌ mockResponse vẫn là null!
  };
  fetchLessonDetail();
}, []);
```

### Tại Sao Lỗi Xảy Ra?

1. **Dòng 18:** `await getLessonById()` - Tải xong dữ liệu
2. **Dòng 19:** `setMockResponse(response)` - **Thay đổi state là ASYNC**, không chạy ngay lập tức
3. **Dòng 23-24:** `setWord(mockResponse.words)` - Chạy ngay lập tức, nhưng `mockResponse` vẫn là `null` (giá trị ban đầu)
4. **Kết quả:** Cố truy cập `null.words` → ❌ **Cannot read properties of null**

### So Sánh Timeline:
```
Thời gian  | Sự kiện
-----------|------------------------------------------
T1         | response từ API = {id, name, words, grammars}
T2         | setMockResponse(response) được gọi (nhưng chưa cập nhật)
T3         | Dòng 23: setWord(mockResponse.words) chạy
           | mockResponse vẫn là null → ❌ LỖI
T4         | (Sau này) React cập nhật state mockResponse
           | Nhưng đã quá muộn, lỗi đã xảy ra
```

---

## ✅ Cách Khắc Phục

### Giải Pháp: Sử Dụng `response` Trực Tiếp

Thay vì sử dụng `mockResponse` (state), hãy sử dụng biến `response` từ API:

```javascript
useEffect(() => {
  const fetchLessonDetail = async () => {
    const response = await getLessonById(lessonId);
    setMockResponse(response);
    console.log('Response từ Backend:', response);
    setLoading(false);
    setWord(response.words);        // ✅ Sử dụng response trực tiếp
    setGrammar(response.grammars);  // ✅ Sử dụng response trực tiếp
  };
  fetchLessonDetail();
}, []);
```

### Tại Sao Cách Này Hoạt Động?

- `response` là biến local, cập nhật ngay lập tức
- Không cần chờ React update state
- Dữ liệu chắc chắn có trước khi gọi `setWord()` và `setGrammar()`

### Timeline Mới:
```
Thời gian  | Sự kiện
-----------|------------------------------------------
T1         | response từ API = {id, name, words, grammars}
T2         | setWord(response.words) ✅ có dữ liệu
T3         | setGrammar(response.grammars) ✅ có dữ liệu
T4         | setMockResponse(response) cập nhật state
           | (Không ảnh hưởng, đã set word & grammar rồi)
```

---

## 📌 Bài Học

### ✅ ĐÚNG - Sử dụng biến local từ async function:
```javascript
const fetchData = async () => {
  const data = await fetchAPI();      // Biến local
  setData(data);                      // State update
  doSomethingWith(data);              // ✅ Dùng biến local, không dùng state
};
```

### ❌ SAI - Sử dụng state ngay sau setState:
```javascript
const fetchData = async () => {
  const data = await fetchAPI();
  setData(data);                      // State update (async)
  doSomethingWith(data);              // ❌ state chưa cập nhật
};
```

---

## 🔧 Tóm Tắt Sửa

| Phần | Trước | Sau |
|------|-------|-----|
| Lỗi | `setWord(mockResponse.words)` | `setWord(response.words)` |
| Nguyên nhân | `mockResponse` là null | `response` có dữ liệu |
| Loại lỗi | Race condition (Async issue) | ✅ Fixed |
