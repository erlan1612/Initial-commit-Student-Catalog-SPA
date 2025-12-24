import React, { useState, useEffect } from 'react';
import students from '../data/students';
import StudentCard from './StudentCard';

const StudentList = () => {
  const [visibleCount, setVisibleCount] = useState(10);
  const [displayed, setDisplayed] = useState([]);

  useEffect(() => {
    setDisplayed(students.slice(0, visibleCount));
  }, [visibleCount]);

  const showMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, students.length));
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Student Catalog</h2>
      <p className="text-muted">Показано {displayed.length} из {students.length} студентов</p>

      <div className="row">
        {displayed.map(s => (
          <StudentCard key={s.id} student={s} />
        ))}
      </div>

      {visibleCount < students.length && (
        <div className="d-flex justify-content-center mt-3">
          <button className="btn btn-primary" onClick={showMore}>Показать еще</button>
        </div>
      )}
    </div>
  );
};

export default StudentList;
