import React from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/DoctorProfilePage.css";

class DoctorProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      doctor: null
    };
  }

  componentDidMount() {
    const { id } = this.props;
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        const doctor = data.find((doc) => doc.id === parseInt(id));
        this.setState({ doctor });
      });
  }

  render() {
    const { doctor } = this.state;
    if (!doctor) return <div>Loading...</div>;

    return (
      <div className="profile-page">
        <img src={doctor.image} alt={doctor.name} className="profile-image" />
        <h2>{doctor.name}</h2>
        <p><strong>Specialization:</strong> {doctor.specialization}</p>
        <p>
          <strong>Status:</strong>{" "}
          <span className={doctor.available ? "available" : "unavailable"}>
            {doctor.available ? "Available" : "Not Available"}
          </span>
        </p>
        <h4>Availability:</h4>
        <ul>
          {doctor.availability.map((slot, index) => (
            <li key={index}>{new Date(slot).toLocaleString()}</li>
          ))}
        </ul>
        <Link to={`/book/${doctor.id}`} className="book-button">
          Book Appointment
        </Link>
      </div>
    );
  }
}

function DoctorProfilePage() {
  const { id } = useParams();
  return <DoctorProfile id={id} />;
}

export default DoctorProfilePage;
