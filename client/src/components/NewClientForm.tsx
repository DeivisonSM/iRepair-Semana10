import { useState } from "react";

import type { CreateClientData } from "../types";

interface NewClientFormProps {
  isSubmitting: boolean;
  onSubmit: (data: CreateClientData) => Promise<void>;
}

export function NewClientForm({ isSubmitting, onSubmit }: NewClientFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) return;

    await onSubmit({
      name,
      email,
      phone,
    });

    setName("");
    setEmail("");
    setPhone("");
  }

  const inputClass =
    "w-full p-3 block text-sm rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors";

  return (
    <section className="mb-8 p-6 md:p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold  text-slate-800">
        Novo Cliente
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-3">
          <input
            required
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />

          <input
            required
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />

          <input
            required
            type="text"
            placeholder="Telefone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto px-8 py-3 rounded-xl bg-sky-900 hover:bg-sky-800 text-white font-semibold shadow-sm shadow-blue-200 transition-colors cursor-pointer"
          >
            {isSubmitting
              ? "Salvando..."
              : "Salvar Cliente"}
          </button>
        </div>
      </form>
    </section>
  );
}