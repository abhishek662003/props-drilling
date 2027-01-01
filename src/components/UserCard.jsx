const UserCard = (props) => {
  return (
    <div>
        <p>{props.user.name}</p>
        <p>{props.user.age}</p>
        <p>{props.user.role}</p>
  
</div>
  )
}

export default UserCard