document.getElementsByClassName("btn")[1] .onclick = function(){
    this.innerHTML = "this is a secret messege on innerText";
}

function showName() {
    let name =
    document.getElementById("name").value;

    alert(name)
}
