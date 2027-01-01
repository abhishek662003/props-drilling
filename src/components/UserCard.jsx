import UserDetails  from "./UserDetails"
const UserCard = (props) => {
  return (
    <div className="w-[350px] bg-amber-100 rounded-3xl shadow-2xl p-4">
        <UserDetails user= {props.user} />
    </div>
    


  )
}

export default UserCard