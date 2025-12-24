const students = [
  {
    id: 1,
    fullName: 'Алексей Смирнов',
    image: 'https://randomuser.me/api/portraits/men/12.jpg',
    group: 'ПИ-21-1',
    year: 2,
    gpa: 3.8,
    email: 'a.smirnov21@university.example',
    phone: '+7 (495) 123-45-67',
    address: 'Москва, ул. Тверская, д. 7, кв. 12',
    birthDate: '2002-04-18',
    courses: [
      { name: 'Алгоритмы и структуры данных', grade: 'A-' },
      { name: 'Дискретная математика', grade: 'B+' },
      { name: 'Операционные системы', grade: 'B' },
      { name: 'Базы данных', grade: 'A' }
    ]
  },
  {
    id: 2,
    fullName: 'Ольга Иванова',
    image: 'https://randomuser.me/api/portraits/women/21.jpg',
    group: 'ПИ-21-2',
    year: 3,
    gpa: 4.2,
    email: 'olga.ivanova@uni.example',
    phone: '+7 (812) 555-23-10',
    address: 'Санкт-Петербург, Невский пр., д. 45, кв. 3',
    birthDate: '2001-11-02',
    courses: [
      { name: 'Веб-разработка', grade: 'A' },
      { name: 'UI/UX дизайн', grade: 'A-' },
      { name: 'Сети', grade: 'B+' }
    ]
  },
  {
    id: 3,
    fullName: 'Марина Кузнецова',
    image: 'https://randomuser.me/api/portraits/women/32.jpg',
    group: 'ПИ-22-1',
    year: 1,
    gpa: 3.1,
    email: 'm.kuznetsova22@students.example',
    phone: '+7 (495) 987-65-43',
    address: 'Москва, ул. Лесная, д. 10, кв. 5',
    birthDate: '2004-06-30',
    courses: [
      { name: 'Математика для информатики', grade: 'B' },
      { name: 'Программирование 1', grade: 'B+' },
      { name: 'Физическая культура', grade: 'A' }
    ]
  },
  {
    id: 4,
    fullName: 'Дмитрий Петров',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    group: 'ПИ-21-1',
    year: 2,
    gpa: 2.9,
    email: 'd.petrov@uni.example',
    phone: '+7 (495) 222-10-11',
    address: 'Москва, ул. Академика Королёва, д. 14',
    birthDate: '2002-12-09',
    courses: [
      { name: 'Физика', grade: 'C+' },
      { name: 'Теория вероятностей', grade: 'B-' },
      { name: 'Программирование 2', grade: 'B' }
    ]
  },
  {
    id: 5,
    fullName: 'Екатерина Морозова',
    image: 'https://randomuser.me/api/portraits/women/15.jpg',
    group: 'ПИ-20-1',
    year: 4,
    gpa: 4.4,
    email: 'k.morozova@faculty.example',
    phone: '+7 (495) 333-77-88',
    address: 'Москва, пр. Мира, д. 101, кв. 22',
    birthDate: '2000-02-27',
    courses: [
      { name: 'Искусственный интеллект', grade: 'A' },
      { name: 'Машинное обучение', grade: 'A' },
      { name: 'Компьютерное зрение', grade: 'A-' }
    ]
  },
  {
    id: 6,
    fullName: 'Николай Фёдоров',
    image: 'https://randomuser.me/api/portraits/men/68.jpg',
    group: 'ПИ-22-2',
    year: 1,
    gpa: 2.4,
    email: 'n.fedorov22@students.example',
    phone: '+7 (921) 444-12-90',
    address: 'Санкт-Петербург, ул. Пушкина, д. 3',
    birthDate: '2004-09-14',
    courses: [
      { name: 'Введение в программирование', grade: 'C' },
      { name: 'Математика', grade: 'C+' }
    ]
  },
  {
    id: 7,
    fullName: 'Светлана Романова',
    image: 'https://randomuser.me/api/portraits/women/56.jpg',
    group: 'ПИ-20-2',
    year: 4,
    gpa: 3.6,
    email: 's.romanova@uni.example',
    phone: '+7 (495) 777-19-01',
    address: 'Москва, ул. Новая Басманная, д. 8',
    birthDate: '1999-08-05',
    courses: [
      { name: 'Проектирование ПО', grade: 'B+' },
      { name: 'Менеджмент проектов', grade: 'A-' },
      { name: 'Безопасность', grade: 'B' }
    ]
  },
  {
    id: 8,
    fullName: 'Ирина Николаева',
    image: 'https://randomuser.me/api/portraits/women/80.jpg',
    group: 'ПИ-21-2',
    year: 3,
    gpa: 3.95,
    email: 'irina.nikolaeva@students.example',
    phone: '+7 (812) 666-55-44',
    address: 'Санкт-Петербург, ул. Рылеева, д. 12',
    birthDate: '2001-05-21',
    courses: [
      { name: 'Базы данных', grade: 'A' },
      { name: 'Анализ данных', grade: 'A' },
      { name: 'Статистика', grade: 'A-' }
    ]
  },
  {
    id: 9,
    fullName: 'Павел Орлов',
    image: 'https://randomuser.me/api/portraits/men/3.jpg',
    group: 'ПИ-22-1',
    year: 1,
    gpa: 3.2,
    email: 'p.orlov22@students.example',
    phone: '+7 (495) 888-01-02',
    address: 'Москва, ул. Большая Ордынка, д. 21',
    birthDate: '2004-01-12',
    courses: [
      { name: 'Основы инженерии', grade: 'B' },
      { name: 'Численные методы', grade: 'B-' }
    ]
  },
  {
    id: 10,
    fullName: 'Анна Лебедева',
    image: 'https://randomuser.me/api/portraits/women/5.jpg',
    group: 'ПИ-20-1',
    year: 4,
    gpa: 4.5,
    email: 'anna.lebedeva@faculty.example',
    phone: '+7 (495) 101-22-33',
    address: 'Москва, Ленинский пр., д. 50, кв. 11',
    birthDate: '1999-03-03',
    courses: [
      { name: 'Компьютерная графика', grade: 'A' },
      { name: 'Мультимедиа', grade: 'A' },
      { name: 'Визуализация данных', grade: 'A' }
    ]
  },
  {
    id: 11,
    fullName: 'Сергей Попов',
    image: 'https://randomuser.me/api/portraits/men/25.jpg',
    group: 'ПИ-21-1',
    year: 2,
    gpa: 3.55,
    email: 's.popov21@university.example',
    phone: '+7 (495) 404-55-66',
    address: 'Москва, ул. Золоторожский Вал, д. 6',
    birthDate: '2002-07-19',
    courses: [
      { name: 'Сети и телеком', grade: 'B+' },
      { name: 'Безопасность данных', grade: 'B' },
      { name: 'Операционные системы', grade: 'B+' }
    ]
  },
  {
    id: 12,
    fullName: 'Оксана Фёдорова',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    group: 'ПИ-22-2',
    year: 1,
    gpa: 2.7,
    email: 'oksana.fedorova@students.example',
    phone: '+7 (921) 909-33-21',
    address: 'Санкт-Петербург, пр. Скорины, д. 2',
    birthDate: '2004-10-28',
    courses: [
      { name: 'Введение в ИТ', grade: 'C+' },
      { name: 'Английский для ИТ', grade: 'B-' }
    ]
  },
  {
    id: 13,
    fullName: 'Виктор Ковалёв',
    image: 'https://randomuser.me/api/portraits/men/77.jpg',
    group: 'ПИ-21-2',
    year: 3,
    gpa: 3.45,
    email: 'v.kovalev@uni.example',
    phone: '+7 (495) 212-88-77',
    address: 'Москва, ул. Садовая, д. 2',
    birthDate: '2001-02-16',
    courses: [
      { name: 'Статистика', grade: 'B+' },
      { name: 'Анализ алгоритмов', grade: 'B' },
      { name: 'Оптимизация', grade: 'B-' }
    ]
  },
  {
    id: 14,
    fullName: 'Татьяна Орлова',
    image: 'https://randomuser.me/api/portraits/women/66.jpg',
    group: 'ПИ-20-2',
    year: 4,
    gpa: 3.75,
    email: 't.orlova@faculty.example',
    phone: '+7 (495) 303-44-55',
    address: 'Москва, ул. Чистые пруды, д. 9',
    birthDate: '1999-12-01',
    courses: [
      { name: 'Человеко-компьютерное взаимодействие', grade: 'A-' },
      { name: 'Пользовательские исследования', grade: 'B+' }
    ]
  },
  {
    id: 15,
    fullName: 'Анастасия Романовa',
    image: 'https://randomuser.me/api/portraits/women/9.jpg',
    group: 'ПИ-22-1',
    year: 1,
    gpa: 3.05,
    email: 'anastasia.romanova@students.example',
    phone: '+7 (495) 909-00-11',
    address: 'Москва, ул. Пречистенка, д. 18',
    birthDate: '2004-04-06',
    courses: [
      { name: 'Психология', grade: 'B' },
      { name: 'Социальные науки', grade: 'B-' }
    ]
  }
];

export default students;
