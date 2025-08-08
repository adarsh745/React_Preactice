    import React from 'react';
    import { ToastContainer, toast } from 'react-toastify';
    import 'react-toastify/dist/ReactToastify.css';
    import {MyContext} from './context/Context';
    import { useContext } from 'react';

    function MyComponent() 
    {


      const[data,Dosmthng]=useContext();

      
      const notify = () => toast("Wow so easy!");

      return (
        <div>
          <button onClick={notify}>Show Notification, {data}</button>
          <ToastContainer />
        </div>
      );
    }

    export default MyComponent;


  
  