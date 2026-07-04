import { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { AuthContext, DataContext } from '../context';
import * as quizService from '../shared/services/quizService';

const FALLBACK_QUESTIONS = [
  {
    id: 1,
    question: "Which cryptographic protocol is primarily used for establishing a secure, encrypted shell connection between a client and a remote server?",
    options: [
      { key: "A", text: "Secure Shell (SSH)" },
      { key: "B", text: "Hypertext Transfer Protocol (HTTP)" },
      { key: "C", text: "File Transfer Protocol (FTP)" },
      { key: "D", text: "Simple Mail Transfer Protocol (SMTP)" }
    ],
    answer: "A"
  },
  {
    id: 2,
    question: "In Artificial Intelligence and Machine Learning, which mathematical algorithm is used to calculate gradient updates for weight adjustment in deep neural networks?",
    options: [
      { key: "A", text: "Backpropagation" },
      { key: "B", text: "Bubble Sort" },
      { key: "C", text: "Linear Search" },
      { key: "D", text: "Asymmetric Hashing" }
    ],
    answer: "A"
  },
  {
    id: 3,
    question: "Which transaction property set ensures database transactions are processed reliably, guaranteeing Atomicity, Consistency, Isolation, and Durability?",
    options: [
      { key: "A", text: "ACID Properties" },
      { key: "B", text: "CRUD Operations" },
      { key: "C", text: "BASE Philosophy" },
      { key: "D", text: "REST Conventions" }
    ],
    answer: "A"
  },
  {
    id: 4,
    question: "What type of cyber security threat involves intercepting active communications between two endpoints to eavesdrop on private keys or inject corrupt payload data?",
    options: [
      { key: "A", text: "Man-in-the-Middle (MitM) Attack" },
      { key: "B", text: "Distributed Denial of Service (DDoS)" },
      { key: "C", text: "SQL Code Injection" },
      { key: "D", text: "Social Engineering Phishing" }
    ],
    answer: "A"
  },
  {
    id: 5,
    question: "In computer algorithms, what is the asymptotic worst-case time complexity of searching a target key in a sorted array containing N records using Binary Search?",
    options: [
      { key: "A", text: "O(log N)" },
      { key: "B", text: "O(N)" },
      { key: "C", text: "O(N log N)" },
      { key: "D", text: "O(1)" }
    ],
    answer: "A"
  }
];

const useQuiz = ({ setCurrentPage }) => {
  const quizRootRef = useRef(null);
  const { currentUser, isOnline } = useContext(AuthContext);
  const { updateQuizScore, addActivityLog } = useContext(DataContext);

  const [questions, setQuestions] = useState(FALLBACK_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [globalTimer, setGlobalTimer] = useState(600);
  const [minTimer, setMinTimer] = useState(10);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      if (isOnline) {
        try {
          const data = await quizService.fetchQuizQuestions('ASM001');
          if (data && data.length > 0) {
            const formatted = data.map((q, idx) => ({
              id: q.questionNo || idx + 1,
              question: q.question,
              options: q.options.map((opt, i) => ({
                key: String.fromCharCode(65 + i),
                text: opt
              })),
              answer: String.fromCharCode(65 + q.options.indexOf(q.answer)) || "A",
              rawAnswer: q.answer,
              module: q.module || "Module 1"
            }));
            setQuestions(formatted);
          }
        } catch (error) {
          console.error("Failed to fetch quiz questions:", error);
        }
      }
    };
    fetchQuestions();
    addActivityLog(currentUser?.name || "Student", "student", "QUIZ_START", "Opened Daily Quiz terminal.");
  }, [isOnline]);

  const requestFullScreen = useCallback(() => {}, []);

  useEffect(() => {
    if (!currentUser || currentUser.completedQuiz) {
      setCurrentPage('dashboard');
    }
  }, []);

  useEffect(() => {}, []);
  useEffect(() => {}, [quizFinished, isFullscreen, requestFullScreen]);

  useEffect(() => {
    if (globalTimer <= 0) { handleSubmitQuiz(); return; }
    const interval = setInterval(() => setGlobalTimer(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [globalTimer]);

  useEffect(() => { setMinTimer(10); }, [currentIdx]);
  useEffect(() => {
    if (minTimer <= 0) return;
    const timeout = setTimeout(() => setMinTimer(prev => prev - 1), 1000);
    return () => clearTimeout(timeout);
  }, [minTimer, currentIdx]);

  const handleSelectOption = (optionKey) => {
    setSelectedAnswers(prev => ({ ...prev, [currentIdx]: optionKey }));
  };

  const handleNext = () => {
    if (minTimer > 0) return;
    if (currentIdx < questions.length - 1) setCurrentIdx(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(prev => prev - 1);
  };

  const handleSubmitQuiz = () => {
    if (quizFinished) return;
    setQuizFinished(true);
    let correctCount = 0;
    questions.forEach((q, idx) => {
      const selectedKey = selectedAnswers[idx];
      const selectedOption = q.options.find(o => o.key === selectedKey);
      const selectedText = selectedOption ? selectedOption.text : "";
      if (q.rawAnswer) {
        if (selectedText === q.rawAnswer) correctCount++;
      } else {
        if (selectedKey === q.answer) correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / questions.length) * 100);
    updateQuizScore(finalScore);
    setTimeout(() => setCurrentPage('dashboard'), 2000);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return {
    quizRootRef, currentUser, questions, currentIdx, selectedAnswers,
    globalTimer, minTimer, quizFinished, isFullscreen, formatTime,
    handleSelectOption, handleNext, handlePrev, handleSubmitQuiz,
  };
};

export { FALLBACK_QUESTIONS };
export default useQuiz;
