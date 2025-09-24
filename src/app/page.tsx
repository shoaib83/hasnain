export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", background: "#fafafa" }}>
      {/* Navbar */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          background: "#232a34",
          color: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>Pexels Clone</h1>
        <input
          type="text"
          placeholder="Search free photos..."
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            width: "350px",
          }}
        />
        <button
          style={{
            background: "#05a081",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Upload
        </button>
      </header>

      {/* Hero Banner */}
      <section
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/248616/pexels-photo-248616.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px 40px", borderRadius: "12px" }}>
          <h2 style={{ fontSize: "40px", fontWeight: "bold" }}>The best free stock photos</h2>
          <p style={{ fontSize: "18px", marginTop: "10px" }}>
            Thousands of high-quality images shared by our talented community.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section
        style={{
          maxWidth: "1300px",
          margin: "40px auto",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {[
          "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
          "https://images.pexels.com/photos/34950/pexels-photo.jpg",
          "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg",
          "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg",
          "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg",
          "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg",
          "https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg",
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
        ].map((img, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={img}
              alt="Pexels Clone Image"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#232a34",
          color: "#fff",
          textAlign: "center",
          padding: "30px",
          marginTop: "40px",
        }}
      >
        <p>© 2025 Pexels Clone by Shoaib. Free Stock Photos for Everyone.</p>
      </footer>
    </main>
  );
}
