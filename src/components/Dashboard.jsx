import Profile from './Profile.jsx'

const Dashboard = (props) => {
  return (
    <Profile>{props.user}</Profile>
  )
}

export default Dashboard