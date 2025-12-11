import React from 'react';
import ExpenseFrom from './ExpenseFrom';
import './NewExpense.css';

const NewExpense = (props) => {
  const addDataHandler =(expenseData)=>{
   const finalData={
    id: Math.random().toString(),
    ...expenseData
   }
   props.onSentData(finalData)
  }
  return (
    <div className='new-expense'>
        <ExpenseFrom onAddExpense={addDataHandler}/>
    </div>
  )
}

export default NewExpense