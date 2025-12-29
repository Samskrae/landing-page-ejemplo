import { useState } from "react";
import { heroImages, featuresList, pricingPlans } from "./data";

function App() {
  const [activeImg, setActiveImg] = useState(0);
  const [activeFeature, setActiveFeature] = useState(1);

  return (
    <div className="font-sans text-gray-800">

      {/* HEADER */}
      <header className="flex items-center justify-between px-8 py-4 shadow">
        <h1 className="text-2xl font-bold text-blue-600">MiProducto</h1>

        <nav className="hidden md:flex gap-6 text-lg">
          <a href="#" className="hover:text-blue-600">Inicio</a>
          <a href="#" className="hover:text-blue-600">Características</a>
          <a href="#" className="hover:text-blue-600">Precios</a>
        </nav>

        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Descargar
        </button>
      </header>

      <section className="grid md:grid-cols-2 gap-10 px-8 py-20 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-4">La app que cambiará tu día a día</h2>
          <p className="text-lg mb-6">
            Gestiona tus actividades, organiza tus proyectos y mejora tu productividad.
          </p>

          <div className="flex gap-4">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Ver demo
            </button>

            <button className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
              Más info
            </button>
          </div>
        </div>

        <div className="w-full">
          <img
            src={heroImages[activeImg]}
            className="w-full h-80 object-cover rounded-xl shadow"
          />

          {/* botones inferiores */}
          <div className="flex justify-center gap-3 mt-4">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-4 h-4 rounded-full ${
                  activeImg === i ? "bg-blue-600" : "bg-gray-400"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-2 gap-10 px-8 py-20 items-center bg-gray-50">
        <img
          src="/src/assets/img/features.jpg"
          className="rounded-xl shadow-lg object-cover"
        />

        <div>
          <h3 className="text-3xl font-bold mb-6">Características principales</h3>

          <div className="flex flex-col gap-4">
            {featuresList.map((f) => (
              <div
                key={f.id}
                onClick={() => setActiveFeature(f.id)}
                className={`p-4 rounded-lg cursor-pointer border ${
                  activeFeature === f.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white hover:bg-blue-50"
                }`}
              >
                <h4 className="text-xl font-semibold">{f.title}</h4>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-8 py-20">
        <h3 className="text-3xl font-bold text-center mb-10">Planes y precios</h3>

        <div className="grid md:grid-cols-4 gap-6">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl shadow-lg border transition-transform duration-200 transform
                ${plan.highlight
                  ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:scale-105 hover:-translate-y-1"
                  : "bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-600 hover:text-blue-600 hover:scale-105 hover:-translate-y-1"
                }`}
            >
              <h4 className="text-2xl font-bold mb-3">{plan.name}</h4>
              <p className="text-xl mb-4">{plan.price}</p>

              <button
                className={`px-4 py-2 rounded-lg transition
                  ${plan.highlight
                    ? "bg-white text-blue-600 hover:bg-gray-100"
                    : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                  }`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>

      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center bg-gray-100">
        <p>© 2025 MiProducto — Todos los derechos reservados.</p>
        <div className="flex justify-center gap-6 mt-3">
          <a href="#" className="hover:text-blue-600">Términos</a>
          <a href="#" className="hover:text-blue-600">Privacidad</a>
          <a href="#" className="hover:text-blue-600">Contacto</a>
        </div>
      </footer>

    </div>
  );
}

export default App;
