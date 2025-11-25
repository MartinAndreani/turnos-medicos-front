"use client";
import { useState } from "react";

type Paciente = {
  id_paciente: number;
  dni: string;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  direccion: string;
  telefono: string;
  activo: string; // aunque no se muestre, sigue existiendo
};


export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([
    {
      id_paciente: 1,
      dni: "45908763",
      nombre: "Ramiro",
      apellido: "Vittor",
      fecha_nacimiento: "2000-11-23",
      direccion: "Calle 456",
      telefono: "3512578699",
      activo: "SI", // Solo lo usa BD, no se muestra
    },
  ]);

  const [form, setForm] = useState({
    id_paciente: "", // se genera luego
    dni: "",
    nombre: "",
    apellido: "",
    fecha_nacimiento: "",
    direccion: "",
    telefono: "",
  });

  const [modoEdicion, setModoEdicion] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (modoEdicion) {
      // EDITAR por DNI
      setPacientes(
        pacientes.map((p) =>
          p.dni === form.dni
            ? { ...form, id_paciente: p.id_paciente, activo: p.activo }
            : p
        )
      );
      setModoEdicion(false);
    } else {
      // CREAR nuevo paciente
      setPacientes([
        ...pacientes,
        {
          ...form,
          id_paciente: Date.now(), // Genera ID único
          activo: "SI", // Valor invisible para BD
        },
      ]);
    }

    // Reset del formulario
    setForm({
      id_paciente: null,
      dni: "",
      nombre: "",
      apellido: "",
      fecha_nacimiento: "",
      direccion: "",
      telefono: "",
    });
  };

  const editar = (p: Paciente) => {
    setModoEdicion(true);
    setForm({
      id_paciente: p.id_paciente,
      dni: p.dni,
      nombre: p.nombre,
      apellido: p.apellido,
      fecha_nacimiento: p.fecha_nacimiento,
      direccion: p.direccion,
      telefono: p.telefono,
    });
  };

  const eliminar = (id: number) => {
    setPacientes(pacientes.filter((p) => p.id_paciente !== id));
  };

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Pacientes</h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded mb-6 flex flex-col gap-3"
      >
        <input
          type="text"
          placeholder="DNI"
          className="border p-2 rounded"
          value={form.dni}
          onChange={(e) => setForm({ ...form, dni: e.target.value })}
        />

        <input
          type="text"
          placeholder="Nombre"
          className="border p-2 rounded"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />

        <input
          type="text"
          placeholder="Apellido"
          className="border p-2 rounded"
          value={form.apellido}
          onChange={(e) => setForm({ ...form, apellido: e.target.value })}
        />

        <input
          type="date"
          className="border p-2 rounded"
          value={form.fecha_nacimiento}
          onChange={(e) =>
            setForm({ ...form, fecha_nacimiento: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Dirección"
          className="border p-2 rounded"
          value={form.direccion}
          onChange={(e) => setForm({ ...form, direccion: e.target.value })}
        />

        <input
          type="text"
          placeholder="Teléfono"
          className="border p-2 rounded"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {modoEdicion ? "Guardar Cambios" : "Agregar Paciente"}
        </button>
      </form>

      {/* LISTADO */}
      <h2 className="text-xl font-semibold mb-2">Listado de Pacientes</h2>
      <ul className="space-y-3">
        {pacientes.map((p) => (
          <li
            key={p.id_paciente}
            className="border p-4 rounded flex justify-between items-start"
          >
            <div>
              <p className="font-semibold">
                {p.nombre} {p.apellido}
              </p>
              <p>DNI: {p.dni}</p>
              <p>Nacimiento: {p.fecha_nacimiento}</p>
              <p>Dirección: {p.direccion}</p>
              <p>Teléfono: {p.telefono}</p>
              <p className="text-sm text-gray-600">ID: {p.id_paciente}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => editar(p)}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Editar
              </button>
              <button
                onClick={() => eliminar(p.id_paciente)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
