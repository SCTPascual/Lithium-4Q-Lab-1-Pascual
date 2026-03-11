const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let student = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${student}!`;

    let juice= PARAMS.get("juice");
    document.getElementById("juice").innerText = `the amount of juice you have picked is ${juice}`;

     let eggs= PARAMS.get("eggs");
    document.getElementById("eggs").innerText = `the amount of eggs you have picked is ${eggs}`;

    let money= PARAMS.get("money");
    document.getElementById("money").innerText = `the amount of money you have is ${money}`;

    let total = ((20)*juice) + ((12)*eggs);
    
    let change = (money-total);
    
    
    document.getElementById("total").innerText = `The total cost are ${total}`;
    if (change < 0){
        change = Math.abs(change);

        document.getElementById("change").innerText = `You need ${change}pesos more`;
    }else if(money>total){
    document.getElementById("change").innerText = `Your change is ${change}`;
    }
}