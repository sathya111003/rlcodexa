import { useContext, useState, useMemo } from 'react';
import { DataContext } from '../context';

const useStaffDirectory = ({ students }) => {
  const { batches, sections } = useContext(DataContext);

  const [search, setSearch] = useState('');
  const [filterBatch, setFilterBatch] = useState('');
  const [filterSection, setFilterSection] = useState('');

  const filtered = useMemo(() => {
    let list = students;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        (s.name || '').toLowerCase().includes(q) ||
        (s.id || '').toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q)
      );
    }
    if (filterBatch) {
      list = list.filter(s => s.batchId === filterBatch);
    }
    if (filterSection) {
      list = list.filter(s => s.sectionId === filterSection);
    }
    return list;
  }, [students, search, filterBatch, filterSection]);

  const filteredSections = useMemo(() => {
    if (!filterBatch) return sections;
    return sections.filter(s => s.batchId === filterBatch);
  }, [sections, filterBatch]);

  return {
    search, setSearch,
    filterBatch, setFilterBatch,
    filterSection, setFilterSection,
    filtered,
    batches,
    filteredSections,
  };
};

export default useStaffDirectory;