let x = 0;
let array = Array();
function add_element_to_array() {
    array[x] = document.getElementById("txtValue").value;
    alert("Element: " + array[x] + " Added at index " + (x + 1));
    x++;
    document.getElementById("txtValue").value = "";
}
function display_array() {
    let e = "<hr>";
    for (let i = 0; i < array.length; i++) {
        e += "Element " + (i + 1) + " = " + array[i] + "<br>";
    }
    document.getElementById("result").innerHTML = e;
}
function clearData() {
    array = [];
    x = 0;
    document.getElementById("result").innerHTML = "";
    document.getElementById("txtValue").value = "";
}