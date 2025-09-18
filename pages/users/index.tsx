// pages/users/index.tsx
import { useState } from "react";
import Header from "@/components/layout/Header";
import UserCard from "@/components/common/UserCard";
import UserModal from "@/components/common/UserModal";
import { UserProps, UserData } from "@/interfaces";

interface UsersPageProps {
  posts: UserProps[];
}

const Users: React.FC<UsersPageProps> = ({ posts }) => {
  const [users, setUsers] = useState<UserProps[]>(posts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = (newUser: UserData) => {
    const newUserWithId: UserProps = {
      ...newUser,
      id: users.length + 1,
    };
    setUsers([...users, newUserWithId]);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-4">
        <div className="flex justify-between">
          <h1 className="text-2xl font-semibold">Users</h1>
          <button
            className="bg-green-600 px-4 py-2 rounded-full text-white"
            onClick={() => setIsModalOpen(true)}
          >
            Add User
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          {users.map((user) => (
            <UserCard key={user.id} {...user} />
          ))}
        </div>

        {isModalOpen && (
          <UserModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        )}
      </main>
    </div>
  );
};

export async function getStaticProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const posts = await response.json();

  return {
    props: { posts },
  };
}

export default Users;
