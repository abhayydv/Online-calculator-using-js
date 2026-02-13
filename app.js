function add(val) {
    ansbox.value += val;
}
function calc() {
    ansbox.value = eval(ansbox.value);
}
function Delete() {
    let currVal = document.getElementById("ansbox").value;
    let myVal = currVal.slice(0, currVal.length - 1);
    document.getElementById("ansbox").value = myVal;
}