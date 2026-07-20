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

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [globalTimer, setGlobalTimer] = useState(600);
  const [minTimer, setMinTimer] = useState(10);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);
  const [rulesAccepted, setRulesAccepted] = useState(false);

  // Initialize questions
  useEffect(() => {
    const fetchQuestions = async () => {
      if (isOnline) {
        try {
          const data = await quizService.fetchQuizQuestions('ASM001');
          if (data && data.length > 0) {
            const formatted = data.map((q, idx) => ({
              id: q.id, // Database ID for verification API
              question: q.question,
              options: q.options.map((opt, i) => ({
                key: String.fromCharCode(65 + i),
                text: opt
              })),
              module: q.module || "Module 1"
            }));
            setQuestions(formatted);
          }
        } catch (error) {
          console.error("Failed to fetch quiz questions:", error);
        }
      } else {
        // Offline mode: Map fallback questions but remove answer fields so they're not exposed in the state
        const sanitizedFallback = FALLBACK_QUESTIONS.map(q => ({
          id: q.id,
          question: q.question,
          options: q.options,
          module: q.module || "Module 1"
        }));
        setQuestions(sanitizedFallback);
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

  // Handle timer auto-submit
  useEffect(() => {
    if (!rulesAccepted) return;
    if (globalTimer <= 0) {
      setQuizFinished(true);
      updateQuizScore(0); // If time runs out, submit with 0 or last correct score
      setTimeout(() => setCurrentPage('dashboard'), 2000);
      return;
    }
    const interval = setInterval(() => setGlobalTimer(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [globalTimer, rulesAccepted]);

  useEffect(() => { setMinTimer(10); }, [currentIdx]);
  useEffect(() => {
    if (!rulesAccepted || minTimer <= 0) return;
    const timeout = setTimeout(() => setMinTimer(prev => prev - 1), 1000);
    return () => clearTimeout(timeout);
  }, [minTimer, currentIdx, rulesAccepted]);

  const verifyAnswer = async (questionId, answerText) => {
    if (isOnline) {
      try {
        const res = await fetch(`http://localhost:5000/api/student/quiz/verify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId, typedAnswer: answerText })
        });
        return await res.json();
      } catch (error) {
        console.error("Verification error:", error);
        return { success: false, message: "Error verifying answer with server." };
      }
    } else {
      // Offline fallback verification
      const q = FALLBACK_QUESTIONS.find(f => f.id === questionId);
      if (q) {
        // In FALLBACK_QUESTIONS, answer is the option key (e.g. "A"). Let's find the text.
        const correctOpt = q.options.find(o => o.key === q.answer);
        const correctText = correctOpt ? correctOpt.text : q.answer;
        const isCorrect = correctText.trim().toLowerCase() === (answerText || '').trim().toLowerCase();
        return { success: true, isCorrect, message: isCorrect ? "Correct!" : "Incorrect answer. Please try again." };
      }
      return { success: false, message: "Question not found in offline data." };
    }
  };

  const handleNext = async () => {
    if (minTimer > 0) return;
    setVerificationError('');
    
    const currentQ = questions[currentIdx];
    const result = await verifyAnswer(currentQ.id, typedAnswer);
    if (!result.success || !result.isCorrect) {
      setVerificationError(result.message || "Incorrect answer. Please try again.");
      return;
    }

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setTypedAnswer('');
    }
  };

  const handlePrev = () => {
    // If they go back, clear verification error but keep current index
    setVerificationError('');
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setTypedAnswer('');
    }
  };

  const handleSubmitQuiz = async () => {
    if (quizFinished) return;
    setVerificationError('');
    
    const currentQ = questions[currentIdx];
    const result = await verifyAnswer(currentQ.id, typedAnswer);
    if (!result.success || !result.isCorrect) {
      setVerificationError(result.message || "Incorrect answer. Please try again.");
      return;
    }

    setQuizFinished(true);
    // Since all answers had to be correct to get here, student gets 100% score
    updateQuizScore(100);
    setTimeout(() => setCurrentPage('dashboard'), 2000);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return {
    quizRootRef, currentUser, questions, currentIdx,
    typedAnswer, setTypedAnswer, verificationError,
    globalTimer, minTimer, quizFinished, isFullscreen, formatTime,
    handleNext, handlePrev, handleSubmitQuiz,
    rulesAccepted, setRulesAccepted,
  };
};

export { FALLBACK_QUESTIONS };
export default useQuiz;
