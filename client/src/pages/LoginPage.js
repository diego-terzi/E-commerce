import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [mail, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const userData = {
      mail,
      password,
    };
    
    // Funzione per lanciare un evento personalizzato
    function emitLocalStorageChanged() {
      window.dispatchEvent(new CustomEvent('localStorageChanged'));
    }

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        const result = await response.json();
        localStorage.setItem('token', result.token);  // Memorizza il token nel localStorage
        localStorage.setItem('username', result.username);
        if (!result.username) {  // Verifica la presenza del nome utente
          console.error('No username found');
          return; // Interrompe l'esecuzione se non c'è nome utente
        }
        if (!result.token) {  // Verifica la presenza del token
          console.error('No token found');
          return; // Interrompe l'esecuzione se non c'è token
        }
        emitLocalStorageChanged();  // Lancia l'evento personalizzato dopo aver salvato il token
        console.log('Login successful');
        setNotification({ message: 'Login effettuato con successo!', type: 'success' });
        
        // Reindirizza alla pagina /home
        navigate('/');
      } else {
        throw new Error('Login fallito');
      }
    } catch (error) {
      console.error('Login error:', error);
      setNotification({ message: 'Errore nel login: ' + error.message, type: 'error' });
    }
  };

  // Banner
  const Notification = ({ notification }) => {
    if (!notification.message) return null;

    return (
      <div className={`flex items-center p-4 mb-4 text-sm rounded-lg ${notification.type === 'success' ? 'text-green-800 bg-white border-2 border-green-800' : 'text-red-800 bg-white border-2 border-red-800'} dark:bg-white-800 max-w-md mx-auto shadow-lg`} role="alert">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" className="bi bi-info-circle-fill" viewBox="0 0 16 16">
          <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>
        </svg>
        <div style={{ marginLeft: '10px' }}>
          <span className="font-semibold text-lg">{notification.type === 'success' ? 'Successo!  ' : 'Errore!  '}</span> <span className="font-medium">{notification.message}</span>
        </div>
      </div>
    );
  };

  // Faccio sparire il banner dopo 5 secondi
  useEffect(() => {
    const timer = setTimeout(() => {
      if (notification.message) {
        setNotification({ message: '', type: '' });
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification, setNotification]);

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            className="mx-auto h-10 w-auto"
            src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600"
            alt="Your Company"
          />
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                Email address
              </label>
              <div className="mt-2">
                <input
                  value={mail}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                Password
              </label>
              <div className="mt-2 flex items-center justify-between">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="ml-3 text-sm text-gray-600 hover:text-gray-900"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-gray-500">
            Not a member?{' '}
            <a href="/register" className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
              Register here!
            </a>
          </p>
        </div>
      </div>
      <Notification notification={notification} />
    </>
  )
}

export default LoginPage;
