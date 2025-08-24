import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../public/newchat.css";

export default function NewChat() {
  const [formData, setFormData] = useState({ from: "", to: "", msg: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post("/chats", formData)
      .then(() => {
        setFormData({ from: "", to: "", msg: "" });
        navigate("/chats");
      })
      .catch((err) => console.log("Error while creating a new Chat", err));
  };

  return (
    <div className="new-chat-form-container">
      <form onSubmit={handleSubmit} className="new-chat-form">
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
        <button type="submit" className="add-chat-btn">
          Add Chat
        </button>
      </form>
    </div>
  );
}
