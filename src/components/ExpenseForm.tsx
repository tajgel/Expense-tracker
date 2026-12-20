import { useState } from 'react'


type Category = 'groceries' | 'home_utilities' | 'electronics' | 'entertainment'
type Expense = {
    id: string,
    title: string,
    price: number,
    category: Category,
    date: Date
}


function ExpenseForm() {
    const [expenses, setExpenses] = useState<Expense[]>([])
    const [title, setTitle] = useState<string>("")
    const [price, setPrice] = useState<number>(0)
    const [category, setCategory] = useState<Category>("groceries")
    const [date, setDate] = useState<Date>(new Date())

    const CategoryObj: Category[] = ['groceries', 'home_utilities', 'electronics', 'entertainment']


    function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (title === "") {
            alert("Title can't be empty")
        } else if (price < 0) {
            alert("Price can't be lower than 0")
        } else {
            setExpenses((prev) => [...prev, { id: crypto.randomUUID(), title, price: price, category: category, date: date }])
            setTitle("")
            setPrice(0)
            setCategory("groceries")
            setDate(new Date())
        }
    }
    function handleCategoryChange(e: string) {
        if (CategoryObj.includes(e as Category)) {
            setCategory(e as Category)
        }
        console.log(`${date.getDate()}${date.getMonth()}${date.getFullYear()}`)
    }

    return (
        <>
            <form onSubmit={(e) => handleOnSubmit(e)} id='expensesForm' className='w-full h-full bg-blend-color-burn bg-mist-900 text-blue-100'>
                <input value={title} type='text' onChange={e => setTitle(e.target.value)} />
                <input value={price} type='number' placeholder='price' onChange={e => setPrice(Number(e.target.value))} />
                <select value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
                    {CategoryObj.map((e) => (
                        <option value={e} key={"opt" + e}>{e}</option>
                    ))}
                </select>
                <input value={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`} type='date' onChange={e => setDate(new Date(e.target.value))} />
                <button type='submit'>yo</button>
            </form>
        </>
    )
}

export default ExpenseForm