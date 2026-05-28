import './LessonDetailPage.css';

const LessonPage = () => {
  // Mock Data giả lập response từ Backend
  const mockResponse = {
    data: {
      word: [
        {
          id: 'w1',
          hanzi: '你好',
          pinyin: 'nǐ hǎo',
          sinoVietnamese: 'Nễ hảo',
          vietnamese: 'Xin chào',
        },
        {
          id: 'w2',
          hanzi: '谢谢',
          pinyin: 'xiè xie',
          sinoVietnamese: 'Tạ tạ',
          vietnamese: 'Cảm ơn',
        },
        {
          id: 'w3',
          hanzi: '学习',
          pinyin: 'xué xí',
          sinoVietnamese: 'Học tập',
          vietnamese: 'Học, học tập',
        }
      ],
      grammar: [
        {
          id: 'g1',
          htmlContent: `
            <h3>1. Cấu trúc câu chào hỏi cơ bản</h3>
            <p>Trong tiếng Trung, để chào một người, ta dùng đại từ nhân xưng kết hợp với chữ <strong>好 (hǎo)</strong>.</p>
            <div class="example">
              <strong>Ví dụ:</strong><br/>
              - 你好 (Nǐ hǎo): Chào bạn.<br/>
              - 老师好 (Lǎoshī hǎo): Chào thầy/cô.
            </div>
          `
        },
        {
          id: 'g2',
          htmlContent: `
            <h3>2. Trật tự từ trong câu (S + V + O)</h3>
            <p>Tiếng Trung có cấu trúc câu cơ bản khá giống tiếng Việt: <strong>Chủ ngữ + Động từ + Tân ngữ</strong>.</p>
            <div class="example">
              <strong>Ví dụ:</strong><br/>
              - 我学习汉语。(Wǒ xuéxí hànyǔ) - Tôi học tiếng Trung.
            </div>
          `
        }
      ]
    }
  };

  const { word, grammar } = mockResponse.data;

  return (
    <div className="LessonPage-container">
      {/* Header của bài học */}
      <header className="LessonPage-header">
        <h1 className="LessonPage-title chinese-title">Bài 1: Xin chào</h1>
        <p className="LessonPage-subtitle">Làm quen với những câu giao tiếp cơ bản nhất</p>
      </header>

      {/* Phần 1: Từ vựng */}
      <section className="LessonPage-section">
        <h2 className="LessonPage-sectionTitle chinese-title">1. Từ vựng (生词)</h2>
        <div className="LessonPage-wordGrid">
          {word.map((item) => (
            <div key={item.id} className="LessonPage-wordCard">
              {/* Khu vực hiển thị chữ Hán và Pinyin */}
              <div className="LessonPage-hanziGroup">
                <span className="LessonPage-hanziText chinese-title">{item.hanzi}</span>
                <span className="LessonPage-pinyinText pinyin">{item.pinyin}</span>
              </div>
              
              {/* Khu vực hiển thị nghĩa */}
              <div className="LessonPage-meaningGroup">
                <span className="LessonPage-vietMeaning">{item.vietnamese}</span>
                <span className="LessonPage-sinoMeaning">Hán Việt: {item.sinoVietnamese}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Phần 2: Ngữ pháp (Render HTML từ BE) */}
      <section className="LessonPage-section">
        <h2 className="LessonPage-sectionTitle chinese-title">2. Ngữ pháp (语法)</h2>
        <div className="LessonPage-grammarList">
          {grammar.map((item) => (
            <div key={item.id} className="LessonPage-grammarCard">
              {/* Render HTML string an toàn vào trong div */}
              <div 
                className="LessonPage-grammarHtml"
                dangerouslySetInnerHTML={{ __html: item.htmlContent }} 
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LessonPage;