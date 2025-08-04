import React from "react";
import { useParams } from "react-router-dom";
import "../styles/BookAppointmentPage.css";

class AppointmentForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      patientName: "",
      email: "",
      dateTime: "",
      submitted: false
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const { submitted, patientName, email, dateTime } = this.state;
    if (submitted) {
      return (
        <div className="confirmation">
          <h2>Appointment Confirmed!</h2>
          <p><strong>Name:</strong> {patientName}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Date & Time:</strong> {new Date(dateTime).toLocaleString()}</p>
        </div>
      );
    }

    return (
      <form className="appointment-form" onSubmit={this.handleSubmit}>
        <h2>Book Appointment</h2>
        <label>
          Patient Name:
          <input
            type="text"
            name="patientName"
            required
            value={patientName}
            onChange={this.handleChange}
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={this.handleChange}
          />
        </label>
        <label>
          Date & Time:
          <input
            type="datetime-local"
            name="dateTime"
            required
            value={dateTime}
            onChange={this.handleChange}
          />
        </label>
        <button type="submit">Confirm Appointment</button>
      </form>
    );
  }
}

function BookAppointmentPage() {
  const { id } = useParams(); // Can be used if doctor-specific data is needed
  return <AppointmentForm doctorId={id} />;
}

export default BookAppointmentPage;
