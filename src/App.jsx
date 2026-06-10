import { useState } from 'react'
import './App.css'
import TodoList from './components/TodoList.jsx'
import Calculator from './components/Calculator.jsx'
import SearchFilter from './components/SearchFilter.jsx'

function App() {
  const [newTodo, setNewTodo] = useState('')
  const [todos, setTodos] = useState(['React'])
  const [searchTerm, setSearchTerm] = useState('')
  const items = ['React', 'NodeJs', 'MongoDB', 'Express', 'Angular', 'VueJs']
  const [firstValue, setFirstValue] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState('')

  const handleAddTodo = event => {
    event.preventDefault()
    const trimmed = newTodo.trim()
    if (!trimmed) return
    setTodos(prev => [...prev, trimmed])
    setNewTodo('')
  }

  const handleDeleteTodo = index => {
    setTodos(prev => prev.filter((_, i) => i !== index))
  }

  const handleCompute = event => {
    event.preventDefault()
    const a = Number(firstValue)
    const b = Number(secondValue)

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Invalid input')
      return
    }

    let computed = ''
    if (operator === '+') computed = a + b
    else if (operator === '-') computed = a - b
    else if (operator === '*') computed = a * b
    else if (operator === '/') computed = b === 0 ? 'Cannot divide by zero' : a / b

    setResult(String(computed))
  }

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Exercise 11: React Component</h1>
        <p>Build a todo list, calculator, and search filter in React.</p>
      </header>

      <TodoList
        newTodo={newTodo}
        todos={todos}
        onNewTodoChange={event => setNewTodo(event.target.value)}
        onAddTodo={handleAddTodo}
        onDeleteTodo={handleDeleteTodo}
      />

      <Calculator
        firstValue={firstValue}
        secondValue={secondValue}
        operator={operator}
        result={result}
        onFirstChange={event => setFirstValue(event.target.value)}
        onSecondChange={event => setSecondValue(event.target.value)}
        onOperatorChange={event => setOperator(event.target.value)}
        onCompute={handleCompute}
      />

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={event => setSearchTerm(event.target.value)}
        filteredItems={filteredItems}
      />
    </main>
  )
}

export default App