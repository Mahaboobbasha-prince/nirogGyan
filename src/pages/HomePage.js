import React from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css";

class HomePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      doctors: [],
      searchTerm: ""
    };
  }

  componentDidMount() {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        this.setState({ doctors: data });
      });
  }

  handleSearch = (event) => {
    this.setState({ searchTerm: event.target.value });
  };

  filterDoctors = () => {
    const { doctors, searchTerm } = this.state;
    if (!searchTerm) return doctors;
    return doctors.filter((doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  render() {
    const filtered = this.filterDoctors();
    return (
      <div className="home-page">
        <h1 className="title">Find a Doctor</h1>
        <input
          type="text"
          placeholder="Search by name..."
          className="search-input"
          value={this.state.searchTerm}
          onChange={this.handleSearch}
        />

        <div className="doctor-list">
          {filtered.map((doc) => (
            <div key={doc.id} className="doctor-card">
              <img src={doc.image} alt={doc.name} className="doctor-image" />
              <h3> {doc.name}</h3>

              <p>{doc.specialization}</p>
              <p className={doc.available ? "available" : "unavailable"}>
                {doc.available ? "Available" : "Not Available"}
              </p>
              <Link to={`/doctor/${doc.id}`} className="view-profile-button">
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default HomePage;
