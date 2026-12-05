/* PrimeHealth Clinic - Interactive Frontend Logic */
(function () {
  "use strict";

  const STORAGE_KEY = "primehealth_clinic_state_v1";

  const defaultState = {
    currentUser: null,
    users: [],
    profile: {
      name: "Salma Hassan",
      phone: "01012345678",
      gender: "Female",
      email: "salma.hassan@example.com",
      dob: "2002-05-14"
    },
    doctors: [
      { id: 101, name: "Dr. Omar Khaled", specialty: "Cardiology", qualification: "MD, Consultant Cardiologist" },
      { id: 102, name: "Dr. Body Ekramy", specialty: "Dermatology", qualification: "MSc, Dermatology Specialist" },
      { id: 103, name: "Dr. Omar Emaad", specialty: "Orthopedics", qualification: "MD, Orthopedic Surgeon" },
      { id: 104, name: "Dr. Adel Hassan", specialty: "Pediatrics", qualification: "MD, Consultant Pediatrics" },
      { id: 105, name: "Dr. Youssef Rasmy", specialty: "Neurology", qualification: "MD, Consultant Neurologist" },
      { id: 106, name: "Dr. Nada", specialty: "Ophthalmology", qualification: "Ophthalmology Specialist" },
      { id: 107, name: "Dr. Jana Yasser", specialty: "Dentistry", qualification: "BDS, Cosmetic Dentistry Specialist" },
      { id: 108, name: "Dr. Jana Ahmed", specialty: "Otolaryngology", qualification: "MD, ENT Consultant" }
    ],
    staff: [
      { id: 301, name: "Nadia Mahmoud", role: "Nurse", status: "Active" },
      { id: 302, name: "Rania Tarek", role: "Receptionist", status: "Active" },
      { id: 303, name: "Sara Ahmed", role: "Doctor", status: "Active" },
      { id: 304, name: "Mariam Hossam", role: "Receptionist", status: "Active" },
      { id: 305, name: "Fatma El-Sayed", role: "Nurse", status: "Suspended" },
      { id: 306, name: "Omar Khaled", role: "Doctor", status: "Active" }
    ],
    workingHours: [
      { day: "Saturday", open: "09:00 AM", close: "06:00 PM", status: "Open" },
      { day: "Sunday", open: "09:00 AM", close: "06:00 PM", status: "Open" },
      { day: "Monday", open: "09:00 AM", close: "08:00 PM", status: "Open" },
      { day: "Tuesday", open: "09:00 AM", close: "06:00 PM", status: "Open" },
      { day: "Wednesday", open: "09:00 AM", close: "06:00 PM", status: "Open" },
      { day: "Thursday", open: "10:00 AM", close: "04:00 PM", status: "Open" }
    ],
    slots: [
      { day: "Saturday", time: "10:00 AM", status: "Available" },
      { day: "Saturday", time: "12:00 PM", status: "Available" },
      { day: "Sunday", time: "11:00 AM", status: "Available" },
      { day: "Sunday", time: "02:00 PM", status: "Available" },
      { day: "Monday", time: "09:30 AM", status: "Available" },
      { day: "Monday", time: "01:30 PM", status: "Available" },
      { day: "Tuesday", time: "10:30 AM", status: "Available" },
      { day: "Wednesday", time: "12:30 PM", status: "Available" },
      { day: "Thursday", time: "11:00 AM", status: "Available" },
      { day: "Thursday", time: "03:00 PM", status: "Available" }
    ],
    appointments: [
      { id: 101, patient: "Salma Hassan", phone: "01012345678", doctor: "Dr. Omar Khaled", day: "Saturday", date: "2026-12-05", time: "10:00 AM", status: "Confirmed" },
      { id: 102, patient: "Youssef Adel", phone: "01022334455", doctor: "Dr. Body Ekramy", day: "Saturday", date: "2026-12-05", time: "11:00 AM", status: "Pending" },
      { id: 103, patient: "Mona Ibrahim", phone: "01033445566", doctor: "Dr. Omar Emaad", day: "Saturday", date: "2026-12-05", time: "12:00 PM", status: "Confirmed" },
      { id: 104, patient: "Mahmoud Samir", phone: "01044556677", doctor: "Dr. Adel Hassan", day: "Sunday", date: "2026-12-06", time: "09:30 AM", status: "Completed" },
      { id: 105, patient: "Hana Kamal", phone: "01055667788", doctor: "Dr. Youssef Rasmy", day: "Sunday", date: "2026-12-06", time: "10:30 AM", status: "Confirmed" },
      { id: 106, patient: "Ziad Sherif", phone: "01066778899", doctor: "Dr. Nada", day: "Monday", date: "2026-12-07", time: "01:00 PM", status: "Cancelled" },
      { id: 107, patient: "Nourhan Ashraf", phone: "01077889900", doctor: "Dr. Jana Yasser", day: "Monday", date: "2026-12-07", time: "11:30 AM", status: "Confirmed" },
      { id: 108, patient: "Ali Magdy", phone: "01088990011", doctor: "Dr. Jana Ahmed", day: "Tuesday", date: "2026-12-08", time: "02:00 PM", status: "Pending" },
      { id: 109, patient: "Dina Wael", phone: "01099001122", doctor: "Dr. Omar Khaled", day: "Wednesday", date: "2026-12-09", time: "10:00 AM", status: "Confirmed" },
      { id: 110, patient: "Kareem Hany", phone: "01011223344", doctor: "Dr. Body Ekramy", day: "Thursday", date: "2026-12-10", time: "03:00 PM", status: "Completed" }
    ],
    patients: [
      { id: 201, name: "Salma Hassan", status: "Checked In" },
      { id: 202, name: "Youssef Adel", status: "In Consultation" },
      { id: 203, name: "Mona Ibrahim", status: "Completed" },
      { id: 204, name: "Mahmoud Samir", status: "Follow-Up Required" },
      { id: 205, name: "Hana Kamal", status: "Waiting" },
      { id: 206, name: "Ziad Sherif", status: "Checked In" },
      { id: 207, name: "Nourhan Ashraf", status: "Completed" },
      { id: 208, name: "Ali Magdy", status: "In Consultation" },
      { id: 209, name: "Dina Wael", status: "Waiting" },
      { id: 210, name: "Kareem Hany", status: "Follow-Up Required" }
    ],
    notifications: [],
    payments: [],
    refunds: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultState));
        return JSON.parse(JSON.stringify(defaultState));
      }
      const parsed = JSON.parse(raw);
      return Object.assign({}, JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function injectHelperStyles() {
    if (document.getElementById("ph-js-styles")) return;
    const style = document.createElement("style");
    style.id = "ph-js-styles";
    style.textContent = `
      .ph-toast-box {
        padding: 12px 16px;
        border-radius: 10px;
        margin: 14px 0;
        font-size: 0.95rem;
        font-weight: 600;
        border: 1px solid #b8daff;
        background-color: #e6f2fa;
        color: #155580;
        line-height: 1.5;
      }
      .ph-toast-box.ph-success {
        background-color: #e7f6ed;
        border-color: #a3dfc0;
        color: #145a32;
      }
      .ph-toast-box.ph-error {
        background-color: #fdecea;
        border-color: #f5b7b1;
        color: #922b21;
      }
      .ph-badge {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 0.82rem;
        font-weight: 700;
        background-color: #e6f2fa;
        color: #155580;
      }
      .ph-badge-ok { background-color: #e7f6ed; color: #145a32; }
      .ph-badge-warn { background-color: #fef5e7; color: #9c640c; }
      .ph-badge-bad { background-color: #fdecea; color: #922b21; }
      .ph-user-pill {
        font-size: 0.85rem;
        font-weight: 700;
        color: #155580;
        background-color: #e6f2fa;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid #d7e4ee;
      }
    `;
    document.head.appendChild(style);
  }

  function showMessage(targetEl, text, type) {
    if (!targetEl) return;
    let box = targetEl.parentElement.querySelector(".ph-toast-box[data-for='" + (targetEl.id || "form") + "']");
    if (!box) {
      box = document.createElement("div");
      box.className = "ph-toast-box";
      box.setAttribute("data-for", targetEl.id || "form");
      box.setAttribute("role", "status");
      targetEl.insertAdjacentElement("afterend", box);
    }
    box.className = "ph-toast-box " + (type === "error" ? "ph-error" : "ph-success");
    box.textContent = text;
  }

  function statusBadge(status) {
    const s = String(status || "").toLowerCase();
    let cls = "ph-badge";
    if (["confirmed", "completed", "active", "open", "available", "checked in"].includes(s)) cls += " ph-badge-ok";
    else if (["pending", "waiting", "in consultation", "follow-up required"].includes(s)) cls += " ph-badge-warn";
    else if (["cancelled", "suspended", "booked", "closed"].includes(s)) cls += " ph-badge-bad";
    return `<span class="${cls}">${escapeHtml(status)}</span>`;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime12(val) {
    if (!val || !val.includes(":")) return val;
    const parts = val.split(":");
    let h = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return String(h).padStart(2, "0") + ":" + m + " " + ampm;
  }

  function dayFromDate(dateStr) {
    if (!dateStr) return "Saturday";
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const d = new Date(dateStr + "T00:00:00");
    return isNaN(d.getTime()) ? "Saturday" : days[d.getDay()];
  }

  function setupNavigation(state) {
    const navUl = document.querySelector("header nav ul");
    if (!navUl) return;

    const page = (window.location.pathname.split("/").pop() || "home.html").toLowerCase();

    // Fix register.html Home link if pointing to index.html
    navUl.querySelectorAll("a").forEach((a) => {
      if (a.getAttribute("href") === "index.html") {
        a.setAttribute("href", "home.html");
      }
      if (a.textContent.trim().toLowerCase() === "logout") {
        a.addEventListener("click", () => {
          state.currentUser = null;
          saveState(state);
        });
      }
    });

    // Show Back to Dashboard link on subpages when logged in
    const roleDashboards = {
      patient: { href: "patient-dashboard.html", label: "Patient Dashboard" },
      doctor: { href: "doctor-dashboard.html", label: "Doctor Dashboard" },
      nurse: { href: "nurse-dashboard.html", label: "Nurse Dashboard" },
      receptionist: { href: "receptionist-dashboard.html", label: "Receptionist Dashboard" },
      manager: { href: "manager-dashboard.html", label: "Manager Dashboard" }
    };

    const publicPages = ["home.html", "welcome.html", "login.html", "register.html", "login-patient.html", "login-doctor.html", "login-nurse.html", "login-receptionist.html", "login-manager.html"];
    const dashPages = Object.values(roleDashboards).map((d) => d.href);

    if (state.currentUser && !publicPages.includes(page)) {
      const dash = roleDashboards[state.currentUser.role];
      if (dash && !dashPages.includes(page)) {
        const hasDashLink = Array.from(navUl.querySelectorAll("a")).some((a) => a.getAttribute("href") === dash.href);
        if (!hasDashLink) {
          const li = document.createElement("li");
          li.innerHTML = `<a href="${dash.href}">${dash.label}</a>`;
          navUl.insertBefore(li, navUl.firstChild);
        }
      }
      const pill = document.createElement("li");
      pill.innerHTML = `<span class="ph-user-pill">${escapeHtml(state.currentUser.name)} (${escapeHtml(state.currentUser.role)})</span>`;
      navUl.insertBefore(pill, navUl.firstChild);
    }

    // Highlight active link
    navUl.querySelectorAll("a").forEach((a) => {
      if ((a.getAttribute("href") || "").toLowerCase() === page) {
        a.style.backgroundColor = "var(--primary-soft)";
        a.style.color = "var(--primary-dark)";
      }
    });
  }

  function initRegister(state) {
    const form = document.querySelector("main form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const gender = document.getElementById("gender").value;
      const email = document.getElementById("email").value.trim().toLowerCase();
      const dob = document.getElementById("dob").value;
      const password = document.getElementById("password").value;

      if (password.length < 4) {
        showMessage(form, "Password must be at least 4 characters.", "error");
        return;
      }

      const existing = state.users.find((u) => u.email === email);
      if (existing) {
        Object.assign(existing, { name, phone, gender, dob, password });
      } else {
        state.users.push({ name, phone, gender, email, dob, password, role: "patient" });
      }
      state.profile = { name, phone, gender, email, dob };
      saveState(state);
      showMessage(form, "Account registered successfully! Redirecting to login...", "success");
      setTimeout(() => {
        window.location.href = "login-patient.html";
      }, 900);
    });
  }

  function initRoleLogin(state, role, redirectUrl) {
    const form = document.querySelector("main form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = form.querySelector("input[type='email']");
      const passInput = form.querySelector("input[type='password']");
      const email = (emailInput ? emailInput.value : "").trim().toLowerCase();
      const pass = passInput ? passInput.value : "";

      if (!email || !pass) {
        showMessage(form, "Please enter both email and password.", "error");
        return;
      }

      const registered = state.users.find((u) => u.email === email);
      const displayName = registered ? registered.name : email.split("@")[0].replace(/[._]/g, " ");
      state.currentUser = { email, name: displayName, role };
      if (role === "patient" && registered) {
        state.profile = {
          name: registered.name,
          phone: registered.phone,
          gender: registered.gender,
          email: registered.email,
          dob: registered.dob
        };
      }
      saveState(state);
      showMessage(form, `Welcome back, ${displayName}! Opening your dashboard...`, "success");
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 650);
    });
  }

  function initDoctorSearch(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;

    function render(list) {
      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="3">No matching doctors found.</td></tr>`;
        return;
      }
      tbody.innerHTML = list
        .map(
          (d) => `<tr>
            <td>${escapeHtml(d.name)}</td>
            <td>${escapeHtml(d.specialty)}</td>
            <td>${escapeHtml(d.qualification)}</td>
          </tr>`
        )
        .join("");
    }

    render(state.doctors);

    if (form) {
      const nameIn = document.getElementById("doctor_name");
      const specIn = document.getElementById("specialization");
      const filterFn = () => {
        const qName = (nameIn ? nameIn.value : "").trim().toLowerCase();
        const qSpec = (specIn ? specIn.value : "").trim().toLowerCase();
        const filtered = state.doctors.filter(
          (d) => d.name.toLowerCase().includes(qName) && d.specialty.toLowerCase().includes(qSpec)
        );
        render(filtered);
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        filterFn();
      });
      if (nameIn) nameIn.addEventListener("input", filterFn);
      if (specIn) specIn.addEventListener("input", filterFn);
    }
  }

  function initSpecialists(state) {
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;
    tbody.innerHTML = state.doctors
      .map(
        (d) => `<tr>
          <td>${escapeHtml(d.specialty)}</td>
          <td>${escapeHtml(d.name)}</td>
          <td>${escapeHtml(d.qualification)}</td>
        </tr>`
      )
      .join("");
  }

  function initAvailableSlots(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;

    function render(list) {
      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="3">No slots available for this day.</td></tr>`;
        return;
      }
      tbody.innerHTML = list
        .map(
          (s) => `<tr>
            <td>${escapeHtml(s.day)}</td>
            <td>${escapeHtml(s.time)}</td>
            <td>${statusBadge(s.status)}</td>
          </tr>`
        )
        .join("");
    }

    render(state.slots);

    if (form) {
      const dayIn = document.getElementById("day");
      const filterFn = () => {
        const q = (dayIn ? dayIn.value : "").trim().toLowerCase();
        render(state.slots.filter((s) => s.day.toLowerCase().includes(q)));
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        filterFn();
      });
      if (dayIn) dayIn.addEventListener("input", filterFn);
    }
  }

  function initBookAppointment(state) {
    const form = document.querySelector("main form");
    if (!form) return;

    const phoneIn = document.getElementById("phone");
    if (phoneIn && state.profile && state.profile.phone) {
      phoneIn.value = state.profile.phone;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = document.getElementById("phone").value.trim();
      const doctor = document.getElementById("doctor").value.trim();
      const date = document.getElementById("date").value;
      const rawTime = document.getElementById("time").value;
      const time = formatTime12(rawTime);
      const day = dayFromDate(date);

      const nextId = state.appointments.reduce((max, a) => Math.max(max, Number(a.id) || 100), 100) + 1;
      const patientName = (state.currentUser && state.currentUser.role === "patient" ? state.currentUser.name : state.profile.name) || "Patient";

      state.appointments.push({
        id: nextId,
        patient: patientName,
        phone,
        doctor,
        day,
        date,
        time,
        status: "Pending"
      });
      state.lastBookedId = nextId;
      saveState(state);

      showMessage(
        form,
        `Appointment #${nextId} booked with ${doctor} on ${day} (${date}) at ${time}. Proceed to Payment to confirm.`,
        "success"
      );
    });
  }

  function initRescheduleAppointment(state) {
    const form = document.querySelector("main form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = Number(document.getElementById("old_id").value);
      const newDate = document.getElementById("new_date").value;
      const newTime = formatTime12(document.getElementById("new_time").value);
      const newDay = dayFromDate(newDate);

      const appt = state.appointments.find((a) => Number(a.id) === id);
      if (!appt) {
        showMessage(form, `Appointment ID #${id} was not found.`, "error");
        return;
      }
      if (appt.status === "Cancelled") {
        showMessage(form, `Appointment #${id} is already cancelled and cannot be rescheduled.`, "error");
        return;
      }

      appt.date = newDate;
      appt.day = newDay;
      appt.time = newTime;
      appt.status = "Confirmed";
      saveState(state);

      showMessage(form, `Appointment #${id} rescheduled to ${newDay} (${newDate}) at ${newTime}.`, "success");
    });
  }

  function initCancelAppointment(state) {
    const form = document.querySelector("main form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = Number(document.getElementById("cancel_id").value);
      const appt = state.appointments.find((a) => Number(a.id) === id);
      if (!appt) {
        showMessage(form, `Appointment ID #${id} was not found.`, "error");
        return;
      }
      appt.status = "Cancelled";
      state.lastCancelledId = id;
      saveState(state);

      showMessage(form, `Appointment #${id} (${appt.doctor}) has been cancelled. You can request a refund below if already paid.`, "success");
    });
  }

  function initPayment(state) {
    const form = document.querySelector("main form");
    if (!form) return;

    const apptIn = document.getElementById("appt_id");
    if (apptIn && state.lastBookedId) {
      apptIn.value = state.lastBookedId;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const apptId = Number(document.getElementById("appt_id").value);
      const amount = Number(document.getElementById("amount").value);
      const method = document.getElementById("method").value;

      if (amount <= 0) {
        showMessage(form, "Please enter a valid payment amount greater than 0.", "error");
        return;
      }

      const appt = state.appointments.find((a) => Number(a.id) === apptId);
      if (appt) {
        appt.status = "Confirmed";
      }

      const paymentId = 500 + state.payments.length + 1;
      state.payments.push({ paymentId, apptId, amount, method, date: new Date().toISOString().slice(0, 10) });
      saveState(state);

      showMessage(
        form,
        `Payment #${paymentId} of ${amount} EGP via ${method} confirmed for Appointment #${apptId}!`,
        "success"
      );
    });
  }

  function initRefund(state) {
    const form = document.querySelector("main form");
    if (!form) return;

    const apptIn = document.getElementById("appt_id");
    if (apptIn && state.lastCancelledId) {
      apptIn.value = state.lastCancelledId;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const paymentId = Number(document.getElementById("payment_id").value);
      const apptId = Number(document.getElementById("appt_id").value);
      const amount = Number(document.getElementById("amount").value);
      const reason = document.getElementById("reason").value.trim();

      if (amount <= 0) {
        showMessage(form, "Refund amount must be greater than 0.", "error");
        return;
      }

      state.refunds.push({ paymentId, apptId, amount, reason, status: "Approved" });
      saveState(state);

      showMessage(
        form,
        `Refund request for Payment #${paymentId} (Appointment #${apptId}, ${amount} EGP) has been submitted and approved.`,
        "success"
      );
      form.reset();
    });
  }

  function initPatientProfile(state) {
    const forms = document.querySelectorAll("main form");
    if (!forms.length) return;

    const profileForm = forms[0];
    const passForm = forms[1];

    if (profileForm && state.profile) {
      ["name", "phone", "gender", "email", "dob"].forEach((field) => {
        const el = document.getElementById(field);
        if (el && state.profile[field]) el.value = state.profile[field];
      });

      profileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.profile = {
          name: document.getElementById("name").value.trim(),
          phone: document.getElementById("phone").value.trim(),
          gender: document.getElementById("gender").value,
          email: document.getElementById("email").value.trim(),
          dob: document.getElementById("dob").value
        };
        if (state.currentUser && state.currentUser.role === "patient" && state.profile.name) {
          state.currentUser.name = state.profile.name;
        }
        saveState(state);
        showMessage(profileForm, "Profile information saved successfully.", "success");
      });
    }

    if (passForm) {
      passForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const oldPass = document.getElementById("old").value;
        const newPass = document.getElementById("new").value;
        if (!oldPass || newPass.length < 4) {
          showMessage(passForm, "Enter your old password and a new password (at least 4 characters).", "error");
          return;
        }
        passForm.reset();
        showMessage(passForm, "Password updated successfully.", "success");
      });
    }
  }

  function initAppointmentSchedule(state) {
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;
    tbody.innerHTML = state.appointments
      .map(
        (a) => `<tr>
          <td>${escapeHtml(a.id)}</td>
          <td>${escapeHtml(a.patient)}</td>
          <td>${escapeHtml(a.doctor)}</td>
          <td>${escapeHtml(a.day)}</td>
          <td>${escapeHtml(a.time)}</td>
          <td>${statusBadge(a.status)}</td>
        </tr>`
      )
      .join("");
  }

  function initPatientStatus(state) {
    const forms = document.querySelectorAll("main form");
    const tbody = document.querySelector("main table tbody");

    function render(list) {
      if (!tbody) return;
      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="3">No patient found with that ID.</td></tr>`;
        return;
      }
      tbody.innerHTML = list
        .map(
          (p) => `<tr>
            <td>${escapeHtml(p.id)}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${statusBadge(p.status)}</td>
          </tr>`
        )
        .join("");
    }

    render(state.patients);

    if (forms[0]) {
      const searchIn = document.getElementById("patient_id");
      const filterFn = () => {
        const val = (searchIn ? searchIn.value : "").trim();
        if (!val) {
          render(state.patients);
          return;
        }
        render(state.patients.filter((p) => String(p.id).includes(val)));
      };
      forms[0].addEventListener("submit", (e) => {
        e.preventDefault();
        filterFn();
      });
      if (searchIn) searchIn.addEventListener("input", filterFn);
    }

    if (forms[1]) {
      forms[1].addEventListener("submit", (e) => {
        e.preventDefault();
        const id = Number(document.getElementById("u_patient_id").value);
        const newStatus = document.getElementById("u_status").value.trim();
        if (!id || !newStatus) {
          showMessage(forms[1], "Please enter both Patient ID and Status.", "error");
          return;
        }
        const patient = state.patients.find((p) => Number(p.id) === id);
        if (!patient) {
          showMessage(forms[1], `Patient ID #${id} not found.`, "error");
          return;
        }
        patient.status = newStatus;
        saveState(state);
        render(state.patients);
        showMessage(forms[1], `Updated ${patient.name} (#${id}) status to "${newStatus}".`, "success");
        forms[1].reset();
      });
    }
  }

  function initNurseDashboard(state) {
    const forms = document.querySelectorAll("main form");
    const tbody = document.querySelector("main table tbody");

    function render(list) {
      if (!tbody) return;
      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="3">No patient found with that ID.</td></tr>`;
        return;
      }
      tbody.innerHTML = list
        .map(
          (p) => `<tr>
            <td>${escapeHtml(p.id)}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${statusBadge(p.status)}</td>
          </tr>`
        )
        .join("");
    }

    render(state.patients);

    if (forms[0]) {
      forms[0].addEventListener("submit", (e) => {
        e.preventDefault();
        const pid = Number(document.getElementById("n_patient_id").value);
        const doctor = document.getElementById("n_doctor").value.trim();
        const message = document.getElementById("n_message").value.trim();
        const patient = state.patients.find((p) => Number(p.id) === pid);
        const pLabel = patient ? `${patient.name} (#${pid})` : `Patient #${pid}`;

        state.notifications.push({ pid, doctor, message, time: new Date().toLocaleTimeString() });
        saveState(state);
        showMessage(forms[0], `Notification sent to ${doctor} regarding ${pLabel}: "${message}".`, "success");
        forms[0].reset();
      });
    }

    if (forms[1]) {
      const searchIn = document.getElementById("patient_id");
      const filterFn = () => {
        const val = (searchIn ? searchIn.value : "").trim();
        if (!val) {
          render(state.patients);
          return;
        }
        render(state.patients.filter((p) => String(p.id).includes(val)));
      };
      forms[1].addEventListener("submit", (e) => {
        e.preventDefault();
        filterFn();
      });
      if (searchIn) searchIn.addEventListener("input", filterFn);
    }
  }

  function initGenerateReport(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    const tableTitle = document.querySelector(".table-section h3");
    if (!form || !tbody) return;

    const reportDatasets = {
      "Appointments Summary": [
        { col1: "Cardiology", col2: 42, col3: 38, col4: 4 },
        { col1: "Dermatology", col2: 35, col3: 31, col4: 4 },
        { col1: "Pediatrics", col2: 48, col3: 45, col4: 3 },
        { col1: "Orthopedics", col2: 29, col3: 26, col4: 3 },
        { col1: "Internal Medicine", col2: 54, col3: 50, col4: 4 },
        { col1: "ENT", col2: 24, col3: 22, col4: 2 }
      ],
      "Payments & Refunds": [
        { col1: "Cardiology", col2: "18,900 EGP", col3: "17,100 EGP", col4: "1,800 EGP" },
        { col1: "Dermatology", col2: "12,250 EGP", col3: "10,850 EGP", col4: "1,400 EGP" },
        { col1: "Pediatrics", col2: "14,400 EGP", col3: "13,500 EGP", col4: "900 EGP" },
        { col1: "Orthopedics", col2: "13,050 EGP", col3: "11,700 EGP", col4: "1,350 EGP" }
      ],
      "Doctors & Staff Activity": [
        { col1: "Doctors (" + state.doctors.length + ")", col2: state.appointments.length + " Visits", col3: "94% On-Time", col4: "0 Missed" },
        { col1: "Nurses", col2: state.patients.length + " Check-Ins", col3: "100% Triaged", col4: "0 Delays" },
        { col1: "Receptionists", col2: state.appointments.length + " Bookings", col3: state.payments.length + " New Payments", col4: state.refunds.length + " Refunds" }
      ]
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("report_type").value;
      const period = document.getElementById("report_period").value.trim();
      const rows = reportDatasets[type] || reportDatasets["Appointments Summary"];

      if (tableTitle) {
        tableTitle.textContent = `${type} — ${period}`;
      }
      tbody.innerHTML = rows
        .map(
          (r) => `<tr>
            <td>${escapeHtml(r.col1)}</td>
            <td>${escapeHtml(r.col2)}</td>
            <td>${escapeHtml(r.col3)}</td>
            <td>${escapeHtml(r.col4)}</td>
          </tr>`
        )
        .join("");

      showMessage(form, `Generated "${type}" report for period "${period}".`, "success");
    });
  }

  function initManageStaff(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;

    function render() {
      tbody.innerHTML = state.staff
        .map(
          (s) => `<tr>
            <td>${escapeHtml(s.id)}</td>
            <td>${escapeHtml(s.name)}</td>
            <td>${escapeHtml(s.role)}</td>
            <td>${statusBadge(s.status)}</td>
          </tr>`
        )
        .join("");
    }

    render();

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("staff_name").value.trim();
        const role = document.getElementById("staff_role").value;
        const status = document.getElementById("staff_status").value;

        const existing = state.staff.find((s) => s.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          existing.role = role;
          existing.status = status;
          showMessage(form, `Updated staff account for ${name} (${role} - ${status}).`, "success");
        } else {
          const nextId = state.staff.reduce((m, s) => Math.max(m, Number(s.id) || 300), 300) + 1;
          state.staff.push({ id: nextId, name, role, status });
          showMessage(form, `Created staff account #${nextId} for ${name} (${role}).`, "success");
        }
        saveState(state);
        render();
        form.reset();
      });
    }
  }

  function initManageDoctor(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;

    function render() {
      tbody.innerHTML = state.doctors
        .map(
          (d) => `<tr>
            <td>${escapeHtml(d.id)}</td>
            <td>${escapeHtml(d.name)}</td>
            <td>${escapeHtml(d.specialty)}</td>
            <td>${escapeHtml(d.qualification)}</td>
          </tr>`
        )
        .join("");
    }

    render();

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("dr_name").value.trim();
        const specialty = document.getElementById("dr_specialty").value.trim();
        const qualification = document.getElementById("dr_qualification").value.trim();

        const existing = state.doctors.find((d) => d.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          existing.specialty = specialty;
          existing.qualification = qualification;
          showMessage(form, `Updated profile for ${name}.`, "success");
        } else {
          const nextId = state.doctors.reduce((m, d) => Math.max(m, Number(d.id) || 100), 100) + 1;
          state.doctors.push({ id: nextId, name, specialty, qualification });
          showMessage(form, `Added ${name} (#${nextId}) to doctors directory.`, "success");
        }
        saveState(state);
        render();
        form.reset();
      });
    }
  }

  function initWorkingHours(state) {
    const form = document.querySelector("main form");
    const tbody = document.querySelector("main table tbody");
    if (!tbody) return;

    function render() {
      tbody.innerHTML = state.workingHours
        .map(
          (w) => `<tr>
            <td>${escapeHtml(w.day)}</td>
            <td>${escapeHtml(w.open)}</td>
            <td>${escapeHtml(w.close)}</td>
            <td>${statusBadge(w.status)}</td>
          </tr>`
        )
        .join("");
    }

    render();

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const day = document.getElementById("work_day").value;
        const openRaw = document.getElementById("open_time").value;
        const closeRaw = document.getElementById("close_time").value;

        if (openRaw >= closeRaw) {
          showMessage(form, "Closing time must be after opening time.", "error");
          return;
        }

        const open = formatTime12(openRaw);
        const close = formatTime12(closeRaw);
        const row = state.workingHours.find((w) => w.day === day);
        if (row) {
          row.open = open;
          row.close = close;
          row.status = "Open";
        } else {
          state.workingHours.push({ day, open, close, status: "Open" });
        }
        saveState(state);
        render();
        showMessage(form, `Updated ${day} working hours to ${open} - ${close}.`, "success");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectHelperStyles();
    const state = loadState();
    setupNavigation(state);

    const page = (window.location.pathname.split("/").pop() || "home.html").toLowerCase();

    switch (page) {
      case "register.html":
        initRegister(state);
        break;
      case "login-patient.html":
        initRoleLogin(state, "patient", "patient-dashboard.html");
        break;
      case "login-doctor.html":
        initRoleLogin(state, "doctor", "doctor-dashboard.html");
        break;
      case "login-nurse.html":
        initRoleLogin(state, "nurse", "nurse-dashboard.html");
        break;
      case "login-receptionist.html":
        initRoleLogin(state, "receptionist", "receptionist-dashboard.html");
        break;
      case "login-manager.html":
        initRoleLogin(state, "manager", "manager-dashboard.html");
        break;
      case "doctor-search.html":
        initDoctorSearch(state);
        break;
      case "specialists.html":
        initSpecialists(state);
        break;
      case "available-slots.html":
        initAvailableSlots(state);
        break;
      case "book-appointment.html":
        initBookAppointment(state);
        break;
      case "reschedule-appointment.html":
        initRescheduleAppointment(state);
        break;
      case "cancel-appointment.html":
        initCancelAppointment(state);
        break;
      case "payment.html":
        initPayment(state);
        break;
      case "refund.html":
        initRefund(state);
        break;
      case "patient-profile.html":
        initPatientProfile(state);
        break;
      case "appointment-schedule.html":
        initAppointmentSchedule(state);
        break;
      case "patient-status.html":
        initPatientStatus(state);
        break;
      case "nurse-dashboard.html":
        initNurseDashboard(state);
        break;
      case "generate-report.html":
        initGenerateReport(state);
        break;
      case "manage-staff.html":
        initManageStaff(state);
        break;
      case "manage-doctor.html":
        initManageDoctor(state);
        break;
      case "working-hours.html":
        initWorkingHours(state);
        break;
      default:
        break;
    }
  });
})();

