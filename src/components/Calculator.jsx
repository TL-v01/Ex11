function Calculator({ firstValue, secondValue, operator, result, onFirstChange, onSecondChange, onOperatorChange, onCompute }) {
  return (
    <section className="card">
      <h2>2. Create a calculator</h2>
      <form className="calculator" onSubmit={onCompute}>
        <label>
          First:
          <input type="number" value={firstValue} onChange={onFirstChange} />
        </label>

        <label>
          Second:
          <input type="number" value={secondValue} onChange={onSecondChange} />
        </label>

        <label>
          Operator:
          <select value={operator} onChange={onOperatorChange}>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>
        </label>

        <div className="button-row">
          <button type="submit">Compute</button>
        </div>

        <label className="result-label">
          Result:
          <input type="text" value={result} readOnly placeholder="0" />
        </label>
      </form>
    </section>
  )
}

export default Calculator;
