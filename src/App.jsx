import React, { createContext } from 'react';
import UseStatePractice from './components/UseStatePractice.jsx';
import UseEffectPractice from './components/useEffectPractice.jsx';
import UserContextPractice from './components/UserContextPractice.jsx';
import LoginContextProvider from './context/LoginContextProvider.jsx';
import UseRefPractice from './components/UseRefPractice.jsx';
import UseReducerPractice from './components/UseReducerPractice.jsx';
import UseLayoutPractice from './components/UseLayoutPractice.jsx';
import UserMemoPractice from './components/UserMemoPractice.jsx';
import UseCallBackPractice from './components/UseCallBackPractice.jsx';
import CustomHookPractice from './components/CustomHookPractice.jsx';

//export const LoginContext = createContext()
const App = () => {
  return (
    // <LoginContext.Provider value={{name:"Shumayl", password: "tyq25@3td5Qgy"}}>

    // <LoginContextProvider>
    <div>
      {/* <UseStatePractice /> */}
      {/* <UseEffectPractice /> */}
      {/* <UserContextPractice /> */}
      {/* <UseRefPractice /> */}
      {/* <UseReducerPractice /> */}
      {/* <UseLayoutPractice /> */}
      {/* <UserMemoPractice /> */}
      {/* <UseCallBackPractice /> */}
      <CustomHookPractice />
    </div>
    // </LoginContextProvider>

    //</LoginContext.Provider>
  );
};

export default App;
