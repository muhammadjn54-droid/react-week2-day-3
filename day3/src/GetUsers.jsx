import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";

const url = "https://6a06fda9c83ba8ad9b3e4391.mockapi.io/data";

export default function GetUsers() {
  const [users, setUsers] = useState([]);

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);

  const [form, setForm] = useState({
    city: "",
    image: "",
    toursCount: "",
    activitiesCount: "",
  });

  // GET
  async function getUsers() {
    try {
      const { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  // POST
  async function addUser() {
    try {
      await axios.post(url, form);

      setForm({
        city: "",
        image: "",
        toursCount: "",
        activitiesCount: "",
      });

      setOpenAdd(false);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // DELETE
  async function deleteUser(id) {
    try {
      await axios.delete(`${url}/${id}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // OPEN EDIT
  function openEditDialog(user) {
    setSelectedUser(user);

    setForm({
      city: user.city,
      image: user.image,
      toursCount: user.toursCount,
      activitiesCount: user.activitiesCount,
    });

    setOpenEdit(true);
  }

  // PUT
  async function editUser() {
    try {
      await axios.put(`${url}/${selectedUser.id}`, form);

      setOpenEdit(false);

      setForm({
        city: "",
        image: "",
        toursCount: "",
        activitiesCount: "",
      });

      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  // INFO
  function showInfo(user) {
    setSelectedUser(user);
    setOpenInfo(true);
  }

  return (
    <div className="p-6">
      <Button
        variant="contained"
        sx={{ mb: 3 }}
        onClick={() => setOpenAdd(true)}
      >
        Add
      </Button>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map((item) => (
          <div
            key={item.id}
            className="border rounded-2xl overflow-hidden shadow"
          >
            <img
              src={item.image}
              alt={item.city}
              className="w-full h-60 object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold text-lg">{item.city}</h2>

              <p className="text-gray-500">{item.toursCount} Tours</p>

              <p className="text-gray-500 mb-4">
                {item.activitiesCount} Activities
              </p>

              <div className="flex gap-2 flex-wrap">
                <Button variant="outlined" onClick={() => showInfo(item)}>
                  Info
                </Button>

                <Button
                  variant="contained"
                  onClick={() => openEditDialog(item)}
                >
                  Edit
                </Button>

                <Button
                  color="error"
                  variant="contained"
                  onClick={() => deleteUser(item.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD */}

      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add User</DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="City"
            fullWidth
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />

          <TextField
            margin="dense"
            label="Image"
            fullWidth
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <TextField
            margin="dense"
            label="Tours Count"
            fullWidth
            value={form.toursCount}
            onChange={(e) =>
              setForm({
                ...form,
                toursCount: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            label="Activities Count"
            fullWidth
            value={form.activitiesCount}
            onChange={(e) =>
              setForm({
                ...form,
                activitiesCount: e.target.value,
              })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>

          <Button variant="contained" onClick={addUser}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* EDIT */}

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit User</DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="City"
            fullWidth
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />

          <TextField
            margin="dense"
            label="Image"
            fullWidth
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <TextField
            margin="dense"
            label="Tours Count"
            fullWidth
            value={form.toursCount}
            onChange={(e) =>
              setForm({
                ...form,
                toursCount: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            label="Activities Count"
            fullWidth
            value={form.activitiesCount}
            onChange={(e) =>
              setForm({
                ...form,
                activitiesCount: e.target.value,
              })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>

          <Button variant="contained" onClick={editUser}>
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* INFO */}

      <Dialog open={openInfo} onClose={() => setOpenInfo(false)}>
        <DialogTitle>User Info</DialogTitle>

        <DialogContent>
          {selectedUser && (
            <div className="space-y-3">
              <img
                src={selectedUser.image}
                alt={selectedUser.city}
                className="w-full rounded-xl"
              />

              <p>
                <strong>City:</strong> {selectedUser.city}
              </p>

              <p>
                <strong>Tours:</strong> {selectedUser.toursCount}
              </p>

              <p>
                <strong>Activities:</strong> {selectedUser.activitiesCount}
              </p>
            </div>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenInfo(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
