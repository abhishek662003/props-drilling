import UserDetails  from "./UserDetails"
const UserCard = (props) => {
  return (
    <div className="w-[350px] bg-white rounded-3xl shadow-lg p-4">
        <UserDetails user= {props.user} />
    </div>
    


  )
}

export default UserCard