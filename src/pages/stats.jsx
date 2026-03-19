import React from "react";
import Profile from "../components/profile";
import Footer from "../components/footer";

function Stats() {
  return (
    <>
      <div className="bg-gray-900 text-white min-h-screen">
        <section className="text-center py-16 px-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Mohamed Salah Statistics
          </h1>

          <p className="text-gray-400 mt-4">
            Career performance across clubs and competitions.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-gray-800 rounded-xl p-6 text-center">
              <h2 className="text-3xl font-bold text-red-500">300+</h2>
              <p className="text-gray-400 mt-2">Career Goals</p>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 text-center">
              <h2 className="text-3xl font-bold text-red-500">120+</h2>
              <p className="text-gray-400 mt-2">Assists</p>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 text-center">
              <h2 className="text-3xl font-bold text-red-500">500+</h2>
              <p className="text-gray-400 mt-2">Appearances</p>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 text-center">
              <h2 className="text-3xl font-bold text-red-500">10+</h2>
              <p className="text-gray-400 mt-2">Major Trophies</p>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-700 text-gray-400">
                  <th className="py-3">Club</th>
                  <th className="py-3">Appearances</th>
                  <th className="py-3">Goals</th>
                  <th className="py-3">Assists</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4">Liverpool</td>
                  <td>300+</td>
                  <td>200+</td>
                  <td>80+</td>
                </tr>

                <tr className="border-b border-gray-800">
                  <td className="py-4">Roma</td>
                  <td>80+</td>
                  <td>30+</td>
                  <td>20+</td>
                </tr>

                <tr className="border-b border-gray-800">
                  <td className="py-4">Basel</td>
                  <td>90+</td>
                  <td>20+</td>
                  <td>15+</td>
                </tr>

                <tr className="border-b border-gray-800">
                  <td className="py-4">Chelsea</td>
                  <td>20+</td>
                  <td>2</td>
                  <td>4</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Stats;
