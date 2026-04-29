"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Users2, BookOpen, Save, Loader2 } from "lucide-react";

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

export default function TambahSiswaPage() {
  const router = useRouter();
  const [tab, setTab] = useState("pribadi");
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    nis: "", nisn: "", name: "", gender: "MALE", birthPlace: "", birthDate: "",
    religion: "Islam", address: "", rt: "", rw: "", kelurahan: "", kecamatan: "",
    city: "", province: "", postalCode: "", phone: "", email: "",
    photo: "", bloodType: "", nationality: "WNI",
    fatherName: "", fatherJob: "", motherName: "", motherJob: "",
    guardianName: "", parentPhone: "", parentEmail: "", parentIncome: "",
    classId: "", entryYear: new Date().getFullYear(), previousSchool: "", diplomaNo: "",
  });

  useEffect(() => { fetch("/api/admin/classes").then((r) => r.json()).then((d) => setClasses(d.data || [])); }, []);

  const set = (key: string, val: string | number) => setForm((p) => ({ ...p, [key]: val }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nis) e.nis = "NIS wajib diisi";
    if (!form.nisn) e.nisn = "NISN wajib diisi";
    if (!form.name) e.name = "Nama wajib diisi";
    if (!form.birthDate) e.birthDate = "Tanggal lahir wajib";
    if (!form.address) e.address = "Alamat wajib diisi";
    if (!form.parentPhone) e.parentPhone = "No HP ortu wajib";
    if (!form.parentEmail) e.parentEmail = "Email ortu wajib";
    if (!form.classId) e.classId = "Kelas wajib dipilih";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) { if (!form.classId || !form.parentPhone) setTab("akademik"); else if (!form.nis) setTab("pribadi"); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/students", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, entryYear: Number(form.entryYear) }),
      });
      const data = await res.json();
      if (res.ok) router.push("/admin/siswa");
      else alert(data.message);
    } catch { alert("Gagal."); }
    finally { setSaving(false); }
  };

  const Input = ({ label, k, type = "text", required = false }: { label: string; k: string; type?: string; required?: boolean }) => (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}{required && <span className="text-red-400">*</span>}</label>
      <input type={type} value={(form as Record<string, string | number>)[k] || ""} onChange={(e) => set(k, e.target.value)} className={`w-full px-4 py-2.5 bg-gray-800 border ${errors[k] ? "border-red-500" : "border-gray-700"} rounded-xl text-white text-sm outline-none focus:border-blue-500`} />
      {errors[k] && <p className="text-red-400 text-[10px] mt-1">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-white">Tambah Siswa Baru</h2>
      <p className="text-gray-500 text-sm -mt-4">Akun login akan otomatis dibuat (username = NIS, password = NISN)</p>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === t.id ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:bg-gray-800"}`}><Icon size={16} />{t.label}</button>;
        })}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        {/* Tab Pribadi */}
        {tab === "pribadi" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="NIS" k="nis" required />
            <Input label="NISN" k="nisn" required />
            <div className="md:col-span-2"><Input label="Nama Lengkap" k="name" required /></div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Jenis Kelamin</label>
              <select value={form.gender} onChange={(e) => set("gender", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{genders.map((g) => <option key={g.v} value={g.v}>{g.l}</option>)}</select>
            </div>
            <Input label="Tempat Lahir" k="birthPlace" />
            <Input label="Tanggal Lahir" k="birthDate" type="date" required />
            <div>
              <label className="block text-xs text-gray-500 mb-1">Agama</label>
              <select value={form.religion} onChange={(e) => set("religion", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{religions.map((r) => <option key={r}>{r}</option>)}</select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Golongan Darah</label>
              <select value={form.bloodType} onChange={(e) => set("bloodType", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option value="">-</option>{bloodTypes.map((b) => <option key={b}>{b}</option>)}</select>
            </div>
            <Input label="Kewarganegaraan" k="nationality" />
            <div className="md:col-span-2"><Input label="Alamat Lengkap" k="address" required /></div>
            <Input label="RT" k="rt" />
            <Input label="RW" k="rw" />
            <Input label="Kelurahan" k="kelurahan" />
            <Input label="Kecamatan" k="kecamatan" />
            <Input label="Kota/Kabupaten" k="city" />
            <Input label="Provinsi" k="province" />
            <Input label="Kode Pos" k="postalCode" />
            <Input label="No HP Siswa" k="phone" />
            <Input label="Email Siswa" k="email" type="email" />
            <Input label="URL Foto" k="photo" />
          </div>
        )}

        {/* Tab Orang Tua */}
        {tab === "ortu" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nama Ayah" k="fatherName" />
            <Input label="Pekerjaan Ayah" k="fatherJob" />
            <Input label="Nama Ibu" k="motherName" />
            <Input label="Pekerjaan Ibu" k="motherJob" />
            <Input label="Nama Wali (jika berbeda)" k="guardianName" />
            <div />
            <Input label="No HP Orang Tua" k="parentPhone" required />
            <Input label="Email Orang Tua" k="parentEmail" type="email" required />
            <div>
              <label className="block text-xs text-gray-500 mb-1">Penghasilan Orang Tua</label>
              <select value={form.parentIncome} onChange={(e) => set("parentIncome", e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option value="">Pilih</option>{incomes.map((i) => <option key={i}>{i}</option>)}</select>
            </div>
          </div>
        )}

        {/* Tab Akademik */}
        {tab === "akademik" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Kelas<span className="text-red-400">*</span></label>
              <select value={form.classId} onChange={(e) => set("classId", e.target.value)} className={`w-full px-4 py-2.5 bg-gray-800 border ${errors.classId ? "border-red-500" : "border-gray-700"} rounded-xl text-gray-300 text-sm outline-none`}>
                <option value="">Pilih Kelas</option>{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.classId && <p className="text-red-400 text-[10px] mt-1">{errors.classId}</p>}
            </div>
            <Input label="Tahun Masuk" k="entryYear" type="number" />
            <Input label="Asal Sekolah Sebelumnya" k="previousSchool" />
            <Input label="No Ijazah" k="diplomaNo" />
          </div>
        )}
      </div>

      <div className="flex gap-3 justify-end">
        <button onClick={() => router.push("/admin/siswa")} className="px-6 py-2.5 bg-gray-800 text-gray-400 rounded-xl font-semibold text-sm hover:bg-gray-700">Batal</button>
        <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm disabled:opacity-60 flex items-center gap-2">
          {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Simpan Siswa</>}
        </button>
      </div>
    </div>
  );
}
