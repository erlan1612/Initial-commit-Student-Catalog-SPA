import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import students from '../data/students';

const gradeColorClass = (grade) => {
  // If numeric grade
  const num = parseFloat(String(grade).replace(',', '.'));
  if (!isNaN(num)) {
    if (num >= 4) return 'bg-success text-white';
    if (num >= 3) return 'bg-warning text-dark';
    return 'bg-danger text-white';
  }

  // For letter grades map A -> green, B -> yellow, others red
  const g = String(grade).toUpperCase();
  if (g.startsWith('A')) return 'bg-success text-white';
  if (g.startsWith('B')) return 'bg-warning text-dark';
  return 'bg-danger text-white';
};

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find(s => String(s.id) === String(id));

  if (!student) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">Студент не найден.</div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Вернуться к списку</button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card">
            <img src={student.image} className="card-img-top" alt={student.fullName} />
            <div className="card-body text-center">
              <h4 className="card-title">{student.fullName}</h4>
              <p className="mb-0 text-muted">{student.group} · {student.year} курс</p>
              <p className="mt-2"><strong>GPA:</strong> {Number(student.gpa).toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card mb-3">
            <div className="card-body">
              <h5>Контактная информация</h5>
              <p className="mb-1"><strong>Email:</strong> {student.email}</p>
              <p className="mb-1"><strong>Телефон:</strong> {student.phone}</p>
              <p className="mb-1"><strong>Адрес:</strong> {student.address}</p>
              <p className="mb-1"><strong>Дата рождения:</strong> {student.birthDate}</p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h5>Курсы и оценки</h5>
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Курс</th>
                    <th>Оценка</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(student.courses) && student.courses.length > 0 ? (
                    student.courses.map((c, idx) => (
                      <tr key={idx}>
                        <td>{c.name}</td>
                        <td>
                          <span className={`badge ${gradeColorClass(c.grade)}`}>{c.grade}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="text-muted">Курсы отсутствуют</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3">
            <button className="btn btn-secondary" onClick={() => navigate('/')}>Вернуться к списку</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
