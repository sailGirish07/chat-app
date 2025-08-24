import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";
import "../public/updateChat.css";

export default function UpdateChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ from: "", to: "", msg: "" });

  useEffect(() => {
    api
      .get(`/chats/${id}`)
      .then((res) => {
        const { from, to, msg } = res.data;
        setFormData({ from, to, msg });
      })
      .catch((err) => console.log("Error fetching chat", err));
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .put(`/chats/${id}`, formData)
      .then(() => navigate("/chats"))
      .catch((err) => console.log("Error updating chat", err));
  };

  return (
    <div className="update-chat-form-container">
      <form onSubmit={handleSubmit} className="update-chat-form">
        <label htmlFor="from">
          <b>From:</b>
        </label>
        <input
          type="text"
          name="from"
          value={formData.from}
          onChange={handleChange}
          required
        />
        <label htmlFor="to">
          <b>To:</b>
        </label>
        <input
          type="text"
          name="to"
          value={formData.to}
          onChange={handleChange}
          required
        />
        <label htmlFor="msg">
          <b>Message:</b>
        </label>
        <textarea
          id="msg"
          name="msg"
          value={formData.msg}
          onChange={handleChange}
          rows="6"
          required
        />
        <button type="submit" className="update-chat-btn">
          Update Chat
        </button>
      </form>
    </div>
  );
}
