import Dashboard from "./components/Dashboard"
const user = {
  name: "Manaswi",
  age: 22,
  role: "Developer"
};


const App = () => {
  return (
   <Dashboard user={user} />
  )
}

export default App