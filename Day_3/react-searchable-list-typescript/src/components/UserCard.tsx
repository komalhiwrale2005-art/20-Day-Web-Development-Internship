import type { User } from "../types/user";

// Define component props
interface UserCardProps {
  user: User;
}

function UserCard({ user }: UserCardProps) {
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