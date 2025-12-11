// import { useState } from 'react'
import ExpenseDate from '../Expense/ExpenseDate'
import Card from '../UI/Card'
import './ExpenseItem.css'

function ExpenseItem(props){
    //  const [title, setTitle] = useState(props.title)
    //  const clickHandler = () =>{
    //      setTitle('changed')
    //       console.log(title)
    // }
    return(
        <Card className='expense-item'>
            <ExpenseDate date={props.date}/>
            <div className='expense-item__description'>
                <h2>{props.title}</h2>
                <div className="expense-item-price">${props.price}</div>
            </div>
            {/* <button className='change-button' onClick={clickHandler}>Change Title</button> */}
        </Card>
    )
}

export default ExpenseItem