import React, { useEffect, useRef, useState } from "react";
import logo from "./rapido.jpg"
import "./rapidoRideInvoice.css"


export default function RapidoRideInvoice() {
  const generatedIds = useRef(new Set());
  const [rideId, setRideId] = useState(generateRideId());
  const [customerName, setCustomerName] = useState("Deepak Singh Rawat");
  const [driverName, setDriverName] = useState("Chandu");
  const [vehicleNumber, setVehicleNumber] = useState("DL1RZ5819");
  const [modeOfVehicle, setModeOfVehicle] = useState("Auto");
  const [timeOfRide, setTimeOfRide] = useState(new Date());


  const [selectedPrice, setSelectedPrice] = useState(145);
  const [pickup, setPickup] = useState("P-80, Block F, Nauroji Nagar, Safdarjung Enclave, New Delhi, Delhi 110029, India");
  const [drop, setDrop] = useState("Kachenjunga Building, Barakhamba, New Delhi, Delhi 110001, India");

  const invoiceRef = useRef(null);

  function toLocalDatetimeValue(date) {
    const d = new Date(date);
    const tzOffset = d.getTimezoneOffset() * 60000;
    const localISO = new Date(d.getTime() - tzOffset).toISOString();
    return localISO.slice(0, 16);
  }

  function formatDate(date) {
    const d = new Date(date);
    const day = d.getDate();
    const month = d.toLocaleString("en-US", { month: "short" });
    const year = d.getFullYear();
    let hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    const daySuffix = (n) => {
      if (n > 3 && n < 21) return "th";
      switch (n % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
      }
    };
    return `${day}${daySuffix(day)} ${month}, ${year} ${hours}:${minutes} ${ampm}`;
  }

  useEffect(() => {
    const idTimer = setInterval(() => {
      const next = generateUniqueRideId(generatedIds.current);
      generatedIds.current.add(next);
      setRideId(next);
    }, 30_000);
    return () => clearInterval(idTimer);
  }, []);


  function generateRideId() {
    const id = `RD${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
    generatedIds.current?.add && generatedIds.current.add(id);
    return id;
  }

  function generateUniqueRideId(setRef) {
    let id;
    do {
      id = `RD${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
    } while (setRef.has(id));
    return id;
  }

  async function handleExportPDF() {

    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");

    const node = invoiceRef.current;
    if (!node) return;

    const scale = 2;
    const canvas = await html2canvas(node, {
      scale,
      useCORS: true,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgProps = { width: canvas.width, height: canvas.height };
    const ratio = Math.min(pdfWidth / imgProps.width, pdfHeight / imgProps.height);
    const imgWidth = imgProps.width * ratio;
    const imgHeight = imgProps.height * ratio;

    pdf.addImage(imgData, "PNG", (pdfWidth - imgWidth) / 2, 15, imgWidth, imgHeight);
    const filename = `ride_invoice_${rideId}.pdf`;
    pdf.save(filename);
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial, Helvetica, sans-serif" }}>



      <div
        ref={invoiceRef}
        id="invoice-area"
        style={{
          width: 595,
          margin: "0 auto",
          padding: 24,
          background: "#fff",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h3 style={{ margin: 0, fontWeight: 600 }}>Booking History</h3>
            <div style={{ textAlign: "right", marginBottom: "-20px" }}>
              <img
                src={logo}
                alt="logo"
                style={{
                  height: "65px",
                  width: "auto",
                  marginRight: "20px",
                }}
              />
            </div>
            <div style={{ marginTop: 8 }}>
              <div style={{ display: "flex", gap: 280 }}>
                <div style={{ minWidth: 120, textAlign: "left", lineHeight: "27px" }}>
                  <div>Customer Name</div>
                  <div>Ride ID</div>
                  <div>Driver name</div>
                  <div>Vehicle Number</div>
                  <div>Mode of Vehicle</div>
                  <div>Time of Ride</div>
                </div>
                <div style={{ textAlign: "right", minWidth: 50, lineHeight: "27px", fontWeight: 300 }}>
                  <div>{customerName}</div>
                  <div>{rideId}</div>
                  <div>{driverName}</div>
                  <div>{vehicleNumber}</div>
                  <div>{modeOfVehicle}</div>
                  <div>{formatDate(timeOfRide)}</div>

                </div>
              </div>
            </div>
          </div>


        </div>

        <div style={{ marginTop: 24, padding: 18, background: "#f0f0f0", textAlign: "center" }}>
          <div style={{ fontSize: 14 }}>Selected Price</div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 6 }}>₹ {selectedPrice}</div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div style={{ background: "#f5f5f5", padding: 12, borderRadius: 4 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: "#e0e0e0" }}></div>
              <div style={{ flex: 1 }}>{pickup}</div>
            </div>
          </div>

          <div style={{ background: "#f5f5f5", padding: 12, borderRadius: 4, marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: "#e0e0e0" }}></div>
              <div style={{ flex: 1 }}>{drop}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: 11, color: "#444" }}>
          <p style={{ margin: 0 }}>
            This document is issued on request by the passenger. Rapido does not collect any fee/commission from passengers and shall not issue tax invoices to the passengers under this segment. The document may be used for all official / reimbursement
            purposes.
          </p>

          <p style={{ marginTop: 6, fontSize: 10 }}>
            *Selected Price refers to the initial price decided between User and Drivers from the estimated price range
          </p>
        </div>
      </div>


      <div className="input-section-container">
        <div className="input-card">
          <h2>Ride Details</h2>

          <div style={{ marginBottom: 12 }}>
            <label>Ride ID (auto):</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input value={rideId} readOnly style={{ flex: 1 }} />
              <button
                onClick={() => {
                  const next = generateUniqueRideId(generatedIds.current);
                  generatedIds.current.add(next);
                  setRideId(next);
                }}
              >
                Regenerate
              </button>
            </div>
          </div>

          <div>
            <label>Customer Name:
              <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
            </label>
            <label>Driver Name:
              <input value={driverName} onChange={(e) => setDriverName(e.target.value)} />
            </label>
            <label>Vehicle Number:
              <input value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} />
            </label>
            <label>Mode of Vehicle:
              <input value={modeOfVehicle} onChange={(e) => setModeOfVehicle(e.target.value)} />
            </label>
            <label>Time of Ride:
              <input
                type="datetime-local"
                value={toLocalDatetimeValue(timeOfRide)}
                onChange={(e) => setTimeOfRide(new Date(e.target.value))}
              />
            </label>
            <label>Selected Price:
              <input
                type="number"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(Number(e.target.value))}
              />
            </label>
            <label>Pickup Address:
              <textarea value={pickup} onChange={(e) => setPickup(e.target.value)} rows={2} />
            </label>
            <label>Drop Address:
              <textarea value={drop} onChange={(e) => setDrop(e.target.value)} rows={2} />
            </label>
          </div>

          <div className="button-row">
            <button onClick={handleExportPDF}>Export PDF</button>
            <button
              onClick={() => {
                const next = generateUniqueRideId(generatedIds.current);
                generatedIds.current.add(next);
                setRideId(next);
              }}
            >
              New Ride ID
            </button>
          </div>
        </div>
      </div>


    </div>
  );

}
