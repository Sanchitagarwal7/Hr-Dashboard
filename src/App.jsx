import { BrowserRouter as Router, Routes, Route, Link } from 'react-router';
import { HomePage } from '../components/HomePage';
import { Emp_Page } from '../components/Emp_Page';
import { createContext, useEffect, useState } from 'react';
import employee_data from '../public/mock_data';

const EmpContext = createContext();

function App() {

  const [emp_detail, set_detail] = useState({
    name: null,
    age: null,
    depart: null,
    stars: null
  });

  const [bookmark_arr, update_arr] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered_emp = employee_data.filter((emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <EmpContext.Provider value={{emp_detail, set_detail, bookmark_arr, update_arr, searchQuery, setSearchQuery}}>
        <Router>
          <Routes>
            <Route path='/' element={<HomePage arr={filtered_emp}/>}/>
            <Route path='/employee-data' element={<Emp_Page/>}/>
            <Route path='/bookmarks' element={<HomePage arr={bookmark_arr}/>}/>
          </Routes>
        </Router>
      </EmpContext.Provider>
    </>
  )
}

export default App;
export {EmpContext};
