"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Opportunity, OpportunityStage, ClientType } from "@/lib/types";
import {
  createOpportunity,
  updateOpportunity,
  createClient,
  updateClient,
} from "@/lib/api";
import Button from "../Button";

const stages: OpportunityStage[] = [
  "LEAD",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
];

interface Props {
  opportunity?: Opportunity;
}

const OpportunityForm = ({ opportunity }: Props) => {
  const router = useRouter();
  const isEdit = !!opportunity;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState(opportunity?.title || "");
  const [amount, setAmount] = useState(String(opportunity?.amount || ""));
  const [expectedClose, setExpectedClose] = useState(
    opportunity?.expectedClose
      ? new Date(opportunity.expectedClose).toISOString().split("T")[0]
      : "",
  );
  const [stage, setStage] = useState<OpportunityStage>(
    opportunity?.stage || "LEAD",
  );
  const [notes, setNotes] = useState(opportunity?.notes || "");

  const [clientType, setClientType] = useState<ClientType>(
    opportunity?.client.type || "COMPANY",
  );
  const [companyName, setCompanyName] = useState(
    opportunity?.client.companyName || "",
  );
  const [siret, setSiret] = useState(opportunity?.client.siret || "");
  const [industry, setIndustry] = useState(opportunity?.client.industry || "");
  const [contactPerson, setContactPerson] = useState(
    opportunity?.client.contactPerson || "",
  );
  const [firstName, setFirstName] = useState(
    opportunity?.client.firstName || "",
  );
  const [lastName, setLastName] = useState(opportunity?.client.lastName || "");
  const [email, setEmail] = useState(opportunity?.client.email || "");
  const [phone, setPhone] = useState(opportunity?.client.phone || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const clientData = {
        type: clientType,
        email,
        phone,
        ...(clientType === "COMPANY"
          ? { companyName, siret, industry, contactPerson }
          : { firstName, lastName }),
      };

      let clientId = opportunity?.clientId;

      if (isEdit) {
        await updateClient(opportunity!.clientId, clientData);
      } else {
        const newClient = await createClient(clientData);
        clientId = newClient.id;
      }

      const opportunityData = {
        title,
        amount: Number(amount),
        expectedClose,
        stage,
        notes,
        clientId,
      };

      if (isEdit) {
        await updateOpportunity(opportunity!.id, opportunityData);
      } else {
        await createOpportunity(opportunityData);
      }

      router.push("/opportunities");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold text-white">
        {isEdit ? "Edit opportunity" : "New opportunity"}
      </h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Opportunity fields */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-900">Opportunity</h2>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 text-black"
            placeholder="Deal title"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Amount (€)
            </label>
            <input
              required
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Expected close
            </label>
            <input
              required
              type="date"
              value={expectedClose}
              onChange={(e) => setExpectedClose(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Stage</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as OpportunityStage)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
          >
            {stages.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0) + s.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
            placeholder="Optional notes..."
          />
        </div>
      </div>

      {/* Client fields */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-900">Client</h2>

        <div>
          <label className="block text-xs text-gray-500 mb-1">
            Client type
          </label>
          <select
            value={clientType}
            onChange={(e) => setClientType(e.target.value as ClientType)}
            disabled={isEdit}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 disabled:opacity-50 text-black"
          >
            <option value="COMPANY">Company</option>
            <option value="INDIVIDUAL">Individual</option>
          </select>
        </div>

        {clientType === "COMPANY" ? (
          <>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Company name
              </label>
              <input
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
                placeholder="Acme Corp"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  SIRET
                </label>
                <input
                  value={siret}
                  onChange={(e) => setSiret(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
                  placeholder="123 456 789"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Industry
                </label>
                <input
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
                  placeholder="Fintech"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Contact person
              </label>
              <input
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
                placeholder="John Doe"
              />
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                First name
              </label>
              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Last name
              </label>
              <input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="Doe"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Phone</label>
            <input
              value={phone}
              type="number"
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-black"
              placeholder="90 900 900"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          className="w-full"
          action={() => router.back()}
          label="Cancel"
          variant="outline"
        />

        <Button
          className="w-full"
          disabled={loading}
          type="submit"
          action={() => {
            router.push("/opportunities");
            router.refresh();
          }}
          label={
            loading
              ? "Saving..."
              : isEdit
                ? "Save changes"
                : "Create opportunity"
          }
          variant="primary"
        />
      </div>
    </form>
  );
};

export default OpportunityForm;
