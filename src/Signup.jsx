import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function signUpUser(name,email, password) {
  
  if (!email.includes('@')) {
    return { success: false, message: 'Invalid email address.' };
  }
  if (password.length < 6) {
    return { success: false, message: 'Password must be at least 6 characters.' };
  }
  
  return { success: true, message: 'Account created.' };
}

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!name||!email || !password) {
      setMessage('Please fill in all fields.');
      return;
    }

    
    const result = signUpUser(name,email, password);

    if (result.success) {
      setMessage(result.message);
      
      navigate('/quiz');
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className='signup'>
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className='input' required></input><br></br><br></br>
        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className='input' required/><br></br><br></br>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className='input' required/><br></br><br></br>
          
         
          
         
        
        <button type="submit">Sign Up</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default SignUp;
