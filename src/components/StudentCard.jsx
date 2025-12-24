import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentCard = ({ student }) => {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const handleClick = () => {
    navigate(`/student/${student.id}`);
  };

  const gpaClass =
    student.gpa >= 4.0 ? 'text-success' : student.gpa >= 3.5 ? 'text-primary' : student.gpa >= 3.0 ? 'text-warning' : 'text-danger';

  return (
    <div className="col-md-6 col-lg-4">
      <div
        className="card mb-3 fade-in"
        onClick={handleClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ transform: hover ? 'translateY(-5px)' : 'none', transition: 'transform .15s ease', cursor: 'pointer' }}
      >
        <img src={student.image} className="card-img-top" alt={student.fullName} />
        <div className="card-body">
          <h5 className="card-title">{student.fullName}</h5>
          <p className="card-text mb-1"><small className="text-muted">{student.group} · {student.year} курс</small></p>
          <p className="card-text"><span className={gpaClass}>GPA: {Number(student.gpa).toFixed(2)}</span></p>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
