
if (window.location.pathname.includes("index.html")) {

  var name = window.prompt("اكتب اسمك");

  if (name) {
    name = name.trim();
    window.alert("أهلا بك يا " + name);
  }

}
window.onblur = () => {
  document.title = "ودع عيلتك يا  " + name;
}
window.onfocus = () => {
  document.title = "أهلا بك يا " + name ;
}