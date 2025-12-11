import { useState } from "react";
import Card from "../UI/Card";
import ExpenseFilter from "./ExpenseFilter";
import './expenses.css';
import ExpensesList from "./ExpensesList";
import ExpenseChart from "./ExpenseChart";

function Expenses(props){
    const[filteredYear, setFilteredYear] = useState('2022')

    const filterChangeHandler = (selectedYear)=>{
        setFilteredYear(selectedYear)
    }

    const filteredExpenses = props.expenses.filter((expense) => {
        return expense.date.getFullYear().toString() === filteredYear
    })
    return(
        <Card className="expenses">
            <ExpenseFilter onChangeFilter={filterChangeHandler} />
            <ExpenseChart expenses={filteredExpenses} />
          <ExpensesList items={filteredExpenses}/>
        </Card>
    )
}

export default Expenses
