import UserActions from './UserActions.jsx'

const UserDetails = (props) => {
  return (
    <div className='mt-4 space-y-2'>
        <img
  src={props.user.img}
  alt="Profile"
  className="w-full h-64 object-cover rounded-2xl"
/>
      <h2 className='text-2xl font-bold text-gray-900'>Name: {props.user.name}</h2>
      <p className='text-xl text-gray-500'>{props.user.age} years old</p>
      <p className='text-xm font-medium text-blue-600'>{props.user.role}</p>

      <UserActions user={props.user} />
    </div>
  )
}

export default UserDetails