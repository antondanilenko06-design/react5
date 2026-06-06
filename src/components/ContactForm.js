import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [contacts, setContacts] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  
  const validateForm = () => {
    const newErrors = {};

    
    if (!formData.name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    } else if (!/^[a-zA-Zа-яА-Я\s]+$/.test(formData.name)) {
      newErrors.name = 'Имя должно содержать только буквы';
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен для заполнения';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Введите корректный email адрес';
    }

    
    if (!formData.gender) {
      newErrors.gender = 'Выберите пол';
    }

    
    if (!formData.message.trim()) {
      newErrors.message = 'Сообщение обязательно для заполнения';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Сообщение должно содержать минимум 10 символов';
    } else if (formData.message.length > 500) {
      newErrors.message = 'Сообщение не должно превышать 500 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      
      const newContact = {
        id: Date.now(),
        ...formData,
        date: new Date().toLocaleString()
      };
      
      setContacts([...contacts, newContact]);
      setSubmitted(true);
      
      
      setFormData({
        name: '',
        email: '',
        gender: '',
        message: ''
      });
      
      
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    }
  };

  
  const handleClear = () => {
    setFormData({
      name: '',
      email: '',
      gender: '',
      message: ''
    });
    setErrors({});
  };

  return (
    <div className="contact-app">
      <div className="form-container">
        <h2>Форма обратной связи</h2>
        
        {submitted && (
          <div className="success-message">
            ✓ Форма успешно отправлена!
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {/* Поле Имя */}
          <div className="form-group">
            <label htmlFor="name">Имя:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Введите ваше имя"
              className={errors.name ? 'error-input' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          {/* Поле Email */}
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className={errors.email ? 'error-input' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Радиокнопки для выбора пола */}
          <div className="form-group">
            <label>Пол:</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === 'male'}
                  onChange={handleChange}
                />
                <span>Мужской</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === 'female'}
                  onChange={handleChange}
                />
                <span>Женский</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value="other"
                  checked={formData.gender === 'other'}
                  onChange={handleChange}
                />
                <span>Другой</span>
              </label>
            </div>
            {errors.gender && <span className="error-message">{errors.gender}</span>}
          </div>

          {/* Поле Сообщение */}
          <div className="form-group">
            <label htmlFor="message">Сообщение:</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Введите ваше сообщение..."
              rows="5"
              className={errors.message ? 'error-input' : ''}
            />
            <div className="char-counter">
              {formData.message.length}/500 символов
            </div>
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          {/* Кнопки */}
          <div className="button-group">
            <button type="submit" className="submit-btn">
              Отправить
            </button>
            <button type="button" onClick={handleClear} className="clear-btn">
              Очистить
            </button>
          </div>
        </form>
      </div>

      {/* Таблица с контактами */}
      <div className="table-container">
        <h3>Список контактов ({contacts.length})</h3>
        {contacts.length === 0 ? (
          <p className="empty-table">Нет добавленных контактов</p>
        ) : (
          <table className="contacts-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Имя</th>
                <th>Email</th>
                <th>Пол</th>
                <th>Сообщение</th>
                <th>Дата добавления</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact, index) => (
                <tr key={contact.id}>
                  <td>{index + 1}</td>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>
                    {contact.gender === 'male' && 'Мужской'}
                    {contact.gender === 'female' && 'Женский'}
                    {contact.gender === 'other' && 'Другой'}
                  </td>
                  <td>{contact.message}</td>
                  <td>{contact.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ContactForm;