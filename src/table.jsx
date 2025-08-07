import React,{useState} from 'react'

const table = () => {
  const [user, setuser] = useState([{
    name: '',
    phone:'',
    date:'',
    time:'',
    guest:'',
  }])

  const [copy, setcopy] = useState([{}])



  const change = (e) => {
    const { name, value } = e.target
    setuser({ ...user, [name]: value })
  }



   const submit = () => {
     console.log(user)
     copy.push(user)

    setuser({
    name: '',
    phone:'',
    date:'',
    time:'',
    guest:''
  })}
  return (
    <div>
    <div className='container  d-flex justify-content-center '>
      <div className=' border rounded p-4 shadow d-inline-block'>
      <form style={{width:'600px'}} className='form'>
      <div className='row mt-2'> 
      
      <label className='col-4 form-label'>Name</label>
      <div className='col-8'>
      <input className=' form-control' type="text" name='name' value={user.name} onChange={change} required/>
      </div>
      </div>
       <div className='row mt-3'>
      <label className='col-4 form-label'>Phone</label>
      <div className='col-8'>
      <input className=' form-control' type="text" name='phone' value={user.phone} onChange={change} required/>
      </div> 
      </div>
      <div className='row mt-3'>
      <label className='col-4 form-label'>Date</label>
      <div className='col-8'>
      <input className=' form-control' type="date" name='date' value={user.date} onChange={change} required />
      </div> 
      </div>
      <div className='row mt-3'>
      <label className='col-4 form-label '>Time</label>
      <div className='col-8'>
      <input className=' form-control' type="time" name='time' value={user.time} onChange={change} required/>
      </div> 
      </div>
      <div className='row mt-3'>
      <label className='col-4 form-label'>No of guest</label>
      <div className='col-8'>
      <input className=' form-control' type="text" name='guest' value={user.guest} onChange={change} required/>
      </div>
      </div>

      <div className='text-center mt-3'>
      <button className='btn btn-primary'  onClick={submit}>submit</button>
      </div>
      {/* users
      {copy.map(c => <div >
         {c.name} {c.phone} {c.date} {c.time} {c.guest}</div>)} */}

      </form>
      </div>

    </div>


    </div>
  )
}

export default table
