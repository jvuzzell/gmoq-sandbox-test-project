document.querySelector("#hello").addEventListener("click", () => {
  document.querySelector("p").textContent = "You just ran JavaScript!";
  console.log("Hello from your project");
});