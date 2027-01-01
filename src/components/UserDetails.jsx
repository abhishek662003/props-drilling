import UserActions from './UserActions.jsx'

const UserDetails = (props) => {
  return (
    <div>
      <p>Name: {props.user.name}</p>
      <p>Age: {props.user.age}</p>
      <p>Role: {props.user.role}</p>

      <UserActions user={props.user} />
    </div>
  )
}

export default UserDetails