import React, { useState } from 'react';

const Table1 = ({ addBooking }) => {
  const [user, setUser] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guest: '',
  });

  const [copy, setCopy] = useState([]);

  const change = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const submit = (e) => {
    console.log(user);
    e.preventDefault();
    addBooking(user);
    setCopy([...copy, user]);
    setUser({
      name: '',
      phone: '',
      date: '',
      time: '',
      guest: '',
    });
  };

  return (
    <div className="  container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="  border rounded p-4 shadow-lg bg-light" style={{ width: '600px' }}>
        <div className='form-bg'></div>
        <h4 className="text-center mb-4 text-primary">Reservation Table</h4>
        <form  onSubmit={submit}>
          {['name', 'phone', 'date', 'time', 'guest'].map((field, index) => (
            <div className="mb-3 row" key={index}>
              <label className="col-4 col-form-label text-capitalize">{field === 'guest' ? 'No of Guest' : field}</label>
              <div className="col-8">
                <input
                  type={
                    field === 'date'? 'date':
                    field === 'time'? 'time':
                    'text'

                  }
                  name={field}
                  value={user[field]}
                  onChange={change}
                  className="form-control"
                  required
                />
              </div>
            </div>
          ))}

          <div className="text-center">
            <button className="btn btn-primary px-4">Submit</button>
          </div>
        </form>

        
      </div>
    </div>
  );
};

export default Table1;
