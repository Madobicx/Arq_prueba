"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Plus, Trash2, Mail, User, Lock, Eye, EyeOff } from "lucide-react"
import { registerUser } from "@/actions/users"
import { toast } from "react-toastify"

interface UserInterface {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
}
interface Props {
  users: any[];
  token: string;
}

export function UserManagement({ users: initialUsers, token }: Props) {
  const [users, setUsers] = useState<UserInterface[]>(initialUsers);

  const [showAddForm, setShowAddForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "" })
  const [showPassword, setShowPassword] = useState(false)

  const handleAddUser = async () => {
    if (newUser.name && newUser.email && newUser.password) {
      const data = await registerUser(newUser, token);
      if (data.ok) {
        const user: UserInterface = {
          id: Date.now().toString(),
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          createdAt: new Date().toISOString().split("T")[0],
        }
        setUsers([...users, user])
        setNewUser({ name: "", email: "", password: "", role: "" })
        setShowAddForm(false)

        toast.success("Usuario agregado correctamente", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        return;
      }else{
        toast.error("Error al agregar usuario", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
      }
    }
  }

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((user) => user.id !== id))
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">User Management</h2>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-white/20 hover:bg-white/30 text-white border border-white/20 rounded-xl w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {showAddForm && (
        <Card className="bg-black/20 border-white/10 p-4 sm:p-6">
          <h3 className="text-lg font-medium text-white mb-4">Add New User</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                placeholder="Full Name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 pl-10 rounded-xl"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                type="email"
                placeholder="Email Address"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 pl-10 rounded-xl"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 pl-10 pr-10 rounded-xl"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="bg-black/20 border border-white/10 text-white rounded-xl px-3 py-2 h-10"
            >
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4">
            <Button
              onClick={handleAddUser}
              className="bg-green-500/20 hover:bg-green-500/30 text-green-200 border border-green-500/30 rounded-xl"
            >
              Add User
            </Button>
            <Button
              onClick={() => setShowAddForm(false)}
              className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-200 border border-gray-500/30 rounded-xl"
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user.id} className="bg-black/20 border-white/10 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 sm:w-6 sm:h-6 text-white/60" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-medium truncate">{user.name}</h3>
                  <p className="text-white/60 text-sm truncate">{user.email}</p>
                  <p className="text-white/40 text-xs">Created: {user.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end space-x-2 sm:space-x-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs whitespace-nowrap ${user.role === "Admin"
                    ? "bg-blue-500/20 text-blue-200 border border-blue-500/30"
                    : "bg-green-500/20 text-green-200 border border-green-500/30"
                    }`}
                >
                  {user.role}
                </span>
                <Button
                  size="sm"
                  onClick={() => handleDeleteUser(user.id)}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 rounded-lg flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
