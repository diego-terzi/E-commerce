import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function RegisterPage() {
  const [nome, setFirstName] = useState('');
  const [cognome, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [mail, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const navigate = useNavigate();



  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevenire il comportamento di default del form

    const userData = {
      nome,
      cognome,
      username,
      mail,
      password,
      address
    };

    function emitLocalStorageChanged() {
      window.dispatchEvent(new CustomEvent('localStorageChanged'));
    }

    // Invio dei dati al server
    try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userData)
        });
  
        if (response.ok) {
          const result = await response.json();
          localStorage.setItem('token', result.token);
          localStorage.setItem('username', result.username);

        if (!result.username) {  // Verifica la presenza del nome utente
          console.error('No username found');
          return; // Interrompe l'esecuzione se non c'è nome utente
        }
        if (!result.token) {  // Verifica la presenza del token
          console.error('No token found');
          return; // Interrompe l'esecuzione se non c'è token
        }
          emitLocalStorageChanged();
          console.log('Registration successful');
          setNotification({ message: 'Registrazione avvenuta con successo!', type: 'success' });
          navigate('/');
        } else {
          throw new Error('Failed to register');
        }
      } catch (error) {
        console.error('Registration error:', error);
        setNotification({ message: 'Registrazione fallita: ' + error.message, type: 'error' });
      }
  };

  const Notification = ({ notification }) => {
    if (!notification.message) return null;

    return (
      <div className={`flex items-center p-4 mb-4 text-sm rounded-lg ${notification.type === 'success' ? 'text-green-800 bg-white border-2 border-green-800' : 'text-red-800 bg-white border-2 border-red-800'} dark:bg-white-800 max-w-md mx-auto shadow-lg`} role="alert">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" className="bi bi-info-circle-fill" viewBox="0 0 16 16">
          <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>
        </svg>
        <div style={{ marginLeft: '10px' }}  >
          <span className="font-semibold text-lg">{notification.type === 'success' ? 'Successo!  ' : 'Errore!  '}</span> <span className="font-medium">{notification.message}</span>
        </div>
      </div>
    );
  };

  //faccio sparire il banner dopo 5 secondi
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
      <Notification notification={notification} />
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <img
            className="mx-auto h-10 w-auto"
            src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600"
            alt="Your Company"
          />
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Register your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="first-name" className="block text-sm font-medium leading-6 text-gray-900">
                  Nome
                </label>
                <div className="mt-2">
                  <input
                    value={nome}
                    onChange={(e) => setFirstName(e.target.value)}
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    required
                    className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="flex-1">
                <label htmlFor="last-name" className="block text-sm font-medium leading-6 text-gray-900">
                  Cognome
                </label>
                <div className="mt-2">
                  <input
                    value={cognome}
                    onChange={(e) => setLastName(e.target.value)}
                    id="last-name"
                    name="last-name"
                    type="text"
                    autoComplete="family-name"
                    required
                    className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
                Username
              </label>
              <div className="mt-2">
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                E-mail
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
              <label htmlFor="address" className="block text-sm font-medium leading-6 text-gray-900">
                Indirizzo
              </label>
              <div className="mt-2">
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  className="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default RegisterPage;
