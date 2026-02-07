function CounterFunction(){
    let count=0;
    const increment=()=>{
        count++;
        alert(count);
    };
    return(
        <div>
            <h2>Functional Counter(without state)</h2>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
export default CounterFunction;