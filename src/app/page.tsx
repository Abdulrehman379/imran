"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div>
      {/* Navigation */}
      <header className="bg-white shadow p-4 fixed top-0 left-0 right-0 z-10">
        <nav className="flex gap-6 justify-center">
          <button
            onClick={() => setPage("home")}
            className={`hover:text-blue-600 ${page === "home" ? "font-bold text-blue-600" : ""}`}
          >
            Home
          </button>
          <button
            onClick={() => setPage("about")}
            className={`hover:text-blue-600 ${page === "about" ? "font-bold text-blue-600" : ""}`}
          >
            About
          </button>
          <button
            onClick={() => setPage("contact")}
            className={`hover:text-blue-600 ${page === "contact" ? "font-bold text-blue-600" : ""}`}
          >
            Contact
          </button>
        </nav>
      </header>

      <main className="pt-20 p-6 text-center">
        {/* Home Page */}
        {page === "home" && (
          <section>
            <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
            <p className="text-lg mb-6">Ye simple Next.js 15 + Tailwind CSS project hai.</p>
            <img
              src="/abdulrehman.jpg"
              alt="Home Image"
              style={{ width: "300px", height: "300px" }}
              className="mx-auto rounded-lg shadow-lg w-full max-w-md"
            />
          </section>
        )}

        {/* About Page */}
        {page === "about" && (
          <section>
            <h2 className="text-3xl font-bold mb-4">About Us</h2>
            <p className="text-lg mb-6">
              Ye About page hai jahan hum apne project ke bare me tafseel batate hain.
            </p>
            <img
              src="/abdulrehman.jpg"
              alt="About Image"
              style={{ width: "300px", height: "300px" }}
              className="mx-auto rounded-lg shadow-lg w-full max-w-md"
            />
          </section>
        )}

        {/* Contact Page */}
        {page === "contact" && (
          <section>
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="mb-4 text-lg">Aap hum se yahan rabta kar saktay ho:</p>
            <div className="space-y-2">
              <a
                href="mailto:abdulrehmanbhatti976@gmail.com"
                className="block text-blue-600 hover:underline"
              >
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a
                href="tel:+923458229007"
                className="block text-blue-600 hover:underline"
              >
                📞 +92 345 8229007
              </a>
            </div>
            <img
              src="/abdulrehman.jpg"
              alt="Contact Image"
              style={{ width: "300px", height: "300px" }}
              className="mx-auto mt-6 rounded-lg shadow-lg w-full max-w-md"
            />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow mt-20 p-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} My Website. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
