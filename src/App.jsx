
import React, { useState, useEffect } from "react";
import "./App.css";

const initialBookings = [
  {
    id: "20261127001",
    service: "Home Cleaning",
    vendor: "CleanPro Services",
    date: "27 Nov 2026",
    time: "10:00 AM - 11:00 AM",
    address: "Sai Kumar, Tadepalligudem, AP - 534101",
    amount: 798,
    status: "In Progress",
    icon: "🧹",
    addons: ["Carpet Cleaning"],
    created: "09:15 AM",
    accepted: "09:30 AM"
  },
  {
    id: "20261126002",
    service: "AC Service",
    vendor: "Quick Fix Services",
    date: "26 Nov 2026",
    time: "02:00 PM - 03:30 PM",
    address: "Tadepalligudem, Andhra Pradesh",
    amount: 799,
    status: "Confirmed",
    icon: "❄️",
    addons: [],
    created: "08:15 AM",
    accepted: "08:30 AM"
  },
  {
    id: "20261125003",
    service: "Plumbing Service",
    vendor: "FixIt Experts",
    date: "25 Nov 2026",
    time: "11:00 AM - 12:00 PM",
    address: "Tadepalligudem, Andhra Pradesh",
    amount: 599,
    status: "Completed",
    icon: "🔧",
    addons: [],
    created: "09:00 AM",
    accepted: "09:15 AM"
  }
];

const services = [
  { name: "Home Cleaning", price: 499, duration: "1 hr", icon: "🧹", description: "Professional home cleaning service" },
  { name: "AC Service", price: 799, duration: "1.5 hr", icon: "❄️", description: "AC installation and repair" },
  { name: "Plumbing Service", price: 599, duration: "1 hr", icon: "🔧", description: "Professional plumbing solutions" },
  { name: "Sofa Cleaning", price: 699, duration: "1 hr", icon: "🛋️", description: "Deep sofa cleaning service" },
  { name: "Carpet Cleaning", price: 499, duration: "1 hr", icon: "🧽", description: "Carpet washing and cleaning" }
];

const vendors = [
  { name: "CleanPro Services", rating: 4.8, reviews: 245, distance: "2 km", icon: "👨🏻‍🔧" },
  { name: "Quick Clean", rating: 4.6, reviews: 180, distance: "3 km", icon: "👩🏻‍🔧" },
  { name: "Fresh Home Care", rating: 4.7, reviews: 120, distance: "4 km", icon: "👨🏻‍🔧" }
];

const initialReviews = [
  { id: 1, name: "Priya Sharma", service: "Home Cleaning", date: "25 Nov 2026", rating: 5, comment: "Excellent service! Very professional and on time. Highly recommended.", reply: "Thank you so much for your kind words!" },
  { id: 2, name: "Rahul Mehta", service: "AC Service", date: "24 Nov 2026", rating: 4, comment: "Good service. Technician was polite, but took a bit more time.", reply: "" },
  { id: 3, name: "Sneha Reddy", service: "Sofa Cleaning", date: "22 Nov 2026", rating: 5, comment: "Very good service. Sofa looks brand new!", reply: "Glad you liked our service. Thank you!" }
];

const money = amount =>
  "₹" + Number(amount).toLocaleString("en-IN");

function getSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function Status({ value }) {
  return (
    <span className={"status status-" + value.toLowerCase().replaceAll(" ", "-")}>
      {value}
    </span>
  );
}

function Stars({ rating = 5 }) {
  return (
    <span className="stars">
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

// HEADER: Name and photo both update automatically
function Header({ photo, name }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(n => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="topbar">
      <div className="topbar-left">
        ServiceHub <span>| Book • Relax • Enjoy</span>
      </div>

      <div className="topbar-right">
        <span className="notification-icon">
          ♧ <sup>3</sup>
        </span>

        {photo ? (
          <img
            src={photo}
            alt="Profile"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #6035c9"
            }}
          />
        ) : (
          <div className="user-avatar">{initials || "SK"}</div>
        )}

        <b>{name}</b>
        <span>⌄</span>
      </div>
    </header>
  );
}

function Sidebar({ page, setPage }) {
  const links = [
    ["Home", "⌂"],
    ["Browse Services", "⌕"],
    ["Create Booking", "+"],
    ["My Bookings", "▣"],
    ["Reschedule Booking", "◷"],
    ["My Profile", "♙"],
    ["My Addresses", "⌖"],
    ["Wallet", "▱"],
    ["Customer Reviews", "★"],
    ["Notifications", "♧"]
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">▦</div>
        <h2>ServiceHub</h2>
        <p>Book • Relax • Enjoy</p>
      </div>

      <nav>
        {links.map(([name, icon]) => (
          <button
            key={name}
            className={"nav-item " + (page === name ? "active" : "")}
            onClick={() => setPage(name)}
          >
            <span>{icon}</span>
            {name}
          </button>
        ))}
      </nav>

      <div className="sidebar-help">
        <div>🎧</div>
        <b>Need Help?</b>
        <p>Call us: 1800-123-4567</p>
      </div>
    </aside>
  );
}

function Calendar({ value, onChange }) {
  const [month, setMonth] = useState(new Date(2026, 11, 1));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const count = new Date(year, monthIndex + 1, 0).getDate();

  return (
    <div className="calendar">
      <div className="calendar-heading">
        <button onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}>‹</button>
        <h3>
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
          })}
        </h3>
        <button onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}>›</button>
      </div>

      <div className="calendar-grid calendar-week">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
          <b key={d}>{d}</b>
        ))}
      </div>

      <div className="calendar-grid">
        {Array.from({ length: firstDay }, (_, i) => (
          <span key={"blank" + i}></span>
        ))}

        {Array.from({ length: count }, (_, i) => {
          const day = i + 1;
          const date =
            `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

          return (
            <button
              key={day}
              className={value === date ? "calendar-selected" : ""}
              onClick={() => onChange(date)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("Home");

  const [bookings, setBookings] = useState(() =>
    getSaved("servicehub-bookings", initialBookings)
  );

  const [selectedId, setSelectedId] = useState("20261127001");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  const [rescheduleDate, setRescheduleDate] = useState("2026-12-03");
  const [rescheduleTime, setRescheduleTime] = useState("09:00 AM");

  const [step, setStep] = useState(1);
  const [service, setService] = useState(services[0]);
  const [vendor, setVendor] = useState(vendors[0]);
  const [bookingDate, setBookingDate] = useState("2026-12-03");
  const [bookingTime, setBookingTime] = useState("09:00 AM");
  const [address, setAddress] = useState("Door No. 12-3-45, Tadepalligudem, AP");
  const [addons, setAddons] = useState([]);
  const [payment, setPayment] = useState("UPI (Google Pay, PhonePe)");

  const [reviewList, setReviewList] = useState(initialReviews);
  const [replyText, setReplyText] = useState({});

  // Profile details
  const [profile, setProfile] = useState(() =>
    getSaved("servicehub-profile", {
      name: "Sai Kumar",
      phone: "9876543210",
      email: "saikumar@example.com"
    })
  );

  // Profile photo
  const [profilePhoto, setProfilePhoto] = useState(
    () => localStorage.getItem("servicehub-profile-photo") || ""
  );

  const selectedBooking =
    bookings.find(b => b.id === selectedId) || bookings[0];

  // Save bookings
  useEffect(() => {
    localStorage.setItem("servicehub-bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Save profile details
  useEffect(() => {
    localStorage.setItem("servicehub-profile", JSON.stringify(profile));
  }, [profile]);

  // Save profile photo
  useEffect(() => {
    try {
      if (profilePhoto) {
        localStorage.setItem("servicehub-profile-photo", profilePhoto);
      } else {
        localStorage.removeItem("servicehub-profile-photo");
      }
    } catch {
      setNotice("Photo is too large. Please select an image under 2 MB.");
    }
  }, [profilePhoto]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const filteredBookings = bookings.filter(b => {
    const matchStatus = filter === "All" || b.status === filter;
    const matchSearch =
      `${b.id} ${b.service} ${b.vendor}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchStatus && matchSearch;
  });

  const totalAmount =
    service.price +
    addons.reduce((sum, item) => sum + item.price, 0) + 50;

  function updateBooking(id, changes) {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, ...changes } : b)
    );
  }

  function cancelBooking(id) {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    updateBooking(id, { status: "Cancelled" });
    setNotice("Booking cancelled successfully!");
  }

  function confirmReschedule() {
    if (!selectedBooking) return;

    const date = new Date(rescheduleDate + "T00:00:00");

    const formatted = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    updateBooking(selectedBooking.id, {
      date: formatted,
      time: rescheduleTime + " - 10:00 AM"
    });

    setNotice("Booking rescheduled successfully!");
    setPage("My Bookings");
  }

  function createBooking() {
    const id = "2026" + Date.now().toString().slice(-8);

    const date = new Date(bookingDate + "T00:00:00");

    const formatted = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const newBooking = {
      id,
      service: service.name,
      vendor: vendor.name,
      date: formatted,
      time: bookingTime + " - 10:00 AM",
      address,
      amount: totalAmount,
      status: "Pending",
      icon: service.icon,
      addons: addons.map(a => a.name),
      created: "Just now",
      accepted: "Awaiting vendor"
    };

    setBookings(prev => [newBooking, ...prev]);
    setSelectedId(id);
    setStep(1);
    setAddons([]);
    setNotice("Booking created successfully!");
    setPage("My Bookings");
  }

  // Upload profile photo
  function handlePhotoUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setNotice("Image must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfilePhoto(reader.result);
      setNotice("Profile photo uploaded successfully!");
    };

    reader.onerror = () => {
      setNotice("Unable to read this image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function removePhoto() {
    setProfilePhoto("");
    setNotice("Profile photo removed.");
  }

  // Save updated name, phone and email
  function saveProfile() {
    if (!profile.name.trim()) {
      setNotice("Please enter your full name.");
      return;
    }

    if (!profile.phone.trim() || !profile.email.trim()) {
      setNotice("Please complete all profile details.");
      return;
    }

    localStorage.setItem("servicehub-profile", JSON.stringify(profile));
    setNotice("Profile updated successfully!");
  }

  function submitReply(id) {
    const reply = replyText[id]?.trim();

    if (!reply) {
      setNotice("Please write a reply first.");
      return;
    }

    setReviewList(prev =>
      prev.map(r => r.id === id ? { ...r, reply } : r)
    );

    setReplyText(prev => ({ ...prev, [id]: "" }));
    setNotice("Reply submitted successfully!");
  }

  const statCards = [
    ["▣", "Total Bookings", bookings.length],
    ["◷", "Active Bookings", bookings.filter(b =>
      ["Pending", "Confirmed", "In Progress"].includes(b.status)
    ).length],
    ["✓", "Completed", bookings.filter(b => b.status === "Completed").length],
    ["★", "Total Reviews", 124]
  ];

  const dateLabel = date =>
    new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  return (
    <div className="app-shell">

      <Sidebar page={page} setPage={setPage} />

      <main className="main-area">

        {/* FIXED: Header receives live profile name and photo */}
        <Header photo={profilePhoto} name={profile.name} />

        <div className="content">

          {notice && <div className="toast">✓ {notice}</div>}

          {/* HOME */}
          {page === "Home" && (
            <>
              <div className="page-heading">
                <h1>Welcome back, {profile.name}!</h1>
                <p>Manage your bookings and services from one place.</p>
              </div>

              <div className="stats-grid">
                {statCards.map(([icon, label, value]) => (
                  <div className="stat-card" key={label}>
                    <div className="stat-icon">{icon}</div>
                    <div>
                      <p>{label}</p>
                      <h2>{value}</h2>
                    </div>
                  </div>
                ))}
              </div>

              <section className="panel">
                <h2>Quick Actions</h2>
                <div className="quick-actions">
                  <button onClick={() => {
                    setStep(1);
                    setPage("Create Booking");
                  }}>＋ Create New Booking</button>

                  <button onClick={() => setPage("My Bookings")}>
                    ▣ View My Bookings
                  </button>

                  <button onClick={() => setPage("Customer Reviews")}>
                    ★ Customer Reviews
                  </button>
                </div>
              </section>

              <section className="panel">
                <h2>Recent Bookings</h2>
                {bookings.slice(0, 5).map(b => (
                  <div className="booking-row" key={b.id}
                    onClick={() => {
                      setSelectedId(b.id);
                      setPage("My Bookings");
                    }}>
                    <div>
                      <b>{b.service}</b>
                      <p>{b.vendor} · {b.date}</p>
                    </div>
                    <Status value={b.status} />
                    <b>{money(b.amount)}</b>
                  </div>
                ))}
              </section>
            </>
          )}

          {/* BROWSE SERVICES */}
          {page === "Browse Services" && (
            <>
              <div className="page-heading">
                <h1>Browse Services</h1>
                <p>Choose a service for your home.</p>
              </div>

              <div className="service-grid">
                {services.map(s => (
                  <div className="service-card" key={s.name}>
                    <div className="service-emoji">{s.icon}</div>
                    <h3>{s.name}</h3>
                    <p>{s.description}</p>
                    <b>{money(s.price)} · {s.duration}</b>
                    <button className="primary-btn"
                      onClick={() => {
                        setService(s);
                        setStep(1);
                        setPage("Create Booking");
                      }}>
                      Book Now →
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CREATE BOOKING */}
          {page === "Create Booking" && (
            <>
              <div className="page-heading">
                <h1>Create Booking</h1>
                <p>Complete all steps to book your service.</p>
              </div>

              <div className="stepper">
                {["Service", "Vendor", "Date & Time", "Address", "Add-ons", "Summary", "Payment"].map((s, i) => (
                  <div className={step === i + 1 ? "step active-step" : "step"} key={s}>
                    <span>{i + 1}</span>{s}
                  </div>
                ))}
              </div>

              <section className="panel create-panel">

                {step === 1 && (
                  <>
                    <h2>① Select Your Service</h2>
                    <div className="choice-grid">
                      {services.map(s => (
                        <button key={s.name}
                          className={"choice-card " + (service.name === s.name ? "chosen" : "")}
                          onClick={() => setService(s)}>
                          <span className="service-emoji">{s.icon}</span>
                          <b>{s.name}</b>
                          <p>{s.description}</p>
                          <strong>{money(s.price)} · {s.duration}</strong>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2>② Select Vendor</h2>
                    {vendors.map(v => (
                      <button key={v.name}
                        className={"vendor-choice " + (vendor.name === v.name ? "chosen" : "")}
                        onClick={() => setVendor(v)}>
                        <span className="vendor-avatar">{v.icon}</span>
                        <span>
                          <b>{v.name}</b>
                          <p>⭐ {v.rating} ({v.reviews} reviews)</p>
                          <small>● Available · {v.distance}</small>
                        </span>
                        <b>{vendor.name === v.name ? "✓" : "○"}</b>
                      </button>
                    ))}
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2>③ Select Date & Time</h2>
                    <Calendar value={bookingDate} onChange={setBookingDate} />
                    <h3 className="section-title">Available Time Slots</h3>
                    <div className="time-slot-grid">
                      {["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"].map(t => (
                        <button key={t}
                          className={bookingTime === t ? "time-selected" : ""}
                          onClick={() => setBookingTime(t)}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    <h2>④ Select Service Address</h2>
                    <label className="wide-label">
                      Your Address
                      <textarea value={address}
                        onChange={e => setAddress(e.target.value)}
                        rows="4" />
                    </label>
                  </>
                )}

                {step === 5 && (
                  <>
                    <h2>⑤ Select Add-ons</h2>
                    {[
                      { name: "Sofa Cleaning", price: 199, icon: "🛋️" },
                      { name: "Window Cleaning", price: 149, icon: "🪟" },
                      { name: "Carpet Cleaning", price: 249, icon: "🧹" }
                    ].map(a => (
                      <label className="addon-row" key={a.name}>
                        <input type="checkbox"
                          checked={addons.some(x => x.name === a.name)}
                          onChange={e => setAddons(prev =>
                            e.target.checked
                              ? [...prev, a]
                              : prev.filter(x => x.name !== a.name)
                          )} />
                        <span>{a.icon} {a.name}</span>
                        <b>{money(a.price)}</b>
                      </label>
                    ))}
                  </>
                )}

                {step === 6 && (
                  <>
                    <h2>⑥ Booking Summary</h2>
                    <div className="summary-box">
                      <h3>{service.icon} {service.name}</h3>
                      <p>Vendor: {vendor.name}</p>
                      <p>Date: {dateLabel(bookingDate)}</p>
                      <p>Time: {bookingTime}</p>
                      <p>Address: {address}</p>
                      <hr />
                      <p>Service Price: {money(service.price)}</p>
                      {addons.map(a => (
                        <p key={a.name}>{a.name}: {money(a.price)}</p>
                      ))}
                      <p>Platform Charges: ₹50</p>
                      <h2>Total: {money(totalAmount)}</h2>
                    </div>
                  </>
                )}

                {step === 7 && (
                  <>
                    <h2>⑦ Select Payment Method</h2>
                    {["UPI (Google Pay, PhonePe)", "Credit / Debit Card", "Net Banking", "Cash on Delivery"].map(p => (
                      <label className="payment-option" key={p}>
                        <input type="radio"
                          checked={payment === p}
                          onChange={() => setPayment(p)} />
                        {p}
                      </label>
                    ))}
                    <div className="summary-box">
                      <h2>Total Amount: {money(totalAmount)}</h2>
                    </div>
                  </>
                )}

                <div className="form-actions">
                  <button className="outline-btn"
                    disabled={step === 1}
                    onClick={() => setStep(s => s - 1)}>
                    ← Back
                  </button>

                  {step < 7 ? (
                    <button className="primary-btn"
                      onClick={() => setStep(s => s + 1)}>
                      Continue →
                    </button>
                  ) : (
                    <button className="primary-btn" onClick={createBooking}>
                      ✓ Confirm Booking
                    </button>
                  )}
                </div>
              </section>
            </>
          )}

          {/* MY BOOKINGS */}
          {page === "My Bookings" && (
            <>
              <div className="page-heading">
                <h1>▦ My Bookings</h1>
                <p>Track your bookings and check the status</p>
              </div>

              <div className="my-bookings-layout">
                <section className="booking-list-panel">
                  <input className="booking-search"
                    placeholder="Search bookings..."
                    value={search}
                    onChange={e => setSearch(e.target.value)} />

                  <div className="filter-tabs">
                    {["All", "Pending", "Confirmed", "In Progress", "Completed"].map(f => (
                      <button key={f}
                        className={filter === f ? "selected" : ""}
                        onClick={() => setFilter(f)}>
                        {f} ({f === "All" ? bookings.length : bookings.filter(b => b.status === f).length})
                      </button>
                    ))}
                  </div>

                  {filteredBookings.map(b => (
                    <div key={b.id}
                      onClick={() => setSelectedId(b.id)}
                      className={"booking-select-card " + (selectedId === b.id ? "booking-selected" : "")}>
                      <div className="booking-thumb">{b.icon}</div>
                      <div className="booking-select-info">
                        <b>BK#{b.id}</b>
                        <h3>{b.service}</h3>
                        <p>{b.vendor}</p>
                        <small>▦ {b.date}, {b.time}</small>
                        <small>⌖ {b.address}</small>
                      </div>
                      <div className="booking-select-right">
                        <Status value={b.status} />
                        <b>{money(b.amount)}</b>
                        <span>›</span>
                      </div>
                    </div>
                  ))}

                  {filteredBookings.length === 0 && (
                    <div className="empty-state">No bookings found.</div>
                  )}
                </section>

                {selectedBooking && (
                  <section className="booking-detail-panel">
                    <div className="detail-purple-header">
                      <h2>◷ Booking Details - BK#{selectedBooking.id}</h2>
                      <button onClick={() => window.print()}>
                        ▣ Download Invoice
                      </button>
                    </div>

                    <div className="detail-service-header">
                      <div className="detail-service-image">{selectedBooking.icon}</div>
                      <div>
                        <h2>{selectedBooking.service}</h2>
                        <p>{selectedBooking.vendor}</p>
                        <span className="stars">★ 4.8 <small>(245 reviews)</small></span>
                      </div>
                      <Status value={selectedBooking.status} />
                    </div>

                    <h3 className="status-heading">Booking Status</h3>

                    <div className="booking-timeline">
                      {["Booking Created", "Vendor Accepted", "Service In Progress", "Completed"].map((label, i) => {
                        const statusIndex = {
                          Pending: 0,
                          Confirmed: 1,
                          "In Progress": 2,
                          Completed: 3,
                          Cancelled: -1
                        }[selectedBooking.status];

                        return (
                          <div className="booking-timeline-step" key={label}>
                            <div className={"timeline-circle " + (i <= statusIndex ? "done" : "")}>
                              {i <= statusIndex ? "✓" : "○"}
                            </div>
                            <b>{label}</b>
                            <small>
                              {i === 0 ? selectedBooking.created :
                                i === 1 ? selectedBooking.accepted :
                                  i === 2 ? selectedBooking.time : "Upcoming"}
                            </small>
                          </div>
                        );
                      })}
                    </div>

                    <div className="detail-columns">
                      <div className="booking-information">
                        <h3>▦ Booking Date</h3>
                        <p>{selectedBooking.date}</p>
                        <h3>◷ Time Slot</h3>
                        <p>{selectedBooking.time}</p>
                        <h3>⌖ Service Address</h3>
                        <p>{selectedBooking.address}</p>
                      </div>

                      <div className="vendor-information">
                        <h3>♟ Vendor Details</h3>
                        <div className="vendor-profile">
                          <div className="vendor-avatar">👨🏻</div>
                          <div>
                            <b>{selectedBooking.vendor}</b>
                            <p>⭐ 4.8 (245 reviews)</p>
                          </div>
                        </div>
                        <button className="outline-btn"
                          onClick={() => setNotice("Demo: Vendor contact is not connected.")}>
                          ☎ Call
                        </button>
                        <hr />
                        <h3>🧩 Add-ons</h3>
                        <p>{selectedBooking.addons?.length
                          ? selectedBooking.addons.join(", ")
                          : "No add-ons selected"}</p>
                      </div>
                    </div>

                    <div className="amount-breakdown">
                      <div><small>Service Amount</small><b>{money(selectedBooking.amount)}</b></div>
                      <div><small>Add-ons</small><b>Included</b></div>
                      <div><small>Platform Charges</small><b>Included</b></div>
                      <div className="grand-total">
                        <small>Total Amount</small>
                        <h2>{money(selectedBooking.amount)}</h2>
                      </div>
                    </div>

                    <div className="detail-actions">
                      {["Pending", "Confirmed"].includes(selectedBooking.status) && (
                        <button className="danger-btn"
                          onClick={() => cancelBooking(selectedBooking.id)}>
                          ✕ Cancel Booking
                        </button>
                      )}

                      {["Pending", "Confirmed"].includes(selectedBooking.status) && (
                        <button className="primary-btn"
                          onClick={() => setPage("Reschedule Booking")}>
                          Reschedule Booking →
                        </button>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </>
          )}

          {/* RESCHEDULE BOOKING */}
          {page === "Reschedule Booking" && (
            <>
              <button className="back-link" onClick={() => setPage("My Bookings")}>
                ← Back to My Bookings
              </button>

              <div className="page-heading">
                <h1>⟳ Reschedule Booking</h1>
                <p>Select a new date and time for your booking</p>
              </div>

              {selectedBooking && (
                <>
                  <div className="reschedule-grid">
                    <section className="current-booking-card">
                      <h2>Current Booking Details</h2>

                      <div className="current-service">
                        <div className="detail-service-image">{selectedBooking.icon}</div>
                        <div>
                          <h3>{selectedBooking.service}</h3>
                          <p>{selectedBooking.vendor}</p>
                          <span className="stars">★ 4.8 (245 reviews)</span>
                        </div>
                      </div>

                      <div className="current-details">
                        <p><b>▦ Booking ID</b><span>#{selectedBooking.id}</span></p>
                        <p><b>▦ Current Date</b><span>{selectedBooking.date}</span></p>
                        <p><b>◷ Current Time</b><span>{selectedBooking.time}</span></p>
                        <p><b>♟ Vendor</b><span>{selectedBooking.vendor}</span></p>
                      </div>

                      <Status value={selectedBooking.status} />

                      <div className="current-price">
                        <b>Booking Amount</b>
                        <h2>{money(selectedBooking.amount)}</h2>
                      </div>
                    </section>

                    <section className="calendar-card">
                      <h2>① Select New Date</h2>
                      <Calendar value={rescheduleDate} onChange={setRescheduleDate} />
                    </section>

                    <section className="time-card">
                      <h2>② Select New Time Slot</h2>

                      <div className="selected-date-label">
                        Selected Date: {dateLabel(rescheduleDate)}
                      </div>

                      <div className="time-slot-grid">
                        {["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"].map(t => (
                          <button key={t}
                            className={rescheduleTime === t ? "time-selected" : ""}
                            onClick={() => setRescheduleTime(t)}>
                            {t} {rescheduleTime === t ? "✓" : ""}
                          </button>
                        ))}
                      </div>

                      <div className="selected-time-success">
                        ✓ Selected New Time:
                        <b>{rescheduleTime} - 1 hour</b>
                      </div>
                    </section>
                  </div>

                  <section className="reschedule-summary">
                    <h2>✓ Reschedule Summary</h2>

                    <div className="schedule-comparison">
                      <div>
                        <b>Previous Schedule</b>
                        <p>▦ {selectedBooking.date}</p>
                        <p>◷ {selectedBooking.time}</p>
                      </div>

                      <span className="schedule-arrow">➜</span>

                      <div>
                        <b>New Schedule</b>
                        <p>▦ {dateLabel(rescheduleDate)}</p>
                        <p>◷ {rescheduleTime} - 1 hour</p>
                      </div>
                    </div>

                    <div className="info-notice">
                      ℹ Your booking will be updated with the new date and time.
                    </div>

                    <div className="reschedule-actions">
                      <button className="outline-btn"
                        onClick={() => setPage("My Bookings")}>
                        Cancel
                      </button>

                      <button className="primary-btn" onClick={confirmReschedule}>
                        ✓ Confirm Reschedule
                      </button>
                    </div>
                  </section>
                </>
              )}
            </>
          )}

          {/* CUSTOMER REVIEWS */}
          {page === "Customer Reviews" && (
            <>
              <div className="page-heading">
                <h1>Customer Reviews</h1>
                <p>View and reply to customer reviews for your services</p>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">★</div>
                  <div>
                    <p>Average Rating</p>
                    <h2>4.5 / 5</h2>
                    <Stars />
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">▤</div>
                  <div><p>Total Reviews</p><h2>{reviewList.length + 121}</h2></div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">✓</div>
                  <div><p>Replied</p><h2>{reviewList.filter(r => r.reply).length}</h2></div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">◷</div>
                  <div><p>Pending Replies</p><h2>{reviewList.filter(r => !r.reply).length}</h2></div>
                </div>
              </div>

              {reviewList.map(r => (
                <section className="panel review-card" key={r.id}>
                  <div>
                    <h3>{r.name}</h3>
                    <p>Service: {r.service}</p>
                    <small>Reviewed on: {r.date}</small>
                  </div>

                  <div>
                    <Stars rating={r.rating} />
                    <p>{r.comment}</p>
                    <Status value={r.reply ? "Replied" : "Pending"} />
                  </div>

                  <div className="reply-section">
                    {r.reply ? (
                      <div className="reply-box">
                        <b>Your Reply:</b>
                        <p>{r.reply}</p>
                        <button className="outline-btn"
                          onClick={() => setReviewList(prev =>
                            prev.map(x => x.id === r.id ? { ...x, reply: "" } : x)
                          )}>
                          Edit Reply
                        </button>
                      </div>
                    ) : (
                      <>
                        <textarea
                          placeholder="Write your reply..."
                          maxLength="500"
                          value={replyText[r.id] || ""}
                          onChange={e => setReplyText(prev => ({
                            ...prev,
                            [r.id]: e.target.value
                          }))}
                        />
                        <button className="primary-btn"
                          onClick={() => submitReply(r.id)}>
                          Submit Reply
                        </button>
                      </>
                    )}
                  </div>
                </section>
              ))}
            </>
          )}

          {/* MY PROFILE */}
          {page === "My Profile" && (
            <>
              <div className="page-heading">
                <h1>My Profile</h1>
                <p>Manage your personal information.</p>
              </div>

              <section className="panel profile-panel">

                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "12px",
                  marginBottom: "25px"
                }}>

                  <div style={{
                    width: "115px",
                    height: "115px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    background: "#592bc0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "35px",
                    fontWeight: "bold",
                    border: "3px solid #e4d9ff"
                  }}>
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt="User Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover"
                        }}
                      />
                    ) : (
                      profile.name
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean)
                        .map(n => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase() || "SK"
                    )}
                  </div>

                  <h3 style={{ fontSize: "18px" }}>Profile Photo</h3>

                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px"
                  }}>
                    <label style={{
                      background: "#592bc0",
                      color: "white",
                      padding: "11px 18px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: "bold",
                      cursor: "pointer"
                    }}>
                      📷 {profilePhoto ? "Change Photo" : "Upload Photo"}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        style={{ display: "none" }}
                      />
                    </label>

                    {profilePhoto && (
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={removePhoto}
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>

                  <small style={{ color: "#777", fontSize: "12px" }}>
                    JPG, PNG or WEBP. Maximum file size: 2 MB.
                  </small>
                </div>

                <hr style={{
                  border: "none",
                  borderTop: "1px solid #e8e3f0",
                  marginBottom: "22px"
                }} />

                <label>
                  Full Name
                  <input
                    type="text"
                    value={profile.name}
                    onChange={e => setProfile({
                      ...profile,
                      name: e.target.value
                    })}
                    placeholder="Enter your full name"
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={e => setProfile({
                      ...profile,
                      phone: e.target.value
                    })}
                    placeholder="Enter phone number"
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => setProfile({
                      ...profile,
                      email: e.target.value
                    })}
                    placeholder="Enter email address"
                  />
                </label>

                <button className="primary-btn" onClick={saveProfile}>
                  ✓ Save Profile
                </button>

              </section>
            </>
          )}

          {/* MY ADDRESSES */}
          {page === "My Addresses" && (
            <>
              <div className="page-heading">
                <h1>My Addresses</h1>
                <p>Manage your saved service addresses.</p>
              </div>

              <section className="panel">
                <h2>⌖ Home Address</h2>
                <p>{address}</p>
                <button className="outline-btn"
                  onClick={() => setNotice("Address is ready to edit in Create Booking.")}>
                  Edit Address
                </button>
              </section>
            </>
          )}

          {/* WALLET */}
          {page === "Wallet" && (
            <>
              <div className="page-heading">
                <h1>My Wallet</h1>
                <p>Manage your wallet and transactions.</p>
              </div>

              <section className="panel">
                <h2>Available Balance</h2>
                <h1>₹0.00</h1>
                <p>Your wallet transactions will appear here.</p>
              </section>
            </>
          )}

          {/* NOTIFICATIONS */}
          {page === "Notifications" && (
            <>
              <div className="page-heading">
                <h1>Notifications</h1>
                <p>Your latest updates.</p>
              </div>

              {[
                "Your booking has been confirmed.",
                "Vendor accepted your booking.",
                "Your service is in progress."
              ].map((n, i) => (
                <section className="panel notification-row" key={i}>
                  🔔 {n}
                </section>
              ))}
            </>
          )}

        </div>
      </main>
    </div>
  );
}
