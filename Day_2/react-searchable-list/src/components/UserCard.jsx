function UserCard({ user }) {
  return (
    <div className="user-card">

      <div className="user-avatar">
        {user.name.charAt(0)}
      </div>

      <h3>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>City:</strong> {user.address.city}
      </p>

      <p>
        <strong>Company:</strong> {user.company.name}
      </p>

    </div>
  );
}

export default UserCard;