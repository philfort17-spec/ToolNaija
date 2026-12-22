function calculateProfit() {
    let cost = Number(document.getElementById("cost").value);

    let quantity = Number(document.getElementById("quantity").value);

    let selling = Number(document.getElementById("selling").value);
    
    let profit = (selling - cost) * quantity;

{
    Number(document.getElementById("result") .innerText = "Your profit is $" + profit);
}
     
}
function calculateScore() {
    let score = Number(document.getElementById("score").value);
     
    let post = Number(document.getElementById("post").value);

    let Score = (score * post);
    {
        Number(document.getElementById(result).innerText = "Your score is" + score )
    }
}  