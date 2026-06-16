import React from 'react';

// Import thêm các bài mới phân cấp từ Ex12 đến Ex15
import Ex12_useState from './components/Ex12';
import Ex13_useEffect from './components/Ex13';
import Ex14_useContext from './components/Ex14';
import Ex15_useReducer from './components/Ex15';

function App() {
  return (
    <>
      {/* --- CÁC PHÂN ĐOẠN BÀI TẬP PHÁT TRIỂN THÊM --- */}
      <div className="container my-5">
        
        <hr style={{ margin: '50px 0', border: '2px dashed #94a3b8' }} />
        
        {/* Khối hiển thị Exercise 12 */}
        {/* <section id="exercise-12" className="bg-white p-3 shadow-sm rounded mb-4">
          <Ex12_useState />
        </section> */}

        <hr style={{ margin: '50px 0', border: '2px dashed #94a3b8' }} />

        {/* Khối hiển thị Exercise 13 */}
        {/* <section id="exercise-13" className="bg-white p-3 shadow-sm rounded mb-4">
          <Ex13_useEffect />
        </section> */}

        <hr style={{ margin: '50px 0', border: '2px dashed #94a3b8' }} />

        {/* Khối hiển thị Exercise 14 */}
        {/* <section id="exercise-14" className="bg-white p-3 shadow-sm rounded mb-4">
          <Ex14_useContext />
        </section> */}

        <hr style={{ margin: '50px 0', border: '2px dashed #94a3b8' }} />

        {/* Khối hiển thị Exercise 15 */}
        <section id="exercise-15" className="bg-white p-3 shadow-sm rounded mb-5">
          <Ex15_useReducer />
        </section>
        
      </div>
    </>
  )
}

export default App;