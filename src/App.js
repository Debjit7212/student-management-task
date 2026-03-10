import React, { useState, useEffect } from 'react';
import { Trash2, Edit, Save, Download, Plus, Search } from 'lucide-react';
import * as XLSX from 'xlsx';

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "Debjit", email: "debjit@example.com", age: 25 },
    { id: 2, name: "Rahul", email: "rahul@test.com", age: 22 }
  ]);
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [isEditing, setIsEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.age) {
      alert("Please fill all fields!");
      return;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(formData.email)) {
      alert("Invalid email format!");
      return;
    }

    if (isEditing) {
      setStudents(students.map(s => s.id === isEditing ? { ...formData, id: isEditing } : s));
      setIsEditing(null);
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: '', email: '', age: '' });
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(students);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Students");
    XLSX.writeFile(wb, "Student_Data.xlsx");
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}> Student Table Assignment</h2>
      
      {/* Form Section */}
      <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3>{isEditing ? 'Edit Student' : 'Add New Student'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '10px' }}>
          <input name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} style={{ padding: '8px' }} />
          <input name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} style={{ padding: '8px' }} />
          <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleInputChange} style={{ padding: '8px' }} />
          <button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}>
            {isEditing ? <Save size={18} /> : <Plus size={18} />}
          </button>
        </form>
      </div>

      {/* Search and Export */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <div style={{ position: 'relative' }}>
           <input 
            placeholder="Search by name..." 
            onChange={(e) => setSearchTerm(e.target.value)} 
            style={{ padding: '8px 8px 8px 30px', width: '250px' }}
           />
           <Search size={16} style={{ position: 'absolute', left: '8px', top: '10px', color: '#888' }} />
        </div>
        <button onClick={exportToExcel} style={{ background: '#28a745', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Download size={18} /> Download Excel
        </button>
      </div>

      {/* Table Section */}
      {loading ? <div style={{ textAlign: 'center' }}>Loading Students...</div> : (
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ background: '#333', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Age</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? filteredStudents.map(student => (
              <tr key={student.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '12px' }}>{student.name}</td>
                <td style={{ padding: '12px' }}>{student.email}</td>
                <td style={{ padding: '12px' }}>{student.age}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <button onClick={() => { setIsEditing(student.id); setFormData(student); }} style={{ marginRight: '10px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}><Edit size={18} /></button>
                  <button onClick={() => deleteStudent(student.id)} style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer' }}><Trash2 size={18} /></button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>No students found.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default App;