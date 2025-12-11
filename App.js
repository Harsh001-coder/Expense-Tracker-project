// import ExpenseItem from "./Components/ExpenseItem";
import Expenses from "./Components/Expense/Expenses"
import NewExpense from "./Components/NewExpense/NewExpense";
import { useState } from "react";

const DUMMY__EXPENSES =[
 {
    id:"e1",
    title:"Bottle",
    price:12.99,
    date: new Date(2024, 2, 23),
  },
  {
    id:"e2",
    title:"A Book",
    price:29.5,
    date:new Date(2025, 7, 28)
  },

  {
    id:"e3",
    title:"phone",
    price: 999.99,
    date: new Date(2024, 5, 15),
  },
  
  {
    id:"e4",
    title:"laptop",
    price: 1999.99,
    date: new Date(2024, 5, 15),
  },
  {
    id:"e5",
    title:"A Mouse",
    price:5.99,
    date: new Date(2025, 5, 7),
  },
]

function App() {
  const [expenses, setexpenses] = useState(DUMMY__EXPENSES)
const dataSentHandler =(expenDataFinal) =>{
  setexpenses((prevExpenses)=>{
    return[
      expenDataFinal,
      ...prevExpenses
    ]
  })
}
  return (
    <div>
      <NewExpense onSentData={dataSentHandler} />
      <Expenses expenses={expenses}/>
    </div>
  );
}

export default App;
