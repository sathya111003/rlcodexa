import { useState, useEffect, useCallback, useMemo, useContext } from 'react';
import { AuthContext } from '../../context';
import * as adminService from '../../shared/services/adminService';
import { useNotification } from '../../context/NotificationContext';

const EMPTY_QUIZ = { assessmentId: '', questionNo: '', question: '', options: '', answer: '', module: '', moduleId: '', marks: 1 };
const EMPTY_CODING = { assessmentId: '', title: '', description: '', difficulty: 'Easy', language: '', testCases: '', module: '', moduleId: '', marks: 10 };

const parseOptions = (str) =>
  String(str || '')
    .split('\n')
    .map((o) => o.trim())
    .filter(Boolean);

const parseTestCases = (str) => {
  const text = String(str || '').trim();
  if (!text) return [];
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed.map((tc) => ({ input: String(tc.input ?? ''), output: String(tc.output ?? tc.expected ?? '') }));
  } catch { /* fall through to line format */ }
  return text.split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = Math.max(line.indexOf('=>'), line.indexOf('|'));
      if (idx === -1) return { input: line, output: '' };
      return { input: line.slice(0, idx).trim(), output: line.slice(idx + 2).trim() };
    });
};

const useAdminQuestionBank = () => {
  const { isOnline } = useContext(AuthContext);
  const { showToast } = useNotification();

  const [type, setType] = useState('quiz');
  const [quizSources, setQuizSources] = useState([]);
  const [codingSources, setCodingSources] = useState([]);
  const [source, setSource] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [quizForm, setQuizForm] = useState(EMPTY_QUIZ);
  const [codingForm, setCodingForm] = useState(EMPTY_CODING);

  const loadSources = useCallback(async () => {
    try {
      const data = await adminService.fetchQuestionSources();
      setQuizSources(data.quizSources || []);
      setCodingSources(data.codingSources || []);
    } catch {
      setQuizSources([]);
      setCodingSources([]);
    }
  }, []);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const data = type === 'quiz'
        ? await adminService.fetchQuizQuestions(source || undefined)
        : await adminService.fetchCodingQuestions(source || undefined);
      setQuestions(data || []);
    } catch {
      setQuestions([]);
    }
    setLoading(false);
  }, [type, source]);

  useEffect(() => {
    if (!isOnline) {
      setQuestions([]);
      setLoading(false);
      return;
    }
    loadSources();
    loadQuestions();
  }, [isOnline, type, source, loadSources, loadQuestions]);

  const sources = useMemo(() => (type === 'quiz' ? quizSources : codingSources), [type, quizSources, codingSources]);

  const resetForm = () => {
    setQuizForm(EMPTY_QUIZ);
    setCodingForm(EMPTY_CODING);
    setEditing(null);
    setShowForm(false);
  };

  const startAdd = () => {
    resetForm();
    setShowForm(true);
  };

  const startEdit = (q) => {
    setEditing(q);
    setShowForm(true);
    if (type === 'quiz') {
      setQuizForm({
        assessmentId: q.assessmentId,
        questionNo: q.questionNo,
        question: q.question,
        options: (q.options || []).join('\n'),
        answer: q.answer,
        module: q.module || '',
        moduleId: q.moduleId || '',
        marks: q.marks || 1,
      });
    } else {
      setCodingForm({
        assessmentId: q.assessmentId,
        title: q.title,
        description: q.description || '',
        difficulty: q.difficulty || 'Easy',
        language: (q.language || []).join(', '),
        testCases: (q.testCases || []).map((tc) => `${tc.input} => ${tc.output}`).join('\n'),
        module: q.module || '',
        moduleId: q.moduleId || '',
        marks: q.marks || 10,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isOnline) return showToast('Offline mode — question bank requires a connection.');
    setSubmitting(true);
    try {
      if (type === 'quiz') {
        const options = parseOptions(quizForm.options);
        if (options.length < 2) {
          showToast('Quiz questions need at least 2 options (one per line).');
          setSubmitting(false);
          return;
        }
        const payload = {
          assessmentId: quizForm.assessmentId,
          questionNo: quizForm.questionNo ? Number(quizForm.questionNo) : undefined,
          question: quizForm.question,
          options,
          answer: quizForm.answer || options[0],
          module: quizForm.module || 'Module 1',
          moduleId: quizForm.moduleId || '',
          marks: Number(quizForm.marks) || 1,
        };
        if (editing) await adminService.updateQuizQuestion(editing.id, payload);
        else await adminService.createQuizQuestion(payload);
      } else {
        const testCases = parseTestCases(codingForm.testCases);
        const language = String(codingForm.language || 'python').split(',').map((l) => l.trim()).filter(Boolean);
        const payload = {
          assessmentId: codingForm.assessmentId,
          title: codingForm.title,
          description: codingForm.description,
          difficulty: codingForm.difficulty,
          language,
          testCases,
          module: codingForm.module || 'Module 1',
          moduleId: codingForm.moduleId || '',
          marks: Number(codingForm.marks) || 10,
        };
        if (editing) await adminService.updateCodingQuestion(editing.codingQuestionId, payload);
        else await adminService.createCodingQuestion(payload);
      }
      showToast(editing ? 'Question updated.' : 'Question added.');
      resetForm();
      await loadQuestions();
      await loadSources();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to save question.');
    }
    setSubmitting(false);
  };

  const handleDelete = async (q) => {
    if (!window.confirm('Delete this question permanently?')) return;
    try {
      if (type === 'quiz') await adminService.deleteQuizQuestion(q.id);
      else await adminService.deleteCodingQuestion(q.codingQuestionId);
      showToast('Question deleted.');
      await loadQuestions();
      await loadSources();
    } catch {
      showToast('Failed to delete question.');
    }
  };

  return {
    type, setType, sources, source, setSource, questions, loading, submitting,
    showForm, editing, startAdd, resetForm, startEdit, handleSubmit, handleDelete,
    quizForm, setQuizForm, codingForm, setCodingForm,
  };
};

export default useAdminQuestionBank;
