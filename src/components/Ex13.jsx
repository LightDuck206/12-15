import React, { useState, useEffect } from 'react';

export default function Ex13_useEffect() {
  // Part 1: Data Fetching State
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Part 2: Form Validation State
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(true);

  // Effect 1: Fetching Posts by User ID
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const data = await res.json();
        setPosts(data.slice(0, 5)); // Lấy 5 bài viết đầu tiên để giao diện gọn gàng
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [userId]);

  // Effect 2: Validate Email on Change
  useEffect(() => {
    if (email === '') {
      setIsValid(true);
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setIsValid(emailRegex.test(email));
    }
  }, [email]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#0284c7' }}>Exercise 13: useEffect Hooks</h2>

      {/* Task 1: Data Fetching */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>1. Data Fetching (User Posts)</h4>
        <div className="d-flex align-items-center gap-2 mb-3">
          <label>Chọn User ID:</label>
          <select value={userId} onChange={(e) => setUserId(Number(e.target.value))} className="form-select" style={{ width: '100px' }}>
            {[1, 2, 3, 4, 5].map(id => <option key={id} value={id}>{id}</option>)}
          </select>
        </div>

        {loading ? <p>Đang tải dữ liệu từ API...</p> : (
          <ul className="list-group">
            {posts.map(post => (
              <li key={post.id} className="list-group-item">
                <h6>{post.title}</h6>
                <p style={{ fontSize: '13px', color: '#555', margin: 0 }}>{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Task 2: Input Validation */}
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <h4>2. Live Input Validation (Email)</h4>
        <input 
          type="text" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          className={`form-control ${!isValid ? 'is-invalid' : ''}`}
          placeholder="Nhập email kiểm tra..." 
          style={{ maxWidth: '350px' }}
        />
        {!isValid && <div className="text-danger" style={{ fontSize: '13px', marginTop: '5px' }}>Định dạng email không hợp lệ!</div>}
        {isValid && email !== '' && <div className="text-success" style={{ fontSize: '13px', marginTop: '5px' }}>Email hợp lệ.</div>}
      </div>
    </div>
  );
}