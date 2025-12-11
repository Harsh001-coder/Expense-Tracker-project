import Card from '../UI/Card';
import './ExpenseDate.css';

function ExpenseDate(props){
    const month = props.date.toLocaleString('en-US',{month: 'long'})
    const day = props.date.toLocaleString('en-US',{day: '2-digit'})
    const year = props.date.getFullYear();

    return(
        <Card className='expenses-date'>
            <div className='expenses-date__month'>{month}</div>
            <div className='expenses-date__day'>{day}</div>
            <div className='expenses-date__year'>{year}</div>
        </Card>
    )
}

export default ExpenseDate