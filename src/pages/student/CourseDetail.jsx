import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allSubjects } from '../../data/subjects';
import { useProgress } from '../../context/ProgressContext';
import { PlayCircle, CheckCircle2, Award, ArrowLeft, BookOpen, Brain, Terminal, ChevronRight, ChevronLeft, Lock, FileCode, CheckCircle, Network, HelpCircle } from 'lucide-react';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { addStars, markModuleComplete, isModuleComplete } = useProgress();
  
  const course = allSubjects.find(s => s.id === courseId);
  const isPreviouslyCompleted = course ? isModuleComplete(course.id) : false;

  const [activeTab, setActiveTab] = useState('study');
  const [readingPage, setReadingPage] = useState(1);
  const [hasFinishedReading, setHasFinishedReading] = useState(isPreviouslyCompleted);
  
  const [tasks, setTasks] = useState([]);
  const [quizScore, setQuizScore] = useState(null);
  const [currentAnswers, setCurrentAnswers] = useState({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [expandedQA, setExpandedQA] = useState(null);

  useEffect(() => {
    if (course) {
      setTasks(course.tasks.map(t => ({ text: t, completed: false })));
      if (isPreviouslyCompleted) setHasFinishedReading(true);
    }
  }, [course, isPreviouslyCompleted]);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center p-12">
        <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
        <button onClick={() => navigate('/student/categories')} className="btn-primary">Back to Categories</button>
      </div>
    );
  }

  const PASSING_THRESHOLD = 16; // 80% of 20 questions

  const totalPages = 5;
  const ctx = course.r23Context || { 
    u: ['Foundations', 'Core Theory', 'Advanced Models', 'Optimization', 'Trends'], 
    f: 'Input / Output', 
    v: 'parameters', 
    e: 'Analyzing standard metrics', 
    q: `What is the limit of ${course.name}?` 
  };

  // Generate structured E-Learning mobile-style app content (JNTUGV R23 Dictionary Binding)
  const structuredChapters = Array.from({ length: 5 }, (_, i) => ({
    topicTitle: ctx.u[i] || `Core Logic of ${course.name}`,
    quickIntro: `Welcome to UNIT ${i+1}: ${ctx.u[i] || 'Foundations'}! Here we dissect the exact rules of ${course.name} according closely to the newest JNTUGV R23 curriculum guidelines.`,
    keyPoints: [
      `It mathematically optimizes how we logically manipulate ${ctx.v} locally.`,
      "Uses strictly defined step-by-step logic avoiding synchronization blocks.",
      "Ensures absolute structural limits are never grossly exceeded."
    ],
    simpleExplanation: `Conceptually, think of ${course.name} like a smart master-control engine. Instead of letting all ${ctx.v} crash into each other arbitrarily, it organizes them so everything flows correctly without deadlock.`,
    importantFormula: ctx.f,
    example: ctx.e,
    quickQuestion: i === 0 ? ctx.q : `What happens if we organize the ${ctx.v} correctly across the system?`,
    solvedProblem: {
      question: `Calculate the specific bounds given a standard ${ctx.v} environment utilizing the primary theory structure.`,
      steps: [
        `Identify Rule: ${ctx.f}`,
        `Isolate the primary variables representing ${ctx.v} and substitute derived inputs.`
      ],
      solution: `The optimal execution state is explicitly achieved. Exactly what R23 requires!`
    }
  }));

  const handleNextPage = () => readingPage < totalPages && setReadingPage(prev => prev + 1);
  const handlePrevPage = () => readingPage > 1 && setReadingPage(prev => prev - 1);
  const handleFinishReading = () => { setHasFinishedReading(true); setActiveTab('mastery'); };

  const toggleTask = (index) => {
    setTasks(prev => {
       const mapped = [...prev]; 
       mapped[index].completed = !mapped[index].completed; 
       return mapped; 
    });
  };

  const handleQuizSubmit = () => {
    let score = 0;
    course.quiz.forEach((q, idx) => { if (currentAnswers[idx] === q.correctAnswer) score++; });
    setQuizScore(score);

    if (score >= PASSING_THRESHOLD && !isPreviouslyCompleted) {
      setShowCelebration(true);
      markModuleComplete(course.id);
      addStars(50);
      setTimeout(() => setShowCelebration(false), 5000);
    }
  };

  const isQuizPassed = isPreviouslyCompleted || (quizScore !== null && quizScore >= PASSING_THRESHOLD);

  const tabs = [
    { id: 'study', label: '1. Academic Reading Text', icon: BookOpen },
    { id: 'mastery', label: '2. Checklists & Assessments', icon: Brain, locked: !hasFinishedReading },
    { id: 'practice', label: '3. Viva & Q&A Practice', icon: Terminal, locked: !isQuizPassed }
  ];

  const currentChapter = structuredChapters[readingPage - 1];

  return (
    <div className="animate-fade-in relative">
      {showCelebration && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }} className="animate-fade-in">
          <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', animation: 'fadeInUp 0.5s ease', border: '2px solid var(--accent-success)' }}>
            <Award size={80} color="var(--accent-warning)" style={{ margin: '0 auto 2rem' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>Assessment Passed! +50 Stars!</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>You successfully bypassed the rigorous engineering assessment metric.</p>
            <button onClick={() => {setShowCelebration(false); setActiveTab('practice');}} style={{ marginTop: '2rem', padding: '1rem 3rem', backgroundColor: 'var(--accent-primary)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 'bold', fontSize: '1.2rem' }}>Proceed to Practical Viva</button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ padding: '2.5rem', background: course.bg, borderRadius: 'var(--radius-lg)', marginBottom: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.4)' }}>
        <div>
          <button onClick={() => navigate('/student/categories')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem', background: 'transparent' }}>
            <ArrowLeft size={16} /> Returns to University Subjects
          </button>
          <div style={{ display: 'inline-block', backgroundColor: 'var(--accent-primary)', padding: '0.25rem 0.75rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', color: '#fff', fontWeight: 900, border: '1px solid rgba(255,255,255,0.3)', marginBottom: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>JNTUGV - R23 REGULATION</div>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.1 }}>{course.name}</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{course.desc}</p>
        </div>
        {isQuizPassed ? (
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10b981', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.1rem' }}>
            <CheckCircle2 color="#10b981" /> Subject Mastered
          </div>
        ) : (
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem 2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
             <div style={{ fontSize: '2rem', fontWeight: 800 }}>{course.quiz.length}</div>
             <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>MCQs Required</div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {tabs.map(tab => (
          <button key={tab.id} disabled={tab.locked} onClick={() => setActiveTab(tab.id)}
            style={{ padding: '1.25rem 2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--bg-tertiary)', color: activeTab === tab.id ? 'white' : (tab.locked ? 'var(--text-muted)' : 'var(--text-primary)'), border: `1px solid ${activeTab === tab.id ? 'transparent' : 'var(--glass-border)'}`, opacity: tab.locked ? 0.4 : 1, fontWeight: 700, cursor: tab.locked ? 'not-allowed' : 'pointer', transition: 'var(--transition)' }}
          >
            {tab.locked ? <Lock size={20} /> : <tab.icon size={20} />} {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'study' && (
        <div className="glass-panel animate-fade-up" style={{ padding: '2rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)' }}>
          
          {/* E-Learning Header */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
             <div style={{ display: 'inline-block', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', padding: '0.5rem 1rem', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>
               Unit {readingPage} of {totalPages}
             </div>
             <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{currentChapter.topicTitle}</h2>
             <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.5 }}>
               {currentChapter.quickIntro}
             </p>
          </div>

          <div style={{ flex: 1, maxWidth: '800px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Key Points */}
            <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--accent-success)' }}>
               <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  🎯 Key Points
               </h4>
               <ul style={{ paddingLeft: '1.5rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                 {currentChapter.keyPoints.map((pt, idx) => (
                   <li key={idx} style={{ marginBottom: '0.5rem' }}>{pt}</li>
                 ))}
               </ul>
            </div>

            {/* Simple Explanation */}
            <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.05)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
               <h4 style={{ fontSize: '1.1rem', color: '#6366f1', fontWeight: 700, marginBottom: '0.5rem' }}>💡 Simple Explanation</h4>
               <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: 1.6 }}>{currentChapter.simpleExplanation}</p>
            </div>

            {/* Important Formula */}
            <div style={{ backgroundColor: '#1e1e1e', padding: '1.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
               <div style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Important Formula</div>
               <div style={{ fontSize: '1.5rem', color: '#a6e22e', fontWeight: 800, fontFamily: 'monospace' }}>{currentChapter.importantFormula}</div>
            </div>

            {/* Real-World Example */}
            <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
               <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.5rem' }}>🌍 For Example...</h4>
               <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{currentChapter.example}</p>
            </div>

            {/* Quick Question */}
            <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
               <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-danger)', fontWeight: 700, marginBottom: '0.5rem' }}>❓ Quick Question</h4>
               <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>{currentChapter.quickQuestion}</p>
            </div>

            {/* Solved Problem */}
            <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2rem', borderRadius: 'var(--radius-lg)', borderTop: '4px solid var(--accent-warning)', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
               <h4 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 800, marginBottom: '1.5rem' }}>📝 Step-by-Step Problem</h4>
               <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>
                 {currentChapter.solvedProblem.question}
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                 {currentChapter.solvedProblem.steps.map((step, idx) => (
                   <div key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                     <div style={{ backgroundColor: 'var(--accent-warning)', color: '#000', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '0.875rem' }}>{idx+1}</div>
                     <div style={{ color: 'var(--text-secondary)' }}>{step}</div>
                   </div>
                 ))}
               </div>
               <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 700, textAlign: 'center', fontSize: '1.1rem' }}>
                 Answer: {currentChapter.solvedProblem.solution}
               </div>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
            <button onClick={handlePrevPage} disabled={readingPage === 1} style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'transparent', color: 'var(--text-muted)', borderRadius: 'var(--radius-full)', fontWeight: 600, opacity: readingPage === 1 ? 0 : 1, transition: 'var(--transition)' }}>
              <ChevronLeft size={20} /> Back
            </button>
            {readingPage < totalPages ? (
              <button onClick={handleNextPage} style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--accent-primary)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 700, boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)' }}>
                Next Topic <ChevronRight size={20} />
              </button>
            ) : (
              <button onClick={handleFinishReading} style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--accent-success)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 800, boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
                <CheckCircle2 size={24} /> Complete Unit
              </button>
            )}
          </div>
        </div>
      )}

      {activeTab === 'mastery' && (
        <div className="animate-fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '2.5rem' }}>
          
          {/* Engineering Checklist (20 Items) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', maxHeight: '80vh' }}>
              <div style={{ padding: '2rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>Laboratory Practicals (L-T-P-C)</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>Complete all {tasks.length} physical/theoretical deployment methodologies.</p>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="custom-scrollbar">
                 {tasks.map((task, idx) => (
                   <div key={idx} onClick={() => toggleTask(idx)} style={{ display: 'flex', gap: '1rem', cursor: 'pointer', alignItems: 'flex-start', padding: '1.25rem', borderRadius: 'var(--radius-md)', backgroundColor: task.completed ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', transition: 'all 0.2s ease' }}>
                     <div style={{ width: '22px', height: '22px', borderRadius: '4px', border: `2px solid ${task.completed ? 'var(--accent-success)' : 'var(--text-muted)'}`, display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0, marginTop: '2px', backgroundColor: task.completed ? 'var(--accent-success)' : 'transparent' }}>
                       {task.completed && <CheckCircle size={14} color="#000" />}
                     </div>
                     <div style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'var(--accent-success)' : 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: task.completed ? 400 : 500 }}>
                       {task.text}
                     </div>
                   </div>
                 ))}
              </div>
              <div style={{ padding: '2rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontWeight: 700 }}>
                   <span style={{ color: 'var(--text-muted)' }}>Completion Rate</span>
                   <span style={{ color: '#fff' }}>{Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)}%</span>
                 </div>
                 <div style={{ width: '100%', height: '10px', backgroundColor: 'var(--bg-primary)', borderRadius: '99px', overflow: 'hidden' }}>
                   <div style={{ height: '100%', width: `${(tasks.filter(t => t.completed).length / tasks.length) * 100}%`, backgroundColor: 'var(--accent-primary)', transition: 'width 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}></div>
                 </div>
              </div>
            </div>
          </div>

          {/* Video & Huge Quiz Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                 <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', fontWeight: 700 }}><PlayCircle color="var(--accent-primary)" size={28} /> Primary Lecture Stream</h3>
                 <span style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800 }}>MANDATORY</span>
              </div>
              <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', backgroundColor: '#000', border: '1px solid var(--glass-border)' }}>
                <iframe src={`https://www.youtube.com/embed/${course.videoId}`} title="Course Video" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }} allowFullScreen />
              </div>
            </div>

            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', maxHeight: '100vh' }}>
              <div style={{ padding: '3rem', borderBottom: '1px solid var(--glass-border)', background: 'linear-gradient(to right, rgba(59,130,246,0.05), transparent)' }}>
                 <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>Formal Academic Examination</h3>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>This intensive examination consists of {course.quiz.length} multiple-choice questions assessing your grasp of complex constraints. A minimum score of 80% ({PASSING_THRESHOLD}/{course.quiz.length}) is strictly required to pass and unlock the Viva.</p>
              </div>
              
              <div style={{ padding: '3rem', overflowY: 'auto' }} className="custom-scrollbar">
                {course.quiz.map((q, qIndex) => (
                  <div key={qIndex} style={{ marginBottom: '4rem', paddingBottom: '3rem', borderBottom: '1px dashed var(--glass-border)' }}>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: 600, color: '#fff', lineHeight: 1.6 }}>
                      <span style={{ color: 'var(--accent-primary)', marginRight: '0.5rem' }}>[{qIndex + 1}/{course.quiz.length}]</span> {q.question}
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '2rem' }}>
                      {q.options.map((opt, oIndex) => {
                        const isSelected = currentAnswers[qIndex] === oIndex;
                        return (
                          <div key={oIndex} onClick={() => !isPreviouslyCompleted && setCurrentAnswers(prev => ({ ...prev, [qIndex]: oIndex }))}
                            style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', cursor: isPreviouslyCompleted ? 'not-allowed' : 'pointer', backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.15)' : 'var(--bg-primary)', color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)', border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--glass-border)'}`, transition: 'var(--transition)', fontWeight: isSelected ? 600 : 400, display: 'flex', alignItems: 'center', gap: '1rem' }}
                          >
                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-tertiary)', color: isSelected ? '#fff' : 'var(--text-muted)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                              {String.fromCharCode(65 + oIndex)}
                            </div>
                            {opt}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {!isPreviouslyCompleted ? (
                  <button onClick={handleQuizSubmit} disabled={Object.keys(currentAnswers).length < course.quiz.length}
                    style={{ width: '100%', padding: '1.5rem', backgroundColor: 'var(--accent-primary)', color: 'white', borderRadius: 'var(--radius-lg)', fontWeight: 800, fontSize: '1.25rem', opacity: Object.keys(currentAnswers).length < course.quiz.length ? 0.2 : 1, cursor: Object.keys(currentAnswers).length < course.quiz.length ? 'not-allowed' : 'pointer', transition: 'all 0.3s', textTransform: 'uppercase', letterSpacing: '1px' }}
                  >
                    Submit Official Examination
                  </button>
                ) : (
                  <div style={{ width: '100%', padding: '1.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', borderRadius: 'var(--radius-lg)', fontWeight: 'bold', fontSize: '1.25rem', textAlign: 'center', border: '2px solid var(--accent-success)' }}>
                    <CheckCircle2 size={28} style={{ display: 'inline', marginRight: '0.75rem', verticalAlign: 'sub' }}/> 
                    Examination Conclusively Passed
                  </div>
                )}

                {quizScore !== null && !isPreviouslyCompleted && (
                  <div className="animate-fade-in" style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: 'var(--radius-lg)', backgroundColor: quizScore >= PASSING_THRESHOLD ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: quizScore >= PASSING_THRESHOLD ? 'var(--accent-success)' : 'var(--accent-danger)', textAlign: 'center', fontSize: '1.25rem', fontWeight: 'bold', border: `2px solid ${quizScore >= PASSING_THRESHOLD ? 'var(--accent-success)' : 'var(--accent-danger)'}` }}>
                    Score Result: {quizScore} / {course.quiz.length}
                    <div style={{ fontSize: '1rem', marginTop: '0.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                      {quizScore >= PASSING_THRESHOLD ? 'Remarkable. Mastery Achieved.' : `Fail. Minimum ${PASSING_THRESHOLD} valid answers strictly required.`}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT: VIVA / Q&A PRACTICE */}
      {activeTab === 'practice' && (
        <div className="glass-panel animate-fade-up" style={{ padding: '4rem', minHeight: '60vh' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
             <HelpCircle size={72} color="var(--accent-warning)" style={{ margin: '0 auto 1.5rem' }} />
             <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#fff', fontWeight: 800 }}>Viva &amp; Theory Preparation</h2>
             <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Expand your theoretical explanations. Click questions to reveal absolute academic answers.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
            {course.practiceSessions ? course.practiceSessions.map((prac, idx) => (
              <div key={idx} style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                <div onClick={() => setExpandedQA(expandedQA === idx ? null : idx)} style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: expandedQA === idx ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: expandedQA === idx ? 'var(--accent-warning)' : '#fff' }}>Q: {prac.question}</div>
                  <ChevronRight size={20} style={{ transform: expandedQA === idx ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', color: 'var(--text-muted)' }} />
                </div>
                {expandedQA === idx && (
                  <div className="animate-fade-in" style={{ padding: '2rem', backgroundColor: 'var(--bg-primary)', borderTop: '1px dashed var(--glass-border)', color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem' }}>
                    <span style={{ fontWeight: 800, color: 'var(--accent-success)', marginRight: '0.5rem' }}>Academic Answer:</span> {prac.answer}
                  </div>
                )}
              </div>
            )) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No Viva questions uploaded into this module yet.</div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
