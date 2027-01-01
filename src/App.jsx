import Dashboard from "./components/Dashboard"
const user = [
  {
    name: "Manaswi",
    age: 22,
    role: "Developer",
    img:"https://scontent.cdninstagram.com/v/t51.82787-19/625092824_17961428049040310_7410689892248281354_n.jpg?_nc_cat=106&ig_cache_key=GNgoQiW2k4Xa0s8-AAphCYgxD9hmbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=EuNCfo4RULsQ7kNvwFOf_ER&_nc_oc=Ado_W7ELHjyv7pJpogfDUROmvfFB7vBcGPMebE7uRNCcYVAuJWaSmivYQ6P1hJt_Bes&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=h-ZFmiOXS3h9495bROd_tw&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQZVK_UlZ0rPIe0LnD79cciVQuHqh7TI13mft2f2ieX6qA&oe=6B3D87FC"
  },
  {
    name: "Abhishek",
    age: 24,
    role: "UI Designer",
    img:"https://scontent.cdninstagram.com/v/t51.82787-19/958136679_18116672951237337_7704249937198791549_n.jpg?_nc_cat=107&ig_cache_key=GGcBHDnZOsWfBF1AAH07j79--upqbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=zKm_vLHZG7EQ7kNvwEnLXLB&_nc_oc=Adqgd3DoqIuezrZEilhT2ae6rydX5Shz_TA1GY0SfK-8h7QUml0VLjp6bUuP9-5Cl_U&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=a8iB_-YQg4-82T_KP0QmrA&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQaOZY7eubnqH9eupGUN38mgbBfxqTJr3RHD_GyyiOdC1w&oe=6B3DBF25"
  },
  {
    name: "Astha",
    age: 21,
    role: "Data Analyst",
    img:"https://scontent.cdninstagram.com/v/t51.82787-19/838628687_18367985806215474_1495586812765434388_n.jpg?_nc_cat=104&ig_cache_key=GE91-DEyCTj1lUFBABRypEFIZMEUbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=9fWM4ZOTbVEQ7kNvwG5rq4q&_nc_oc=AdoGaGeE4m9LuflOQsu8awlMNkEbJKqSICziHZnLgu2O_4npmuapwHZbEj2yOWi-Mf0&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=PlajROSakr5d74Gg1vGguA&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQbGsBo35D6ZUMcXcnRF24ba6kN3zQXU6UKSMpC5cq0LGg&oe=6B3DBBC9"
  }
];


const App = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-8">
    <Dashboard user={user[0]} />
   <Dashboard user={user[1]} />
   <Dashboard user={user[2]} />
   </div>
   
  )
}

export default App