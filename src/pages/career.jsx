import React, { useState, useEffect } from "react";
import Footer from "../components/footer";

function Career() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <>
      <div className="bg-gray-900 text-white min-h-screen">
        {/* Header */}
        <section className="text-center py-16 px-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Mohamed Salah Career Journey
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            From Egypt to becoming one of football's most feared forwards.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">El Mokawloon</h2>
              <p className="text-gray-400 mt-2">2010 – 2012</p>
              <p className="mt-4 text-gray-300 text-sm">
                Salah began his professional career in Egypt.
              </p>
            </div>

            {/* Card 2 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 delay-100 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">FC Basel</h2>
              <p className="text-gray-400 mt-2">2012 – 2014</p>
              <p className="mt-4 text-gray-300 text-sm">
                His performances in Europe attracted attention.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 delay-200 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">Chelsea</h2>
              <p className="text-gray-400 mt-2">2014 – 2016</p>
              <p className="mt-4 text-gray-300 text-sm">
                His first Premier League experience.
              </p>
            </div>

            {/* Card 4 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 delay-300 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">Fiorentina</h2>
              <p className="text-gray-400 mt-2">2015</p>
              <p className="mt-4 text-gray-300 text-sm">
                Explosive pace and clinical finishing.
              </p>
            </div>

            {/* Card 5 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 delay-500 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">Roma</h2>
              <p className="text-gray-400 mt-2">2016 – 2017</p>
              <p className="mt-4 text-gray-300 text-sm">
                Became one of Serie A’s best forwards.
              </p>
            </div>

            {/* Card 6 */}
            <div
              className={`bg-gray-800 rounded-xl p-6 text-center transition-all duration-700 delay-700 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h2 className="text-xl font-bold text-red-500">Liverpool</h2>
              <p className="text-gray-400 mt-2">2017 – Present</p>
              <p className="mt-4 text-gray-300 text-sm">
                Became a global superstar.
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Career;
