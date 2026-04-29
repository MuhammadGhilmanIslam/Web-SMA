"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Save, Loader2, ArrowLeft, User, Users2, BookOpen } from "lucide-react";
import Link from "next/link";

interface ClassItem { id: string; name: string; }

const tabs = [
  { id: "pribadi", label: "Data Pribadi", icon: User },
  { id: "ortu", label: "Data Orang Tua", icon: Users2 },
  { id: "akademik", label: "Data Akademik", icon: BookOpen },
];
const genders = [{ v: "MALE", l: "Laki-laki" }, { v: "FEMALE", l: "Perempuan" }];
const religions = ["Islam", "Kristen", "Katolik", "Hindu", "Budha", "Konghucu"];
const bloodTypes = ["A", "B", "AB", "O"];
const incomes = ["< 1 Juta", "1 - 3 Juta", "3 - 5 Juta", "5 - 10 Juta", "> 10 Juta"];

export default function EditSiswaPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [tab, setTab] = useState("pribadi");
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Record<string, string | number>>({});

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/students/${id}`).then((r) => r.json()),
      fetch("/api/admin/classes").then((r) => r.json()),
    ]).then(([student, cls]) => {
      if (student.data) {
        const d = student.data;
        setForm({
          nis: d.nis, nisn: d.nisn, name: d.name, gender: d.gender,
          birthPlace: d.birthPlace || "", birthDate: d.birthDate?.slice(0, 10) || "",
          religion: d.religion || "Islam", address: d.address,
          rt: d.rt || "", rw: d.rw || "", kelurahan: d.kelurahan || "",
          kecamatan: d.kecamatan || "", city: d.city || "", province: d.province || "",
          postalCode: d.postalCode || "", phone: d.phone || "", email: d.email || "",
          photo: d.photo || "", bloodType: d.bloodType || "", nationality: d.nationality || "WNI",
          fatherName: d.fatherName || "", fatherJob: d.fatherJob || "",
          motherName: d.motherName || "", motherJob: d.motherJob || "",
          guardianName: d.guardianName || "", parentPhone: d.parentPhone,
          parentEmail: d.parentEmail, parentIncome: d.parentIncome || "",
          classId: d.classId, entryYear: d.entryYear,
          previousSchool: d.previousSchool || "", diplomaNo: d.diplomaNo || "",
        });
      }
      setClasses(cls.data || []);
    }).finally(() => setLoading(false));
  }, [id]);

  const set = (key: string, val: string | number) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/students/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, entryYear: Number(form.entryYear) }),
      });
      if (res.ok) router.push(`/admin/siswa/${id}`);
      else { const d = await res.json(); alert(d.message); }
    } catch { alert("Gagal."); }
    finally { setSaving(false); }
  };

  const Input = ({ label, k, type = "text" }: { label: string; k: string; type?: string }) => (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <input type={type} value={form[k] || ""} onChange={(e) => set(k, e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none focus:border-blue-500" />
    </div>
  );

  if (loading) return <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-20 animate-pulse" />)}</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href={`/admin/siswa/${id}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400"><ArrowLeft size={16} /> Kembali ke Detail</Link>
      <h2 className="text-2xl font-bold text-white">Edit Data Siswa</h2>

      <div className="flex gap-2">{tabs.map((t) => { const Icon = t.icon; return <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold ${tab === t.id ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:bg-gray-800"}`}><Icon size={16} />{t.label}</button>; })}</div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        {tab === "pribadi" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="NIS" k="nis" /><Input label="NISN" k="nisn" />
            <div className="md:col-span-2"><Input label="Nama Lengkap" k="name" /></div>
            <div><label className="block text-xs text-gray-500 mb-1">Jenis Kelamin</label><select value={form.gender} onChange={(e) => set("gender", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{genders.map((g) => <option key={g.v} value={g.v}>{g.l}</option>)}</select></div>
            <Input label="Tempat Lahir" k="birthPlace" />
            <Input label="Tanggal Lahir" k="birthDate" type="date" />
            <div><label className="block text-xs text-gray-500 mb-1">Agama</label><select value={form.religion} onChange={(e) => set("religion", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{religions.map((r) => <option key={r}>{r}</option>)}</select></div>
            <div><label className="block text-xs text-gray-500 mb-1">Gol. Darah</label><select value={form.bloodType} onChange={(e) => set("bloodType", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option value="">-</option>{bloodTypes.map((b) => <option key={b}>{b}</option>)}</select></div>
            <Input label="Kewarganegaraan" k="nationality" />
            <div className="md:col-span-2"><Input label="Alamat" k="address" /></div>
            <Input label="RT" k="rt" /><Input label="RW" k="rw" />
            <Input label="Kelurahan" k="kelurahan" /><Input label="Kecamatan" k="kecamatan" />
            <Input label="Kota" k="city" /><Input label="Provinsi" k="province" />
            <Input label="Kode Pos" k="postalCode" /><Input label="No HP" k="phone" />
            <Input label="Email" k="email" /><Input label="URL Foto" k="photo" />
          </div>
        )}
        {tab === "ortu" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nama Ayah" k="fatherName" /><Input label="Pekerjaan Ayah" k="fatherJob" />
            <Input label="Nama Ibu" k="motherName" /><Input label="Pekerjaan Ibu" k="motherJob" />
            <Input label="Nama Wali" k="guardianName" /><div />
            <Input label="No HP Ortu" k="parentPhone" /><Input label="Email Ortu" k="parentEmail" />
            <div><label className="block text-xs text-gray-500 mb-1">Penghasilan</label><select value={form.parentIncome} onChange={(e) => set("parentIncome", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option value="">Pilih</option>{incomes.map((i) => <option key={i}>{i}</option>)}</select></div>
          </div>
        )}
        {tab === "akademik" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-xs text-gray-500 mb-1">Kelas</label><select value={form.classId} onChange={(e) => set("classId", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <Input label="Tahun Masuk" k="entryYear" type="number" />
            <Input label="Asal Sekolah" k="previousSchool" /><Input label="No Ijazah" k="diplomaNo" />
          </div>
        )}
      </div>

      <div className="flex gap-3 justify-end">
        <button onClick={() => router.push(`/admin/siswa/${id}`)} className="px-6 py-2.5 bg-gray-800 text-gray-400 rounded-xl font-semibold text-sm">Batal</button>
        <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm disabled:opacity-60 flex items-center gap-2">
          {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Simpan Perubahan</>}
        </button>
      </div>
    </div>
  );
}
