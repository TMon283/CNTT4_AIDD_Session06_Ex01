import {useEffect, useState} from 'react';
import {api, USER} from './api.js';

const empty = {roomId: '1', owner: USER, title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({roomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: roomId || empty.roomId});
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/api/rooms').then(setRooms, (error) => setMessage(error.message));
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
      setMessage('Đã đặt phòng');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button>Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
