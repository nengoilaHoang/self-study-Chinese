import CourseCard from '../../components/HomePageComponents/CourseCard/CourseCard'; // Nhớ import component CourseCard
import './HomePage.css';

const HomePage = () => {
  // Tạo một mảng dữ liệu giả lập (Mock Data) các khóa học
  const coursesData = [
    { id: 1, name: 'HSK 1', lessons: 15 },
    { id: 2, name: 'HSK 2', lessons: 15 },
    { id: 3, name: 'HSK 3', lessons: 20 },
    { id: 4, name: 'HSK 4', lessons: 30 },
    { id: 5, name: 'HSK 5', lessons: 36 },
    { id: 6, name: 'HSK 6', lessons: 40 },
    { id: 7, name: 'HSK 1', lessons: 15 },
    { id: 8, name: 'HSK 2', lessons: 15 },
    { id: 9, name: 'HSK 3', lessons: 20 },
    { id: 10, name: 'HSK 4', lessons: 30 },
    { id: 11, name: 'HSK 5', lessons: 36 },
    { id: 12, name: 'HSK 6', lessons: 40 },
  ];

  return (
    <div className="HomePage-container">
      {/* Lời chào / Tiêu đề trang */}
      <header className="HomePage-header">
        <h1 className="HomePage-title chinese-title">Lộ trình học tập</h1>
        <p className="HomePage-subtitle">Chọn cấp độ để bắt đầu hành trình chinh phục Hán ngữ của bạn.</p>
      </header>

      {/* Khu vực danh sách khóa học (Dạng Lưới) */}
      <div className="HomePage-grid">
        {coursesData.map((course) => (
          <CourseCard 
            id={course.id} 
            Name={course.name} 
            NumberOfLesson={course.lessons} 
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;