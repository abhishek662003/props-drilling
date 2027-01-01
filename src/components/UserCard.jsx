import UserDetails  from "./UserDetails"
const UserCard = (props) => {
  return (
    <UserDetails>
        <p>Name: {props.user.name}</p>
        <p>Age: {props.user.age}</p>
        <p>Role: {props.user.role}</p>
        
</UserDetails>
  )
}

export default UserCard