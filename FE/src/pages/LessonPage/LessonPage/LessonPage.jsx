import LessonCard from '../../../components/LessonPageComponents/LessonCard/LessonCard';
import './LessonPage.css';

const LessonPage = () => {
  // Mock Data: Danh sách các bài học thuộc 1 khóa (VD: HSK 1)
  const lessonData = [
    { id: 'l1', name: 'Bài 1: Xin chào' },
    { id: 'l2', name: 'Bài 2: Cảm ơn' },
    { id: 'l3', name: 'Bài 3: Bạn tên là gì?' },
    { id: 'l4', name: 'Bài 4: Cô ấy là giáo viên Hán ngữ của tôi' },
    { id: 'l5', name: 'Bài 5: Con gái cô ấy năm nay 20 tuổi' },
    { id: 'l6', name: 'Bài 6: Tôi biết nói tiếng Hán' },
    { id: 'l7', name: 'Bài 7: Hôm nay là ngày mấy?' },
    { id: 'l8', name: 'Bài 8: Tôi muốn uống trà' },
  ];

  return (
    <div className="LessonPage-container">
      <header className="LessonPage-header">
        <h1 className="LessonPage-title chinese-title">Danh sách bài học</h1>
        <p className="LessonPage-subtitle">Chọn một bài học để tiếp tục lộ trình của bạn.</p>
      </header>

      <div className="LessonPage-grid">
        {lessonData.map((lesson) => (
          <LessonCard 
            key={lesson.id} 
            id={lesson.id}
            name={lesson.name} 
          />
        ))}
      </div>
    </div>
  );
};

export default LessonPage;