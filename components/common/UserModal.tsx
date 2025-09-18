// components/common/UserModal.tsx
import { useState } from "react";
import { UserData, UserModalProps } from "@/interfaces";

const UserModal: React.FC<UserModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<UserData>({
    name: "",
    username: "",
    email: "",
    address: {
      street: "",
      suite: "",
      city: "",
      zipcode: "",
      geo: { lat: "", lng: "" },
    },
    phone: "",
    website: "",
    company: {
      name: "",
      catchPhrase: "",
      bs: "",
    },
  });

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: string,
    parent?: string
  ) => {
    if (parent) {
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof UserData],
          [field]: e.target.value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    }
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Add New User</h2>

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-2 rounded"
          value={formData.name}
          onChange={(e) => handleChange(e, "name")}
        />

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="border p-2 w-full mb-2 rounded"
          value={formData.username}
          onChange={(e) => handleChange(e, "username")}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-2 rounded"
          value={formData.email}
          onChange={(e) => handleChange(e, "email")}
        />

        {/* Phone */}
        <input
          type="text"
          placeholder="Phone"
          className="border p-2 w-full mb-2 rounded"
          value={formData.phone}
          onChange={(e) => handleChange(e, "phone")}
        />

        {/* Website */}
        <input
          type="text"
          placeholder="Website"
          className="border p-2 w-full mb-2 rounded"
          value={formData.website}
          onChange={(e) => handleChange(e, "website")}
        />

        {/* Company */}
        <input
          type="text"
          placeholder="Company Name"
          className="border p-2 w-full mb-2 rounded"
          value={formData.company.name}
          onChange={(e) => handleChange(e, "name", "company")}
        />

        <div className="flex justify-end mt-4 space-x-2">
          <button
            className="px-4 py-2 bg-gray-400 text-white rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-green-600 text-white rounded"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
