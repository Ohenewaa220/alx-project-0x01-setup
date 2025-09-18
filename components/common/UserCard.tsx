// components/common/UserCard.tsx
import { UserProps } from "@/interfaces";

const UserCard: React.FC<UserProps> = ({
  id,
  name,
  username,
  email,
  address,
  phone,
  website,
  company,
}) => {
  return (
    <div className="max-w-md mx-auto my-6 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300">
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-sm text-gray-500">@{username}</p>

      <div className="mt-3 text-gray-700">
        <p>
          <span className="font-semibold">Email:</span> {email}
        </p>
        <p>
          <span className="font-semibold">Phone:</span> {phone}
        </p>
        <p>
          <span className="font-semibold">Website:</span>{" "}
          <a
            href={`http://${website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            {website}
          </a>
        </p>
      </div>

      <div className="mt-3">
        <p className="font-semibold">Company:</p>
        <p className="text-gray-600">{company.name}</p>
        <p className="text-sm italic text-gray-500">
          "{company.catchPhrase}"
        </p>
      </div>

      <div className="mt-3 text-sm text-gray-600">
        <p>
          <span className="font-semibold">Address:</span> {address.suite},{" "}
          {address.street}, {address.city}, {address.zipcode}
        </p>
      </div>

      <div className="mt-4 text-xs text-gray-400">User ID: {id}</div>
    </div>
  );
};

export default UserCard;
